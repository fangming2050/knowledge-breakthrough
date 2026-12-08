/**
 * 句子跟读库 ⇄ raw-quiz-bank/english-sentences.xlsx
 *
 * 与题库不同，句子的字段只有 4 个（id / en / cn / note），而且前端是
 * **编译期静态导入**（`import { SENTENCES } from "./data/sentences.js"`），
 * 不像题库那样运行时 fetch JSON。所以这里的转换链是：
 *
 *   english-sentences.xlsx  →  node sentences-to-ts.mjs  →  src/data/sentences.ts
 *                                                          （只改标记块内部）
 *
 * 为什么生成到 .ts 而不是 .json：句子在首屏就要用，走 fetch 会多一次往返；
 * 而且句子只有几十条，打进 bundle 的体积可忽略。
 *
 * 反向导出（题库已被手工改乱、想按表格重建）用：
 *   node quiz-to-xlsx.mjs --only sentences --force
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { writeSheet, RAW_DIR } from "./quiz-xlsx-writer.mjs";
import * as XLSX from "xlsx";

const root = dirname(fileURLToPath(import.meta.url));
const TS_PATH = join(root, "src/data/sentences.ts");

/** 句子表的列（顺序即表格列顺序）。 */
export const SENTENCE_HEADERS = ["id", "en", "cn", "note"];

const CN_NUMBER = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };

/**
 * 从 note 推导年级与册别。表格只有 4 列，年级信息写在提示文本开头，
 * 形如「三上 Unit 1 Hello：见面自我介绍」。没有教材标记的通用句返回 null。
 */
export function levelFromNote(note) {
  const m = String(note ?? "").match(/^([一二三四五六七八九])([上下])/);
  if (!m) return { grade: null, term: null };
  return { grade: CN_NUMBER[m[1]], term: m[2] };
}

/** 生成块在 sentences.ts 里的边界标记。 */
const BEGIN = "// >>> 句子库 BEGIN（由 sentences-to-ts.mjs 生成，请勿手改）";
const END = "// <<< 句子库 END";

/* ============================ 反向：TS/表格 → 数据 ============================ */

/**
 * 从 sentences.ts 里读出现有句子（供导表格用）。
 * 只认标记块内的 `{ id: "...", en: "...", cn: "...", note: "..." }`。
 */
export function readSentencesFromTs(file = TS_PATH) {
  const src = readFileSync(file, "utf8");
  const out = [];
  // 匹配每个对象字面量；四个文本键必填，grade/term 为生成时追加的可选字段
  const re = /\{\s*id:\s*"((?:[^"\\]|\\.)*)"\s*,\s*en:\s*"((?:[^"\\]|\\.)*)"\s*,\s*cn:\s*"((?:[^"\\]|\\.)*)"\s*,\s*note:\s*"((?:[^"\\]|\\.)*)"(?:\s*,\s*grade:\s*(\d+|null))?(?:\s*,\s*term:\s*("(?:上|下)"|null))?\s*,?\s*\}/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    out.push({
      id: unescapeTs(m[1]),
      en: unescapeTs(m[2]),
      cn: unescapeTs(m[3]),
      note: unescapeTs(m[4]),
      grade: m[5] && m[5] !== "null" ? Number(m[5]) : null,
      term: m[6] && m[6] !== "null" ? m[6].replace(/"/g, "") : null,
    });
  }
  // 注：字段顺序变了或多出字段会漏读；那时应改为以表格为准。
  return out;
}

const unescapeTs = (s) => s.replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\");

/* ============================ 正向：表格 → TS ============================ */

/** 一行 → 校验后的句子，或抛错（带行号）。 */
function parseRow(row, cols, lineNo) {
  const cell = (name) => (cols.has(name) ? row[cols.get(name)] : undefined);
  const str = (v) => {
    if (v === "" || v === null || v === undefined) return "";
    if (typeof v === "number") return String(v);
    return String(v).replace(/\r\n?/g, "\n").trim();
  };

  const id = str(cell("id"));
  const en = str(cell("en"));
  const cn = str(cell("cn"));
  const note = str(cell("note"));

  if (!id) throw new Error("id 为空");
  if (!en) throw new Error(`id「${id}」的 en 为空`);
  if (!cn) throw new Error(`id「${id}」的 cn 为空`);
  // note 允许为空（不是每句都需要提示），但 id/en/cn 必填
  return { id, en, cn, note, ...levelFromNote(note), lineNo };
}

/** 一句话 → sentences.ts 里的一行字面量 */
function toTsLine(s) {
  const q = (v) => '"' + v.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n") + '"';
  const parts = [`id: ${q(s.id)}`, `en: ${q(s.en)}`, `cn: ${q(s.cn)}`];
  if (s.note) parts.push(`note: ${q(s.note)}`);
  else parts.push('note: ""');
  parts.push(`grade: ${s.grade ?? "null"}`);
  parts.push(`term: ${s.term ? q(s.term) : "null"}`);
  return `  { ${parts.join(", ")} },`;
}

/**
 * 把句子数据写回 sentences.ts 的标记块。
 * 标记块不存在时拒绝写入（不猜结构、不重建整个文件）。
 */
export function writeSentencesTs(sentences, file = TS_PATH) {
  const src = readFileSync(file, "utf8");
  const b = src.indexOf(BEGIN);
  const e = src.indexOf(END);
  if (b < 0 || e < 0 || e < b) {
    throw new Error(
      `在 ${file} 里找不到句子库标记块。请先手工补上这两行：\n${BEGIN}\n${END}`,
    );
  }
  const body = sentences.map(toTsLine).join("\n");
  const next =
    src.slice(0, b + BEGIN.length) +
    "\n" +
    body +
    "\n  " +
    src.slice(e);
  writeFileSync(file, next, "utf8");
  return sentences.length;
}

/** 读句子表格 → 数据（带全量校验，一次报出所有问题） */
export function readSentencesFromXlsx(file) {
  if (!existsSync(file)) throw new Error(`找不到句子表 ${file}`);
  const wb = XLSX.read(readFileSync(file), { type: "buffer", cellDates: false });
  const name = wb.SheetNames[0];
  if (!name) throw new Error("工作簿里没有工作表");
  const ws = wb.Sheets[name];
  if (!ws || !ws["!ref"]) throw new Error(`工作表「${name}」是空的`);
  const rows = XLSX.utils.sheet_to_json(ws, {
    header: 1,
    raw: true,
    defval: "",
    blankrows: false,
  });

  if (rows.length < 2) throw new Error("只有表头，没有句子");
  const header = rows[0].map((h) => String(h ?? "").toLowerCase().replace(/\s+/g, "_"));
  const cols = new Map();
  header.forEach((h, i) => {
    if (h) cols.set(h, i);
  });
  const missing = SENTENCE_HEADERS.filter((h) => !cols.has(h));
  if (missing.length) {
    throw new Error(`缺少必需的列 ${missing.join("、")}（实际表头：${rows[0].filter((h) => String(h ?? "").trim()).join(", ")}）`);
  }

  const problems = [];
  const out = [];
  const seenId = new Map();
  const seenEn = new Map();
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const lineNo = r + 1;
    const blank = row.every((v) => v === "" || v === null || v === undefined);
    if (blank) continue;
    let s;
    try {
      s = parseRow(row, cols, lineNo);
    } catch (err) {
      problems.push(`第 ${lineNo} 行：${err.message}`);
      continue;
    }
    if (seenId.has(s.id)) {
      problems.push(`第 ${lineNo} 行：id「${s.id}」与第 ${seenId.get(s.id)} 行重复`);
      continue;
    }
    if (seenEn.has(s.en)) {
      problems.push(`第 ${lineNo} 行：英文与第 ${seenEn.get(s.en)} 行重复（「${s.en.slice(0, 24)}」）`);
      continue;
    }
    seenId.set(s.id, lineNo);
    seenEn.set(s.en, lineNo);
    out.push({ id: s.id, en: s.en, cn: s.cn, note: s.note, grade: s.grade, term: s.term });
  }
  if (problems.length) {
    const err = new Error(problems.join("\n"));
    err.problems = problems;
    throw err;
  }
  if (!out.length) throw new Error("没有一行能转成句子");
  return out;
}

/** 句子数据 → 表格 */
export function writeSentencesXlsx(sentences, file = join(RAW_DIR, "english-sentences.xlsx")) {
  const rows = sentences.map((s) => [s.id, s.en, s.cn, s.note ?? ""]);
  // 句子表只有 4 列，列宽按内容重新给：en 最宽，cn 次之
  writeSheet(file, SENTENCE_HEADERS, rows, {
    widths: { id: 12, en: 46, cn: 34, note: 44 },
    rowHeight: 26,
  });
  return { file, rows: rows.length };
}

export { BEGIN, END, TS_PATH };
