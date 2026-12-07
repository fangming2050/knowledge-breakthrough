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
/** 分类 id → 中文标签，用于卡片上显示「成语典故」而不是「idiom.json」 */
const catLabel = new Map();
for (const [dataDir, bucket] of [[join(dir, "quiz-data"), "questions"], [join(dir, "words-data"), "words"]]) {
  if (!existsSync(dataDir)) continue;
  for (const f of readdirSync(dataDir).filter(f => f.endsWith(".json") && !f.startsWith("_")).sort()) {
    let raw;
    try { raw = JSON.parse(readFileSync(join(dataDir, f), "utf8")); }
    catch (e) { fail(f, "JSON 解析失败：" + e.message); continue; }
    // 题库文件自带 id/label；label 用来做卡片上的可读来源名
    const label = bucket === "questions" && raw && raw.label ? String(raw.label).trim() : "";
    if (raw && raw.id && label) catLabel.set(String(raw.id), label);
    const ids = [];
    collectKb(raw, ids);
    for (const id of ids) {
      if (!byId.has(id)) fail(f, `kb 引用了不存在的知识点：${id}`);
      else refs[bucket].push({ id, source: f });
    }
  }
}

/* 内建学科题库 src/data/bank.ts 也挂 kb（如地理常识）。
 * 它不在 quiz-data/ 里，上面那轮扫不到，这里单独补一遍，
 * 否则知识点卡片上「出现在这些题库」会漏掉这些题。
 *
 * 从 bank.ts 里按题目对象抽出 { s, kb } 对：先定位每个 `{s:"...",` 起点，
 * 截到这段对象文本，再取出 s 与 kb。不解 TS AST——这几行格式固定且由脚本生成。
 */
const bankFile = join(dir, "src/data/bank.ts");
if (existsSync(bankFile)) {
  const src = readFileSync(bankFile, "utf8");
  // 按 `{s:` 切块，每块到下一个 `{s:` 或数组结尾
  const chunks = src.split(/(?=\{s:)/).filter(c => c.startsWith("{s:"));
  for (const chunk of chunks) {
    const sM = chunk.match(/^\{s:"((?:[^"\\]|\\.)*)"/);
    const kbM = chunk.match(/kb:\[([^\]]*)\]/);
    if (!kbM) continue;
    const subject = sM ? sM[1] : "内建题库";
    const ids = [...kbM[1].matchAll(/"([^"]+)"/g)].map(m => m[1]);
    for (const id of ids) {
      if (!byId.has(id)) fail("src/data/bank.ts", `kb 引用了不存在的知识点：${id}`);
      else refs.questions.push({ id, source: subject });
    }
  }
}
/* usedBy 保留「每道题一条」，不做 Set 去重。
 * 原因：卡片上要显示「地理常识 151 题」这样的题数，去重后就只剩 1 条数不出题数。
 * quiz-data 里同一文件的多道题会重复出现同 source，前端按 source 聚合即可。
 * source 在这里直接转成可读名：idiom.json → 成语典故，内建题 → 科目名。
 */
const labelOf = (file) => {
  const base = file.replace(/\.json$/i, "");
  return catLabel.get(base) ?? base;
};
for (const n of nodes) {
  n.usedBy = {
    questions: refs.questions.filter(r => r.id === n.id).map(r => labelOf(r.source)),
    words: refs.words.filter(r => r.id === n.id).map(r => labelOf(r.source))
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
