/**
 * K12 教材知识点数据集 → 卡册可用的 k12-knowledge.json / k12-knowledge.bundle.js
 *
 * 与 build-kb.mjs 的分工：
 *   - build-kb.mjs  编译 knowledge-bank/*.md（人工精写的 228 张卡）
 *   - 本脚本        编译外部的 18,123 条教材知识点（只做结构化整理，不改写原文）
 *
 * 为什么单独一份数据：18k 节点体积大，首屏不需要。卡册打开时才懒加载，
 * 答题反馈仍然只用精写知识库，避免把首屏拖慢十几秒。
 *
 * 用法：node build-k12-kb.mjs
 * 可通过环境变量 K12_DATA_DIR 指定数据集目录，默认 ../k12-knowledge-points。
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const dataDir = resolve(process.env.K12_DATA_DIR || join(dir, "..", "k12-knowledge-points"));
const kpFile = join(dataDir, "knowledge_points.json");
const relFile = join(dataDir, "kp_relations.json");
const outJson = join(dir, "k12-knowledge.json");
const outBundle = join(dir, "k12-knowledge.bundle.js");

/** 学科 id 与卡册一致；新增学科只改这张表 + src/lib/kb-taxonomy.ts 的 ATLAS_SUBJECTS。 */
const SUBJECTS = {
  语文: { id: "chinese", label: "语文" },
  数学: { id: "math", label: "数学" },
  英语: { id: "english", label: "英语" },
  地理: { id: "geography", label: "地理" },
  历史: { id: "history", label: "历史" },
  物理: { id: "physics", label: "物理" },
  化学: { id: "chemistry", label: "化学" },
  生物: { id: "biology", label: "生物" },
  思政: { id: "civics", label: "思政" },
  通用: { id: "general", label: "通用" },
};

/** annotations.knowledgeType → 卡册的类型徽章；thinking 对应元认知类知识点。 */
const TYPE_MAP = {
  conceptual: "concept",
  factual: "fact",
  procedural: "method",
  metacognitive: "thinking",
};

/** 渲染器要求输入已转义；这里把外部文本里的 HTML 元字符转成实体。 */
function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function parseJsonField(raw) {
  if (typeof raw !== "object" || raw === null) {
    if (typeof raw !== "string" || !raw.trim()) return {};
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }
  return raw;
}

function asArray(v) {
  return Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim()) : [];
}

/** 用 UUID 前 10 位做短 id，冲突时回退到完整 UUID，保证关系引用稳定且不膨胀。 */
function makeIdMap(points) {
  const used = new Set();
  const map = new Map();
  for (const p of points) {
    const uuid = String(p.id || "").trim();
    const compact = "k12-" + uuid.replace(/-/g, "").slice(0, 10);
    const id = !used.has(compact) ? compact : "k12-" + uuid;
    used.add(id);
    map.set(uuid, id);
  }
  return map;
}

function buildBody(p, ann) {
  const lines = [];
  if (p.summary && String(p.summary).trim()) lines.push(esc(p.summary).trim());

  const objectives = asArray(ann.learningObjectives?.value);
  if (objectives.length) {
    lines.push("## 学习目标");
    for (const o of objectives.slice(0, 8)) lines.push(`- ${esc(o)}`);
  }

  const misconceptions = asArray(ann.misconceptions?.value);
  if (misconceptions.length) {
    lines.push("## 容易搞错");
    for (const m of misconceptions.slice(0, 6)) lines.push(`- ${esc(m)}`);
  }

  const prerequisites = asArray(ann.prerequisites?.value);
  if (prerequisites.length) {
    lines.push("## 先学这些");
    lines.push(`- ${prerequisites.slice(0, 6).map(esc).join("、")}`);
  }

  const books = Array.isArray(p.textbooks) ? p.textbooks : [];
  if (books.length) {
    lines.push("## 教材出处");
    for (const b of books.slice(0, 4)) {
      const path = Array.isArray(b.chapter_path) ? b.chapter_path.join(" → ") : "";
      const book = String(b.textbook_title || "").replace(/^新教材-/, "");
      lines.push(`- ${esc(book)}${path ? " · " + esc(path) : ""}`);
    }
  }
  return lines.join("\n");
}

if (!existsSync(kpFile) || !existsSync(relFile)) {
  console.error(`找不到 K12 数据集：${dataDir}`);
  console.error("请确认 k12-knowledge-points/knowledge_points.json 与 kp_relations.json 存在，或设置 K12_DATA_DIR。");
  process.exit(1);
}

const points = JSON.parse(readFileSync(kpFile, "utf8"));
const relations = JSON.parse(readFileSync(relFile, "utf8"));
if (!Array.isArray(points) || !Array.isArray(relations)) {
  console.error("K12 数据集格式不对：knowledge_points.json / kp_relations.json 应为数组");
  process.exit(1);
}

const idMap = makeIdMap(points);
const nodes = [];
const skipped = [];

for (const p of points) {
  const meta = SUBJECTS[p.subject];
  if (!meta) {
    skipped.push(p.subject);
    continue;
  }
  const id = idMap.get(String(p.id || "").trim());
  if (!id) continue;

  const ann = parseJsonField(p.annotations);
  const type = TYPE_MAP[ann.knowledgeType?.value] || "concept";
  const grades = Array.isArray(p.grades) ? p.grades.map(String) : [];
  const grade = grades[0] || "";
  const books = Array.isArray(p.textbooks) ? p.textbooks : [];
  const aliases = asArray(parseJsonField(p.aliases));
  const tags = [grade, p.grade_band, "教材"].filter(Boolean);
  if (grades.length > 1) tags.push(...grades.slice(1));

  // 空数组/空对象不写进 JSON：18k 节点里它们占了几 MB，normalizeKb 会自动补默认值。
  const node = {
    id,
    title: String(p.canonical_name || p.title || "").trim(),
    subject: meta.id,
    type,
    source: "k12",
    gradeBand: String(p.grade_band || ""),
    grade,
    confidence: typeof p.confidence === "number" ? p.confidence : 0,
    tags: [...new Set(tags)],
    body: buildBody(p, ann),
  };
  if (aliases.length) node.aliases = aliases;
  nodes.push(node);
}

/* 关系只连向同样被收录的知识点；断链直接丢掉，避免弹窗里出现点不开的 chip。 */
const known = new Set(nodes.map((n) => n.id));
const byId = new Map(nodes.map((n) => [n.id, n]));
for (const n of nodes) {
  n.outlinks = [];
  n.backlinks = [];
}
let keptRelations = 0;
for (const r of relations) {
  const from = idMap.get(String(r.from_kp_id || ""));
  const to = idMap.get(String(r.to_kp_id || ""));
  if (!from || !to || !known.has(from) || !known.has(to) || from === to) continue;
  const a = byId.get(from);
  const b = byId.get(to);
  if (!a.outlinks.includes(to)) a.outlinks.push(to);
  if (!b.backlinks.includes(from)) b.backlinks.push(from);
  keptRelations++;
}

for (const n of nodes) {
  if (!n.outlinks.length) delete n.outlinks;
  if (!n.backlinks.length) delete n.backlinks;
}
nodes.sort((a, b) => a.subject.localeCompare(b.subject) || a.grade.localeCompare(b.grade, "zh") || a.title.localeCompare(b.title, "zh"));
const indexById = {};
for (let i = 0; i < nodes.length; i++) indexById[nodes[i].id] = i;

const out = {
  version: 1,
  source: "k12-knowledge-points",
  exportedAt: new Date().toISOString(),
  subjects: SUBJECTS,
  nodes,
  indexById,
};

writeFileSync(outJson, JSON.stringify(out), "utf8");
writeFileSync(outBundle, "window.K12_BUNDLE = " + JSON.stringify(out) + ";\n", "utf8");

const bySubject = {};
for (const n of nodes) bySubject[n.subject] = (bySubject[n.subject] || 0) + 1;
console.log(`K12 卡册构建完成：${nodes.length} 个知识点 / ${keptRelations} 条关系`);
console.log("  " + Object.entries(bySubject).map(([k, v]) => `${k} ${v}`).join(" · "));
console.log(`  ${outJson.replace(dir + "/", "")} (${(Buffer.byteLength(JSON.stringify(out)) / 1024 / 1024).toFixed(1)} MB)`);
console.log("  " + outBundle.replace(dir + "/", ""));
if (skipped.length) console.log("  跳过未登记学科：" + [...new Set(skipped)].join("、"));
