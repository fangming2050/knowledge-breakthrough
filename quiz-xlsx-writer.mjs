/**
 * 题库 → raw-quiz-bank/<学科>-quiz.xlsx 导出工具。
 *
 * 两种来源：
 *   quiz-data 类（语文 4 个专题合并成一个表、英语）：读 quiz-data/*.json
 *   bank.ts 类（数学 / 科学 / 历史国学 / 地理常识）：读 src/data/bank.ts
 *
 * 生成风格与 english-quiz.xlsx 完全一致：11 列、表头加粗居中、正文自动换行、
 * 冻结首行、按内容设列宽，B 列（题型）与 J 列（难度）带下拉验证。
 *
 * 为什么不用 XLSX.writeFile：SheetJS 写 xlsx 会丢数据验证与冻结窗格（已实测），
 * 所以这里手工拼 sheet1.xml + sharedStrings.xml，其余部件从母版复制。
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { makeZip, readZip } from "./mini-zip.mjs";

const root = dirname(fileURLToPath(import.meta.url));
export const RAW_DIR = join(root, "raw-quiz-bank");

export const HEADERS = [
  "id", "type", "stem",
  "option_A", "option_B", "option_C", "option_D",
  "answer", "tags", "difficulty", "analysis",
];

/** 带 topic 列的表：语文合并表 + 地理（三专题）。 */
export const TOPIC_HEADERS = [...HEADERS.slice(0, 9), "topic", ...HEADERS.slice(9)];

const COLS = "ABCDEFGHIJKL";

/* ============================ 行构造 ============================ */

/** 一道 JSON 题库题 → 表格行（不含 topic） */
function jsonQuestionToRow(q) {
  const kb = Array.isArray(q.kb) ? q.kb : [];
  // tags 列 = 知识点 id + 出处（见 xlsx-to-quiz.mjs 的解析规则）
  const tags = [...kb, q.src].filter(Boolean).join(",");
  return [
    q.id ?? "",
    "SINGLE_CHOICE",
    q.q,
    q.o[0], q.o[1], q.o[2], q.o[3],
    "ABCD"[q.a],
    tags,
    q.level ?? "",
    q.tip ?? "",
  ];
}

/** bank.ts 的一道题 → 表格行 */
function bankQuestionToRow(q, id) {
  const tags = [...(q.kb ?? []), q.src].filter(Boolean).join(",");
  return [
    id,
    "SINGLE_CHOICE",
    q.q,
    q.o[0], q.o[1], q.o[2], q.o[3],
    "ABCD"[q.a],
    tags,
    q.level ?? "",
    q.tip ?? "",
  ];
}

/* ============================ 生成 xlsx ============================ */

/**
 * 固定 docProps/core.xml 里的 created / modified 时间戳。
 *
 * 模板里这两个字段是生成模板那一刻的时间，如果原样复制，每次跑
 * `quiz-to-xlsx.mjs` 产出的 xlsx 字节都不同——git 里会出现一整批「无意义改动」，
 * 也无法用 sha256 判断「表格有没有真的变」。固定成一个常量后，同样的数据必然产出同样的字节。
 */
const PINNED_TIME = "2026-01-01T00:00:00Z";
function pinCoreTimestamps(xml) {
  return xml.replace(
    /(<dcterms:created[^>]*>)[^<]*(<\/dcterms:created>)/,
    `$1${PINNED_TIME}$2`,
  ).replace(
    /(<dcterms:modified[^>]*>)[^<]*(<\/dcterms:modified>)/,
    `$1${PINNED_TIME}$2`,
  );
}

const xmlEscape = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function colOf(i) {
  return COLS[i];
}

/**
 * 写一个 xlsx。
 * @param {string} file        输出路径
 * @param {string[]} headers   表头
 * @param {string[][]} rows    数据行（长度必须与 headers 一致）
 * @param {{widths?: Record<string, number>, rowHeight?: number}} [opts]
 *        widths：按列名覆盖列宽（未给的列走默认表）；
 *        rowHeight：数据行行高，默认 30，句子表这类单行内容可用小一点
 */
export function writeSheet(file, headers, rows, opts = {}) {
  // ---- sharedStrings：表头 + 所有单元格 ----
  const strings = [];
  const index = new Map();
  const sid = (s) => {
    if (!index.has(s)) {
      index.set(s, strings.length);
      strings.push(s);
    }
    return index.get(s);
  };
  for (const h of headers) sid(h);
  for (const r of rows) for (const c of r) sid(String(c ?? ""));

  const siItem = (s) => {
    const sp = s !== s.trim() || s.includes("\n") ? ' xml:space="preserve"' : "";
    return `<si><t${sp}>${xmlEscape(s)}</t></si>`;
  };
  const shared =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
    `<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${strings.length}" uniqueCount="${strings.length}">` +
    strings.map(siItem).join("") +
    "</sst>";

  // ---- sheet1.xml ----
  const cell = (ref, style, text) => `<c r="${ref}" s="${style}" t="s"><v>${sid(String(text ?? ""))}</v></c>`;
  const headRow =
    '<row r="1" spans="1:%d" ht="22" customHeight="1" x14ac:dyDescent="0.2">%s</row>';
  const headCells = headers
    .map((h, i) => cell(colOf(i) + "1", 2, h))
    .join("");

  const bodyRows = rows.map((r, ri) => {
    const rn = ri + 2;
    const cells = r.map((v, ci) => cell(colOf(ci) + rn, 1, v)).join("");
    const h = opts.rowHeight ?? 30;
    return `<row r="${rn}" spans="1:${headers.length}" ht="${h}" customHeight="1" x14ac:dyDescent="0.2">${cells}</row>`;
  });

  // 列宽：与 english-quiz.xlsx 一致，topic 列插在 tags 后面
  const override = opts.widths ?? {};
  const widthOf = (h) => {
    if (override[h] != null) return override[h];
    switch (h) {
      case "id": return 10.5;
      case "type": return 14;
      case "stem": return 52;
      case "option_A": case "option_B": case "option_C": case "option_D": return 20;
      case "answer": return 8.5;
      case "tags": return 34;
      case "topic": return 11;
      case "difficulty": return 10;
      case "analysis": return 60;
      default: return 16;
    }
  };
  const cols = headers
    .map((h, i) => `<col min="${i + 1}" max="${i + 1}" width="${widthOf(h)}" style="1" customWidth="1"/>`)
    .join("");

  // 数据验证：只在表里确实有对应列时才加。
  // 句子表这类非题库表没有 type / difficulty 列，indexOf 会返回 -1，
  // 直接拿去算列字母会得到 undefined，生成出非法 XML。
  const lastRow = Math.max(rows.length + 1, 500);
  const validations = [];
  const typeIdx = headers.indexOf("type");
  if (typeIdx >= 0) {
    const c = colOf(typeIdx);
    validations.push(
      `<dataValidation type="list" allowBlank="1" showInputMessage="1" showErrorMessage="1" ` +
        `errorTitle="题型必须是 4 个代码之一" ` +
        `error="SINGLE_CHOICE / MULTIPLE_CHOICE / TRUE_FALSE / FILL_BLANK" ` +
        `sqref="${c}2:${c}${lastRow}">` +
        `<formula1>"SINGLE_CHOICE,MULTIPLE_CHOICE,TRUE_FALSE,FILL_BLANK"</formula1></dataValidation>`,
    );
  }
  const diffIdx = headers.indexOf("difficulty");
  if (diffIdx >= 0) {
    const c = colOf(diffIdx);
    validations.push(
      `<dataValidation type="list" allowBlank="1" showInputMessage="1" showErrorMessage="1" ` +
        `errorTitle="难度只能是三档" error="easy / mid / hard" ` +
        `sqref="${c}2:${c}${lastRow}">` +
        `<formula1>"easy,mid,hard"</formula1></dataValidation>`,
    );
  }
  const dvBlock = validations.length
    ? `<dataValidations count="${validations.length}">${validations.join("")}</dataValidations>`
    : "";

  const sheet =
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
    'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ' +
    'xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" ' +
    'mc:Ignorable="x14ac xr xr2 xr3" ' +
    'xmlns:x14ac="http://schemas.microsoft.com/office/spreadsheetml/2009/9/ac" ' +
    'xmlns:xr="http://schemas.microsoft.com/office/spreadsheetml/2014/revision" ' +
    'xmlns:xr2="http://schemas.microsoft.com/office/spreadsheetml/2015/revision2" ' +
    'xmlns:xr3="http://schemas.microsoft.com/office/spreadsheetml/2016/revision3">' +
    `<dimension ref="A1:${colOf(headers.length - 1)}${rows.length + 1}"/>` +
    '<sheetViews><sheetView tabSelected="1" workbookViewId="0">' +
    '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>' +
    '<selection pane="bottomLeft" activeCell="C2" sqref="C2"/>' +
    "</sheetView></sheetViews>" +
    '<sheetFormatPr baseColWidth="10" defaultRowHeight="16" x14ac:dyDescent="0.2"/>' +
    `<cols>${cols}</cols>` +
    `<sheetData>${headRow.replace("%d", String(headers.length)).replace("%s", headCells)}${bodyRows.join("")}</sheetData>` +
    dvBlock +
    '<pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/>' +
    "</worksheet>";

  // ---- 其余部件：从 tools/xlsx-template.xlsx 取母版（styles/theme/rels 等），保证 Excel 兼容 ----
  // 模板是独立文件，不从业务表里取：否则改坏任意一张表就会连带生成不了其他表。
  const templatePath = join(root, "tools/xlsx-template.xlsx");
  if (!existsSync(templatePath)) {
    throw new Error("缺少模板 tools/xlsx-template.xlsx（提供 styles.xml / theme1.xml / rels，决定表头加粗、正文换行）");
  }
  const tpl = readZip(readFileSync(templatePath));

  // 保持母版的部件顺序（[Content_Types].xml 在最前，Excel 更宽容）
  const entries = Object.entries(tpl).map(([name, data]) => {
    if (name === "xl/sharedStrings.xml") return { name, data: Buffer.from(shared, "utf8") };
    if (name === "xl/worksheets/sheet1.xml") return { name, data: Buffer.from(sheet, "utf8") };
    if (name === "docProps/core.xml") return { name, data: Buffer.from(pinCoreTimestamps(data.toString("utf8")), "utf8") };
    return { name, data };
  });
  writeFileSync(file, makeZip(entries));
  return { file, rows: rows.length };
}
