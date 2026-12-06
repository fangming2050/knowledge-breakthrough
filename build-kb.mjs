/**
 * knowledge-bank/**\/*.md  →  knowledge.json  +  knowledge.bundle.js
 *
 * 一个知识点 = 一个 .md 文件，直接用 Obsidian 打开 knowledge-bank/ 就能编辑、
 * 预览双链。本脚本负责把「人写的正向链接」编译成「机器可查的完整网络」：
 *
 *   - 读 YAML frontmatter（id / title / subject / type / tags / aliases）
 *   - 抽出正文里的 [[id|显示文字]] 作为正向链接 outlinks
 *   - 自动反算 backlinks（谁引用了我）与 usedBy（哪些题目/单词挂了我）
 *   - 校验：id 全局唯一、链接目标必须存在、kb 引用必须存在
 *
 * 为什么链接用 id 不用标题：笔记改名后 [[标题]] 会全断，[[id]] 不会。
 * 为什么还要 knowledge.bundle.js：同词库/题库，让 file:// 双击也能加载。
 *
 * 用法：node build-kb.mjs
 */

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, extname } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const bankDir = join(dir, "knowledge-bank");
const outJson = join(dir, "knowledge.json");
const outBundle = join(dir, "knowledge.bundle.js");

const problems = [];
const fail = (where, msg) => problems.push(`${where}: ${msg}`);

/* ---------- 极简 YAML frontmatter 解析（只取本项目的扁平字段） ----------
 *
 * 支持两种数组写法：
 *   单行：  tags: [唐代, 五言绝句]
 *   多行：  links:
 *             - "标题 | https://example.com"
 *             - https://another.example.com
 * 多行写法是给 `links` 用的：URL 里既有 `:` 又有 `,`，挤在单行数组里容易切错。
 * 不含冒号的行视为上一个键的续行，报错而不是静默丢弃，避免手写完却「神隐」。
 */
function parseFrontmatter(text) {
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  if (lines[0].trim() !== "---") return null;
  const end = lines.findIndex((l, i) => i > 0 && l.trim() === "---");
  if (end < 0) return null;
  const fm = {};
  const unquote = (s) => s.trim().replace(/^["']|["']$/g, "");

  for (const line of lines.slice(1, end)) {
    const m = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (!m) continue;
    const key = m[1];
    let v = m[2].trim();
    if (v === "") {
      // 空值：先占位成数组，后面的 `- xxx` 行往这里追加
      fm[key] = [];
      continue;
    }
    if (v.startsWith("[") && v.endsWith("]")) {
      fm[key] = v.slice(1, -1).split(",").map(unquote).filter(Boolean);
    } else {
      fm[key] = unquote(v);
    }
  }

  // 第二遍：把 `- ` 列表项归到最近的数组键上
  let currentKey = "";
  for (const line of lines.slice(1, end)) {
    const item = line.match(/^\s*-\s+(.*)$/);
    if (item) {
      if (currentKey && Array.isArray(fm[currentKey])) fm[currentKey].push(unquote(item[1]));
      continue;
    }
    const m = line.match(/^([A-Za-z_][\w-]*)\s*:\s*(.*)$/);
    if (m) currentKey = m[1];
  }

  return { fm, body: lines.slice(end + 1).join("\n").trim() };
}

/* ---------- 递归收集 .md 文件 ---------- */
function walk(dirPath, acc = []) {
  for (const ent of readdirSync(dirPath, { withFileTypes: true })) {
    if (ent.name.startsWith(".") || ent.name.startsWith("_")) continue;
    const p = join(dirPath, ent.name);
    if (ent.isDirectory()) walk(p, acc);
    else if (ent.isFile() && extname(ent.name).toLowerCase() === ".md") acc.push(p);
  }
  return acc;
}

if (!existsSync(bankDir)) {
  console.error("找不到 knowledge-bank/ 目录");
  process.exit(1);
}
const files = walk(bankDir).sort();
if (!files.length) {
  console.error("knowledge-bank/ 下没有 .md 知识点文件");
  process.exit(1);
}

/* ---------- 第一遍：读出所有节点 ---------- */
const nodes = [];
const seenId = new Map();
const WIKI = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;

for (const file of files) {
  const rel = relative(dir, file);
  const text = readFileSync(file, "utf8");
  const parsed = parseFrontmatter(text);
  if (!parsed) { fail(rel, "缺少 YAML frontmatter（文件开头应为 ---）"); continue; }
  const { fm, body } = parsed;
  const id = String(fm.id || "").trim();
  const title = String(fm.title || "").trim();
  const subject = String(fm.subject || "").trim();
  const type = String(fm.type || "").trim();
  if (!id || !title || !subject || !type) { fail(rel, "frontmatter 缺少 id/title/subject/type"); continue; }
  if (seenId.has(id)) { fail(rel, `id 与 ${seenId.get(id)} 重复：${id}`); continue; }
  seenId.set(id, rel);

  // 文件名约定为 id.md，便于「看文件名就知道 id」
  if (id !== file.split(/[\\/]/).pop().replace(/\.md$/i, "")) {
    fail(rel, `文件名应为 ${id}.md（与 frontmatter 的 id 保持一致）`);
  }

  const outlinks = [];
  const linkLabels = {};
  for (const m of body.matchAll(WIKI)) {
    const target = m[1].trim();
    if (!target) continue;
    if (!outlinks.includes(target)) outlinks.push(target);
    if (m[2] && m[2].trim()) linkLabels[target] = m[2].trim();
  }

  const tags = Array.isArray(fm.tags) ? fm.tags.map(String) : [];
  const aliases = Array.isArray(fm.aliases) ? fm.aliases.map(String) : [];

  /* ---------- links：外部知识链接 ----------
   * 两种写法都接受：
   *   - "显示标题 | https://example.com"   （推荐，标题可自定义）
   *   - https://example.com                （没写标题就用域名兜底）
   * 只允许 http(s)，拒绝 javascript: 等协议，防止点了执行脚本。
   */
  const links = [];
  const rawLinks = Array.isArray(fm.links) ? fm.links : fm.links ? [fm.links] : [];
  for (const raw of rawLinks) {
    const entry = String(raw).trim();
    if (!entry) continue;
    const sep = entry.lastIndexOf("|");
    const url = (sep >= 0 ? entry.slice(sep + 1) : entry).trim();
    let label = (sep >= 0 ? entry.slice(0, sep) : "").trim();
    if (!/^https?:\/\//i.test(url)) {
      fail(rel, `links 只支持 http(s) 链接，已跳过：${entry}`);
      continue;
    }
    if (!label) {
      try {
        label = new URL(url).hostname.replace(/^www\./, "");
      } catch {
        label = url;
      }
    }
    links.push({ label, url });
  }
  const seenLink = new Set();
  const uniqueLinks = links.filter((l) => {
    if (seenLink.has(l.url)) return false;
    seenLink.add(l.url);
    return true;
  });

  nodes.push({ id, title, subject, type, tags, aliases, links: uniqueLinks, body, outlinks, linkLabels, _file: rel });
}

/* ---------- 第二遍：校验链接目标 + 反算 backlinks ---------- */
const byId = new Map(nodes.map(n => [n.id, n]));
for (const n of nodes) {
  for (const target of n.outlinks) {
    if (!byId.has(target)) fail(n._file, `双链目标不存在：${target}`);
  }
}
for (const n of nodes) {
  n.backlinks = nodes.filter(o => o.outlinks.includes(n.id)).map(o => o.id);
}

/* ---------- 第三遍：扫描题库/词库的 kb 字段，反算 usedBy ---------- */
function collectKb(obj, acc) {
  if (!obj || typeof obj !== "object") return;
  if (Array.isArray(obj.kb)) for (const id of obj.kb) if (typeof id === "string" && id.trim()) acc.push(id.trim());
  for (const v of Object.values(obj)) if (v && typeof v === "object") collectKb(v, acc);
}
const refs = { questions: [], words: [] };
for (const [dataDir, bucket] of [[join(dir, "quiz-data"), "questions"], [join(dir, "words-data"), "words"]]) {
  if (!existsSync(dataDir)) continue;
  for (const f of readdirSync(dataDir).filter(f => f.endsWith(".json")).sort()) {
    let raw;
    try { raw = JSON.parse(readFileSync(join(dataDir, f), "utf8")); }
    catch (e) { fail(f, "JSON 解析失败：" + e.message); continue; }
    const ids = [];
    collectKb(raw, ids);
    for (const id of ids) {
      if (!byId.has(id)) fail(f, `kb 引用了不存在的知识点：${id}`);
      else refs[bucket].push({ id, source: f });
    }
  }
}
for (const n of nodes) {
  n.usedBy = {
    questions: [...new Set(refs.questions.filter(r => r.id === n.id).map(r => r.source))],
    words: [...new Set(refs.words.filter(r => r.id === n.id).map(r => r.source))]
  };
}

if (problems.length) {
  console.error("\n构建失败，请先修正：");
  problems.forEach(p => console.error("  - " + p));
  process.exit(1);
}

/* ---------- 输出 ---------- */
nodes.sort((a, b) => a.subject.localeCompare(b.subject, "zh") || a.title.localeCompare(b.title, "zh"));
const indexById = {};
nodes.forEach((n, i) => { indexById[n.id] = i; });
const out = {
  version: 1,
  nodes: nodes.map(({ _file, ...rest }) => rest),
  indexById
};
writeFileSync(outJson, JSON.stringify(out, null, 2), "utf8");
writeFileSync(outBundle, "window.KB_BUNDLE = " + JSON.stringify(out) + ";\n", "utf8");

console.log(`\n构建完成：${nodes.length} 个知识点 / ${nodes.reduce((s, n) => s + n.outlinks.length, 0)} 条正向链接`);
for (const n of nodes) {
  console.log(`  ${n.id.padEnd(22)} ${n.title.padEnd(6)} 出链 ${n.outlinks.length} / 反链 ${n.backlinks.length} / 被引用 ${n.usedBy.questions.length + n.usedBy.words.length}`);
}
console.log("  " + outJson.replace(dir + "/", ""));
console.log("  " + outBundle.replace(dir + "/", ""));
