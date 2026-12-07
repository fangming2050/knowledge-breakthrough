/**
 * src/data/bank.ts ⇄ raw-quiz-bank/<学科>-quiz.xlsx 的往返工具（legacy 科目专用）。
 *
 * 背景
 * ----
 * 语文 4 个专题和英语在 quiz-data/*.json 里，由 xlsx-to-quiz.mjs 单向转换。
 * 数学 / 科学 / 历史国学 的题目在 src/data/bank.ts 里（TS 源码），没有 JSON 源。
 * 为了让这些科目也能用 Excel 编辑，这里提供两个方向：
 *
 *   bankToRows(subject)  解析 BANK 里该科目的题目 → 表格行
 *   rowsToBankCode(...)  表格行 → bank.ts 的题目字面量（用于回写）
 *
 * 解析策略
 * --------
 * BANK 里的题目都是「单行对象字面量」，键值形式固定（s / q / o / a / tip / kb? / topic? / src?）：
 *
 *   {s:"数学",q:"…",o:["a","b","c","d"],a:2,tip:"…"},
 *
 * 不引入 TS 解析器：用锚定到行首的锚点匹配（`^\s*\{s:"科目"`），
 * 再用单趟扫描切键值。字符串内的 `"` 在源文件里都没有转义（已核对 0 处），
 * 所以按引号配对即可；若将来有人写了转义引号，parseObject 会报错而不是静默读错。
 */

import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const BANK_PATH = join(root, "src/data/bank.ts");

/** 科目名（bank.ts 里的 s 值）↔ 表格文件名的映射。 */
export const LEGACY_SUBJECTS = {
  数学: { file: "math-quiz.xlsx", idPrefix: "math" },
  科学: { file: "science-quiz.xlsx", idPrefix: "sci" },
  历史国学: { file: "history-quiz.xlsx", idPrefix: "his" },
  地理常识: { file: "geography-quiz.xlsx", idPrefix: "geo" },
};

/* ============================ 解析 ============================ */

/**
 * 把一行对象字面量的内容（已去掉首尾花括号）切成 { key: rawValue }。
 * rawValue 保持源样（可以是字符串字面量、数字、数组字面量）。
 */
function splitPairs(inner, lineNo) {
  const out = [];
  let i = 0;
  const n = inner.length;
  while (i < n) {
    while (i < n && /[\s,]/.test(inner[i])) i++;
    if (i >= n) break;
    // key：读到「不在字符串里、也不在数组里」的第一个冒号为止
    const keyStart = i;
    let inStr = false;
    while (i < n) {
      const c = inner[i];
      if (c === '"' && inner[i - 1] !== "\\") inStr = !inStr;
      if (!inStr && c === ":") break;
      i++;
    }
    const key = inner.slice(keyStart, i).trim();
    if (!key) throw new Error(`第 ${lineNo} 行：解析键名失败`);
    i++; // 跳过冒号
    while (i < n && /\s/.test(inner[i])) i++;
    // value：按类型读到配对结束
    const valueStart = i;
    if (inner[i] === "[") {
      let depth = 0;
      inStr = false;
      for (; i < n; i++) {
        const c = inner[i];
        if (c === '"' && inner[i - 1] !== "\\") inStr = !inStr;
        if (inStr) continue;
        if (c === "[") depth++;
        else if (c === "]") {
          depth--;
          if (depth === 0) {
            i++;
            break;
          }
        }
      }
    } else if (inner[i] === '"') {
      inStr = true;
      for (i = i + 1; i < n; i++) {
        if (inner[i] === '"' && inner[i - 1] !== "\\") {
          i++;
          break;
        }
      }
    } else {
      while (i < n && !/[,\s]/.test(inner[i])) i++;
    }
    out.push({ key, raw: inner.slice(valueStart, i).trim() });
  }
  return out;
}

/** 字面量字符串 → 值（处理 \" \\ \n 三种转义） */
function unquote(raw, lineNo) {
  if (!raw.startsWith('"') || !raw.endsWith('"')) throw new Error(`第 ${lineNo} 行：期望字符串字面量，得到 ${raw}`);
  return raw
    .slice(1, -1)
    .replace(/\\n/g, "\n")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, "\\");
}

/** 字面量数组 → 字符串数组 */
function unquoteArray(raw, lineNo) {
  if (!/^\[.*\]$/.test(raw)) throw new Error(`第 ${lineNo} 行：期望数组字面量，得到 ${raw}`);
  const body = raw.slice(1, -1).trim();
  if (!body) return [];
  const items = [];
  let i = 0;
  while (i < body.length) {
    while (i < body.length && /[\s,]/.test(body[i])) i++;
    if (i >= body.length) break;
    if (body[i] !== '"') throw new Error(`第 ${lineNo} 行：数组项不是字符串`);
    let j = i + 1;
    for (; j < body.length; j++) {
      if (body[j] === '"' && body[j - 1] !== "\\") break;
    }
    items.push(unquote(body.slice(i, j + 1), lineNo));
    i = j + 1;
  }
  return items;
}

/**
 * 解析 bank.ts 的 BANK，按科目分组。
 * @returns {Map<string, Array<{q,o,a,tip,kb,topic,src,line}>>}
 */
export function readBank(file = BANK_PATH) {
  const src = readFileSync(file, "utf8");
  const start = src.indexOf("export const BANK: readonly BankQuestion[] = [");
  if (start < 0) throw new Error("在 src/data/bank.ts 里找不到 `export const BANK`");
  const end = src.indexOf("\n];", start);
  const block = src.slice(start, end < 0 ? src.length : end);
  const baseLine = src.slice(0, start).split("\n").length;

  const bySubject = new Map();
  block.split("\n").forEach((line, idx) => {
    const lineNo = baseLine + idx;
    const trimmed = line.trim();
    if (!trimmed.startsWith("{s:")) return;
    if (!trimmed.endsWith("},") && !trimmed.endsWith("}")) {
      throw new Error(`第 ${lineNo} 行的题目不是单行对象，本工具无法安全解析`);
    }
    const inner = trimmed.slice(1, trimmed.lastIndexOf("}"));
    const pairs = splitPairs(inner, lineNo);
    const q = { line: lineNo, kb: [], topic: "", src: "" };
    for (const { key, raw } of pairs) {
      if (key === "s") q.s = unquote(raw, lineNo);
      else if (key === "q") q.q = unquote(raw, lineNo);
      else if (key === "o") q.o = unquoteArray(raw, lineNo);
      else if (key === "a") q.a = Number(raw);
      else if (key === "tip") q.tip = unquote(raw, lineNo);
      else if (key === "kb") q.kb = unquoteArray(raw, lineNo);
      else if (key === "topic") q.topic = unquote(raw, lineNo);
      else if (key === "src") q.src = unquote(raw, lineNo);
      else if (key === "level") q.level = unquote(raw, lineNo);
      else throw new Error(`第 ${lineNo} 行：未知字段「${key}」，本工具不认识，请先更新解析器`);
    }
    if (!q.s) throw new Error(`第 ${lineNo} 行：缺少 s（科目）`);
    if (!Array.isArray(q.o) || q.o.length !== 4) throw new Error(`第 ${lineNo} 行：选项不是 4 个`);
    if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) throw new Error(`第 ${lineNo} 行：答案下标越界`);
    if (!bySubject.has(q.s)) bySubject.set(q.s, []);
    bySubject.get(q.s).push(q);
  });
  return bySubject;
}

/* ============================ 生成 bank.ts 字面量 ============================ */

const quote = (s) => '"' + String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n") + '"';

/**
 * 一道题 → bank.ts 里的一行字面量。
 *
 * 采用现有文件的**紧凑风格**（`s:"数学",q:"…"` 不带空格），
 * 这样回写后与原文件的 diff 只有真正改动的那几行，不会被格式化噪音淹没。
 * 字段顺序沿用现有习惯：s, q, o, a, tip, kb?, topic?, src?, level?
 */
export function toBankLine(q) {
  const parts = [`s:${quote(q.s)}`, `q:${quote(q.q)}`];
  parts.push("o:[" + q.o.map(quote).join(",") + "]");
  parts.push(`a:${q.a}`);
  parts.push(`tip:${quote(q.tip)}`);
  if (q.kb && q.kb.length) parts.push("kb:[" + q.kb.map(quote).join(",") + "]");
  if (q.topic) parts.push(`topic:${quote(q.topic)}`);
  if (q.src) parts.push(`src:${quote(q.src)}`);
  if (q.level) parts.push(`level:${quote(q.level)}`);
  return "  {" + parts.join(",") + "},";
}
