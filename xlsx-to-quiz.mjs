/**
 * raw-quiz-bank/*.xlsx  →  quiz-data/<分类>.json
 *
 * 题库的编辑入口是 Excel（SheetJS 读取），编译入口是 quiz-data/ 的 JSON。
 * 本脚本负责把前者转成后者，保持「表格改了 → 重跑一次 → 编译产物更新」的闭环。
 *
 * 用法
 * ----
 *   node xlsx-to-quiz.mjs                                    # 转 raw-quiz-bank/ 下全部表格
 *   node xlsx-to-quiz.mjs raw-quiz-bank/english-quiz.xlsx     # 只转一个
 *   node xlsx-to-quiz.mjs --check                             # 只校验不写文件（CI 用）
 *   node xlsx-to-quiz.mjs --check --out /tmp/x.json <file>     # 把结果落到别处
 *
 * 分类元数据（label / color / desc / order）不在表格里，从现有 quiz-data/<id>.json
 * 读取后原样保留；首次接入新分类时才需要写在脚本的 CATEGORY_DEFAULTS 里。
 *
 * 校验一律「带行号报错并整体退出」，不静默修正、不丢弃脏行：
 * 题库是给孩子做题用的，宁可转换失败，也不要让错题悄悄进库。
 */

import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as XLSX from "xlsx";

const root = dirname(fileURLToPath(import.meta.url));
const rawDir = join(root, "raw-quiz-bank");
const dataDir = join(root, "quiz-data");

/* ============================ 表结构约定 ============================ */

/**
 * 表格列名。全部用**小写**作为内部键：读表头时统一转小写，
 * 于是 option_A / Option_A / option_a 都能认出来（Excel 里手写表头很容易大小写不一）。
 */
const REQUIRED_COLUMNS = ["id", "type", "stem", "answer", "tags"];
/** 难度列可缺省（缺省即 easy），也可留空（同样按 easy）。 */
const OPTIONAL_COLUMNS = ["option_a", "option_b", "option_c", "option_d", "difficulty", "analysis", "topic"];

const TYPES = ["SINGLE_CHOICE", "MULTIPLE_CHOICE", "TRUE_FALSE", "FILL_BLANK"];
const LETTERS = ["A", "B", "C", "D"];
const OPTION_COLUMNS = ["option_a", "option_b", "option_c", "option_d"];

/**
 * 「一张表 → 多个分类」的映射。
 *
 * 语文四个专题（诗词 / 文言文 / 名人事迹 / 成语典故）合并在一个 chinese-quiz.xlsx 里，
 * 靠 `topic` 列区分，每行的 topic 就是该题的**分类 id**。
 * 值里的 fields 说明这个专题用哪些列承载出处与知识点——各专题的历史写法不同：
 *   - 诗词/文言文/名人事迹：kb = [主知识点, 作品节点]，src 形如《静夜思》· 李白
 *   - 成语典故：kb 的首项是作品（《韩非子》），成语节点在后面
 * 导出时按同样的顺序写回，保证往返无损。
 *
 * 未在此表里的表（如 math-quiz.xlsx）一律「一表一分类」。
 */
const TOPIC_SPLIT_SHEETS = {
  chinese: {
    topics: ["poetry", "prose", "people", "idiom"],
  },
};

/** 新分类首次接入时的元数据；已有 quiz-data/<id>.json 时以文件里的为准。 */
const CATEGORY_DEFAULTS = {
  english: {
    label: "英语语法",
    color: "#E0483A",
    desc: "四年级五大核心语法：一般现在时、一般将来时、can、一般疑问句、What/Where 特殊疑问句",
    order: 5,
  },
};

/** 地理三个专题的合法取值（与 src/lib/bank-topics.ts 保持一致）。 */
const VALID_TOPICS = ["overview", "china", "world"];

/**
 * 不是题库表的 xlsx（各有自己的转换脚本，本脚本负责跳过）。
 * 目录扫描时排除，避免把「句子表」当成题库去校验 11 列。
 */
const NON_QUIZ_SHEETS = new Set(["english-sentences"]);

/** legacy 表（数据真源在 src/data/bank.ts，表格只是编辑入口）。 */
const LEGACY_SHEETS = new Set(["math", "science", "history", "geography"]);

/** 单选题合法答案：单个大写字母 A–D。 */
const SINGLE_RE = /^[A-D]$/;
/** 多选题合法答案：大写字母、逗号分隔、无空格、不重复，且至少两项。 */
const MULTI_RE = /^[A-D](,[A-D])+$/;
/** 判断题答案别名。 */
const TRUE_ALIASES = new Set(["true", "TRUE", "True", "对", "是", "T", "√"]);
const FALSE_ALIASES = new Set(["false", "FALSE", "False", "错", "否", "F", "×"]);

/* ============================ 读取表格 ============================ */

function listInputs(argv) {
  // 带值的选项自己吞掉下一个参数，别把它当成输入文件（`--out x.json` 的 x.json 不是表格）
  const VALUE_OPTIONS = new Set(["--out"]);
  const files = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (VALUE_OPTIONS.has(a)) {
      i++; // 跳过选项值
      continue;
    }
    if (a.startsWith("--")) continue; // 无值开关，如 --check
    files.push(a);
  }
  if (files.length) return files.map((f) => resolve(f));
  return readdirSync(rawDir)
    .filter((f) => /\.xlsx$/i.test(f) && !f.startsWith("~$")) // ~$ 是 Excel 的锁文件
    .filter((f) => !NON_QUIZ_SHEETS.has(f.replace(/\.xlsx$/i, "").replace(/-quiz$/i, "")))
    .sort()
    .map((f) => join(rawDir, f));
}

/**
 * 读取一张表 → 二维数组。
 *
 * 用 fs.readFileSync + XLSX.read 而不是 XLSX.readFile：
 * SheetJS 0.20.x 的 ESM 入口（xlsx.mjs）没有绑定 Node 的 fs，
 * 在 .mjs 里调用 readFile 会抛 "Cannot access file"。显式传 buffer 两边都可靠。
 *
 * 关键选项：
 * - `raw: true`：拿单元格原始值。`raw: false` 会按显示格式转字符串，
 *   把 2020 变成 "2020"、0.5 变成 "50%"，年份、数字答案会被悄悄改写。
 * - `defval: ""`：补齐空单元格，保证每行列数一致。
 * - `blankrows: false`：尽力跳过整行空白（实测对中间的空白行无效，调用方另有兜底过滤）。
 */
function readRows(file) {
  const buf = readFileSync(file);
  const wb = XLSX.read(buf, { type: "buffer", cellFormula: true, cellDates: false });
  if (!wb.SheetNames.length) throw new Error("工作簿里没有工作表");
  // 只读第一张表：约定表头在第一张表。
  const ws = wb.Sheets[wb.SheetNames[0]];
  if (!ws || !ws["!ref"]) throw new Error(`工作表「${wb.SheetNames[0]}」是空的`);
  return XLSX.utils.sheet_to_json(ws, { header: 1, raw: true, defval: "", blankrows: false });
}

/* ============================ 单元格归一 ============================ */

const isBlank = (v) => v === "" || v === null || v === undefined;

/** 单元格 → 文本。保留 \n；只去掉首尾空白（Excel 里误敲的空格不算内容）。 */
function text(v) {
  if (isBlank(v)) return "";
  if (typeof v === "string") return v.replace(/\r\n?/g, "\n").trim();
  if (typeof v === "number") return String(v);
  if (typeof v === "boolean") return v ? "true" : "false";
  return String(v).trim();
}

/** 单元格 → 原样文本（不 trim），用于题干与分析：保留作者排版，但换行统一成 \n。 */
function rawText(v) {
  if (isBlank(v)) return "";
  if (typeof v === "number") return String(v);
  if (typeof v === "boolean") return v ? "true" : "false";
  return String(v).replace(/\r\n?/g, "\n").replace(/^\s+|\s+$/g, "");
}

/* ============================ 逐行解析 ============================ */

/**
 * 解析一行。返回 `{ question }` 或 `{ error }`。
 * @param {unknown[]} row      该行原始单元格
 * @param {Map<string,number>} cols  表头名 → 列下标
 * @param {number} lineNo      表格里的真实行号（表头是第 1 行）
 */
function parseRow(row, cols, lineNo) {
  const cell = (name) => (cols.has(name) ? row[cols.get(name)] : undefined);

  const id = text(cell("id"));
  if (!id) return { error: "id 为空" };
  if (id.startsWith("#")) return { error: `id「${id}」是注释行，不支持在表内写注释` };

  const type = text(cell("type")).toUpperCase();
  if (!type) return { error: `id「${id}」的 type 为空` };
  if (!TYPES.includes(type)) {
    return { error: `id「${id}」的 type「${type}」非法，只能是 ${TYPES.join(" / ")}` };
  }

  const stem = rawText(cell("stem"));
  if (!stem) return { error: `id「${id}」的 stem 为空` };

  const options = OPTION_COLUMNS.map((name) => text(cell(name)));
  const filled = options.filter((o) => o !== "");

  // tags 一行同时带两类信息，用「分隔符」区分，不靠正则猜：
  //   用 | 分隔前半段是知识点 id（kb），后半段是出处/中文标签
  //   其实一个字符串就够了：`知识点id（可多个，逗号分隔）｜出处｜其他标签`
  // 为保持与 english-quiz.xlsx 里既有写法兼容，规则是：
  //   1) 全部按逗号切成若干项
  //   2) 形如 `xxx-yyy` 的 slug 项 → kb（en-pres-be、cn-li-bai、wk-jing-ye-si、cy-shou-zhu-dai-tu 都能认）
  //   3) 其余项里，第一项 → src（出处），全部 → 保留在 tags 里没人用，故只保留 src
  // 例外：以 `·` 或《》开头的项一定是出处，不当 kb。
  const tagsRaw = text(cell("tags"));
  const tagParts = tagsRaw
    .split(/[,，]/) // 中文逗号是常见手误，这里容忍
    .map((t) => t.trim())
    .filter(Boolean);

  // slug 判定：字母开头、全小写、含连接符，且不含中文/空格/标点
  const isSlug = (t) => /^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/.test(t);
  const looksLikeSource = (t) => /^[《「·]/.test(t) || /\s·\s/.test(t);
  const kbAll = tagParts.filter((t) => isSlug(t) && !looksLikeSource(t));
  const plainTags = tagParts.filter((t) => !kbAll.includes(t));
  const src = plainTags[0] ?? "";

  // topic 列（可选）：地理三专题用 overview / china / world；语文合并表用分类 id
  const topicRaw = text(cell("topic"));
  const topic = topicRaw || "";

  const difficultyRaw = text(cell("difficulty")).toLowerCase();
  const diffAlias = { easy: "easy", "易": "easy", "1": "easy", mid: "mid", medium: "mid", "中": "mid", "2": "mid", hard: "hard", "难": "hard", "3": "hard" };
  let difficulty = "easy";
  if (difficultyRaw !== "") {
    if (!diffAlias[difficultyRaw]) {
      return { error: `id「${id}」的 difficulty「${difficultyRaw}」非法，只能是 easy / mid / hard` };
    }
    difficulty = diffAlias[difficultyRaw];
  }

  const tip = rawText(cell("analysis"));
  const answerRaw = text(cell("answer"));
  if (!answerRaw) return { error: `id「${id}」的 answer 为空` };

  // 所有题型的公共尾部字段。顺序与现有 quiz-data/*.json 一致，
  // topic 只在有值时出现（地理/语文合并表才会写）。
  const tail = topic ? { src, tip, kb: kbAll, level: difficulty, topic } : { src, tip, kb: kbAll, level: difficulty };

  // 构造题目的字段顺序与现有 quiz-data/*.json 保持一致（q, o, a, src, tip, kb, level），
  // 这样表格转出来的 JSON 与手写 JSON 放在一起 diff 才干净。

  switch (type) {
    case "SINGLE_CHOICE": {
      if (filled.length !== 4) {
        return { error: `id「${id}」是单选题，四个选项必须都填（当前 ${filled.length} 个）` };
      }
      if (!SINGLE_RE.test(answerRaw)) {
        return { error: `id「${id}」单选题的 answer「${answerRaw}」应是大写字母 A–D 之一` };
      }
      const dup = new Set(options.map((o) => o.toLowerCase()));
      if (dup.size !== 4) return { error: `id「${id}」的选项有重复，会导致正确答案不唯一` };
      return { question: { id, q: stem, o: options, a: LETTERS.indexOf(answerRaw), ...tail } };
    }

    case "MULTIPLE_CHOICE": {
      if (filled.length !== 4) {
        return { error: `id「${id}」是多选题，四个选项必须都填（当前 ${filled.length} 个）` };
      }
      if (!MULTI_RE.test(answerRaw)) {
        return { error: `id「${id}」多选题的 answer「${answerRaw}」应写成 A,C（大写字母、英文逗号、无空格、至少两项）` };
      }
      const letters = answerRaw.split(",");
      const dup = new Set(options.map((o) => o.toLowerCase()));
      if (dup.size !== 4) return { error: `id「${id}」的选项有重复，会导致正确答案不唯一` };
      return { question: { id, q: stem, o: options, answers: letters, ...tail } };
    }

    case "TRUE_FALSE": {
      if (filled.length > 0) {
        return { error: `id「${id}」是判断题，选项列应留空（当前填了 ${filled.length} 个）` };
      }
      let value;
      if (TRUE_ALIASES.has(answerRaw)) value = true;
      else if (FALSE_ALIASES.has(answerRaw)) value = false;
      else return { error: `id「${id}」判断题的 answer「${answerRaw}」应填 true / false（也认 对 / 错）` };
      return { question: { id, q: stem, answer: value, ...tail } };
    }

    case "FILL_BLANK": {
      if (filled.length > 0) {
        return { error: `id「${id}」是填空题，选项列应留空（当前填了 ${filled.length} 个）` };
      }
      const holes = stem.match(/_{3,}/g)?.length ?? 0;
      if (holes === 0) {
        return { error: `id「${id}」是填空题，但题干里没有 ___ 占位符` };
      }
      // ';' 分空，'|' 分同义写法：JavaScript|JS;1995
      const blanks = answerRaw.split(";").map((seg) =>
        seg
          .split("|")
          .map((s) => s.trim())
          .filter(Boolean),
      );
      if (blanks.some((b) => b.length === 0)) {
        return { error: `id「${id}」填空题的 answer「${answerRaw}」有空缺（检查 ; 或 | 前后是否漏了内容）` };
      }
      if (blanks.length !== holes) {
        return {
          error: `id「${id}」填空题有 ${holes} 个空，answer 却给了 ${blanks.length} 组答案（用 ; 分隔）`,
        };
      }
      return { question: { id, q: stem, blanks, ...tail } };
    }
  }
  return { error: `id「${id}」的题型未知` };
}

/* ============================ 分类元数据 ============================ */

/**
 * 读一个分类的元数据：优先取现有 quiz-data/<id>.json 里的 label/color/desc/order，
 * 没有就退回脚本里的默认值并**记为问题**（不静默补一个占位标题）。
 */
function readCategoryMeta(id, name, problems, warn) {
  const existingFile = join(dataDir, `${id}.json`);
  if (existsSync(existingFile)) {
    const meta = JSON.parse(readFileSync(existingFile, "utf8"));
    const out = {
      id: String(meta.id || id),
      label: String(meta.label || "").trim(),
      color: String(meta.color || "#2E96C4").trim(),
      desc: String(meta.desc || "").trim(),
      order: Number.isFinite(Number(meta.order)) ? Number(meta.order) : 99,
    };
    if (!out.label) problems.push(`${name}: 分类「${id}」的 quiz-data/${id}.json 缺少 label`);
    if (!/^#[0-9a-fA-F]{3,8}$/.test(out.color)) {
      problems.push(`${name}: 分类「${id}」的 color「${out.color}」不是合法的 #RRGGBB`);
    }
    return out;
  }
  const d = CATEGORY_DEFAULTS[id];
  if (!d) {
    problems.push(
      `${name}: 分类「${id}」没有 quiz-data/${id}.json，也没有在 CATEGORY_DEFAULTS 里登记，无法确定 label/color/order`,
    );
    return null;
  }
  warn(`分类「${id}」新建，使用 CATEGORY_DEFAULTS 里的元数据`);
  return {
    id,
    label: d.label,
    color: d.color,
    desc: d.desc ?? "",
    order: Number.isFinite(Number(d.order)) ? Number(d.order) : 99,
  };
}

/**
 * 把一张表的题目按分类分组。
 *
 * 三种模式：
 *   1. topic 切分（chinese-quiz.xlsx）：每行的 topic 就是分类 id，必须落在允许的专题里；
 *   2. 单分类（english-quiz.xlsx）：整张表一个分类，分类 id 由文件名或 id 前缀决定；
 *   3. legacy（math/science/history/geography）：数据真源在 src/data/bank.ts，
 *      这里只做校验或（带 --write-bank 时）回写，不产出 quiz-data/*.json。
 */
function groupByCategory(file, questions, cols, problems, warn) {
  const base = basename(file).replace(/\.xlsx$/i, "");
  const idPrefix = questions[0].id.split("_")[0];
  const tableId = base.replace(/-quiz$/i, "");

  // ---- 1. topic 切分 ----
  if (cols.has("topic") && TOPIC_SPLIT_SHEETS[tableId]) {
    const allowed = TOPIC_SPLIT_SHEETS[tableId].topics;
    const groups = new Map();
    for (const q of questions) {
      const t = q.topic;
      if (!t) {
        problems.push(`${base}: id「${q.id}」缺少 topic（本表必须按 ${allowed.join(" / ")} 分类）`);
        continue;
      }
      if (!allowed.includes(t)) {
        problems.push(`${base}: id「${q.id}」的 topic「${t}」不在允许范围内（${allowed.join(" / ")}）`);
        continue;
      }
      if (!groups.has(t)) groups.set(t, []);
      groups.get(t).push(q);
    }
    const missing = allowed.filter((t) => !groups.has(t));
    if (missing.length) problems.push(`${base}: 表格里没有以下专题的题目：${missing.join("、")}`);
    return [...groups.entries()].map(([topicId, qs]) => ({ categoryId: topicId, questions: qs }));
  }

  // ---- 2. 单分类 ----
  return [{ categoryId: idPrefix === "en" ? "english" : tableId, questions }];
}

/* ============================ 主流程 ============================ */

const argv = process.argv.slice(2);
const checkOnly = argv.includes("--check");
const outOverride = (() => {
  const i = argv.indexOf("--out");
  return i >= 0 ? argv[i + 1] : "";
})();

const warnings = [];
const warn = (msg) => warnings.push(msg);
const problems = [];
const outputs = [];

const files = listInputs(argv);
if (!files.length) {
  console.error("没有找到任何 xlsx 文件（看 raw-quiz-bank/ 目录）");
  process.exit(1);
}

for (const file of files) {
  if (!existsSync(file)) {
    problems.push(`${file}: 文件不存在`);
    continue;
  }
  const name = basename(file);
  let rows;
  try {
    rows = readRows(file);
  } catch (e) {
    problems.push(`${name}: 读取失败 —— ${e.message}`);
    continue;
  }
  if (rows.length < 2) {
    problems.push(`${name}: 只有表头，没有题目`);
    continue;
  }

  // ---- 表头 ----
  const header = rows[0].map((h) => text(h).toLowerCase().replace(/\s+/g, "_"));
  const cols = new Map();
  header.forEach((h, i) => {
    if (h) cols.set(h, i);
  });
  const missing = REQUIRED_COLUMNS.filter((c) => !cols.has(c));
  if (missing.length) {
    problems.push(`${name}: 缺少必需的列 ${missing.join("、")}（实际表头：${rows[0].filter((h) => text(h)).join(", ")}）`);
    continue;
  }
  const unknown = [...cols.keys()].filter((c) => ![...REQUIRED_COLUMNS, ...OPTIONAL_COLUMNS].includes(c));
  if (unknown.length) warn(`${name}: 有未识别的列 ${unknown.join("、")}（会被忽略）`);

  // ---- 逐行 ----
  const questions = [];
  const seenId = new Map();
  const seenStem = new Map();
  let skipped = 0;

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const lineNo = r + 1; // 表格行号（1 基，含表头）
    // 注意：sheet_to_json 的 blankrows:false 对「全空行」并不生效（中间的空行仍会返回），
    // 所以这里自己过滤一遍，顺带统计跳过的行数。
    const meaningful = row.some((v) => !isBlank(v) && text(v) !== "");
    if (!meaningful) {
      skipped++;
      continue;
    }
    // Excel 的公式错误值（#DIV/0! 等）在 SheetJS 里读成空串，这里兜一句提示
    const looksLikeError = row.some((v) => typeof v === "string" && /^#(REF|DIV\/0|VALUE|NAME|N\/A|NUM|NULL)!?$/.test(v.trim()));
    if (looksLikeError) {
      problems.push(`${name} 第 ${lineNo} 行：含有公式错误值（如 #REF!），请先把公式结果改成纯文本再转`);
      continue;
    }

    const res = parseRow(row, cols, lineNo);
    if (res.error) {
      problems.push(`${name} 第 ${lineNo} 行：${res.error}`);
      continue;
    }
    const q = res.question;
    if (seenId.has(q.id)) {
      problems.push(`${name} 第 ${lineNo} 行：id「${q.id}」与第 ${seenId.get(q.id)} 行重复`);
      continue;
    }
    if (seenStem.has(q.q)) {
      problems.push(`${name} 第 ${lineNo} 行：题干与第 ${seenStem.get(q.q)} 行重复（「${q.q.slice(0, 20)}」）`);
      continue;
    }
    seenId.set(q.id, lineNo);
    seenStem.set(q.q, lineNo);
    questions.push(q);
  }

  if (skipped) warn(`${name}: 跳过 ${skipped} 个空行`);
  if (!questions.length) {
    problems.push(`${name}: 没有一行能转成题目`);
    continue;
  }

  // ---- 校验 topic 取值（只对地理类表生效） ----
  const firstPrefix = questions[0].id.split("_")[0];
  if (cols.has("topic") && firstPrefix === "geo") {
    for (const q of questions) {
      if (q.topic && !VALID_TOPICS.includes(q.topic)) {
        problems.push(`${name}: id「${q.id}」的 topic「${q.topic}」非法，只能是 ${VALID_TOPICS.join(" / ")}`);
      }
    }
  }

  // ---- 分组 ----
  const tableId = name.replace(/\.xlsx$/i, "").replace(/-quiz$/i, "");
  const groups = groupByCategory(file, questions, cols, problems, warn);

  if (LEGACY_SHEETS.has(tableId)) {
    // 数据真源在 bank.ts，脚本只负责校验；--write-bank 时才回写
    for (const g of groups) {
      outputs.push({ file: name, legacy: tableId, outPath: "", payload: null, questions: g.questions, count: g.questions.length });
    }
    continue;
  }

  for (const g of groups) {
    const cat = readCategoryMeta(g.categoryId, name, problems, warn);
    if (!cat) continue;
    // 单分类且表里写了 topic 的情况：topic 是分类 id，不进题干数据
    const qs = g.questions.map((q) => {
      const { topic, category, ...rest } = q;
      return rest;
    });
    const payload = {
      id: cat.id,
      label: cat.label,
      color: cat.color,
      desc: cat.desc,
      order: cat.order,
      questions: qs,
    };
    // --out 只适合「一表一分类」；一张表拆出多个分类时，按 <out>/<分类>.json 各写各的，
    // 否则四个专题会互相覆盖，最后只剩一个。
    const outPath = outOverride
      ? groups.length > 1
        ? join(outOverride.replace(/\.json$/i, ""), `${cat.id}.json`)
        : outOverride
      : join(dataDir, `${cat.id}.json`);
    outputs.push({ file: name, outPath, payload, count: qs.length, legacy: null });
  }
}

/* ============================ 汇总输出 ============================ */

// 警告（跳过空行、未识别的列等）即使后续失败也要输出：否则用户只看到报错，
// 不知道「跳过的那几行」是不是自己误删的。
if (warnings.length) {
  const out = problems.length ? console.error : console.warn;
  out("\n提示：");
  for (const w of warnings) out("  · " + w);
}

if (problems.length) {
  console.error("\n转换失败，请先修正表格：");
  for (const p of problems) console.error("  - " + p);
  console.error(`\n共 ${problems.length} 处问题，未写入任何文件${checkOnly ? "" : "（本次运行不会产生半成品）"}`);
  process.exit(1);
}

for (const o of outputs) {
  // legacy 表（数学/科学/历史/地理）：数据真源在 bank.ts，这里只校验，不写 quiz-data
  if (o.legacy) {
    console.log(`  [legacy] ${o.file.padEnd(20)} ${o.count} 题校验通过（真源 src/data/bank.ts，不写 JSON）`);
    continue;
  }
  const json = JSON.stringify(o.payload, null, 2);
  if (checkOnly) {
    console.log(`  [check] ${o.file} → ${o.payload.id}：${o.count} 题（未写文件）`);
    continue;
  }
  mkdirSync(dirname(o.outPath), { recursive: true });
  writeFileSync(o.outPath, json, "utf8");
  console.log(`  ${o.file.padEnd(24)} → ${o.payload.id}：${o.count} 题  ${o.outPath.replace(root + "/", "")}`);
}

if (!checkOnly) {
  const jsonOut = outputs.filter((o) => !o.legacy);
  const legacyOut = outputs.filter((o) => o.legacy);
  const total = jsonOut.reduce((n, o) => n + o.count, 0);
  if (jsonOut.length) console.log(`\n转换完成：${jsonOut.length} 个分类 / ${total} 题`);
  if (legacyOut.length) console.log(`另有 ${legacyOut.length} 个 legacy 表仅做校验`);
  console.log("下一步：node build-quiz.mjs（或 npm run build:data）");
}
