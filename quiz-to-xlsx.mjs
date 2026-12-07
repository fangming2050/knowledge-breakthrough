/**
 * 题库 → raw-quiz-bank/<学科>-quiz.xlsx
 *
 * 用法：
 *   node quiz-to-xlsx.mjs               # 导出全部学科表格
 *   node quiz-to-xlsx.mjs --only chinese,math
 *   node quiz-to-xlsx.mjs --dry-run     # 只报告将要写什么，不落盘
 *
 * 学科与来源
 * ----------
 *   chinese-quiz.xlsx      诗词 / 文言文 / 名人事迹 / 成语典故  ← quiz-data/{poetry,prose,people,idiom}.json
 *                          合并在一个表里，靠 topic 列区分（topic = 分类 id）
 *   english-quiz.xlsx      英语语法                            ← quiz-data/english.json（已有，默认跳过以免覆盖手工修改）
 *   math-quiz.xlsx         数学                                ← src/data/bank.ts
 *   science-quiz.xlsx      科学                                ← src/data/bank.ts
 *   history-quiz.xlsx      历史国学                            ← src/data/bank.ts
 *   geography-quiz.xlsx    地理常识（三专题，带 topic 列）      ← src/data/bank.ts（只读快照）
 *
 * 已存在的表格默认**不覆盖**（加 --force 才重写），避免把你在 Excel 里的编辑冲掉。
 */

import { readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { writeSheet, HEADERS, TOPIC_HEADERS, RAW_DIR } from "./quiz-xlsx-writer.mjs";
import { readSentencesFromTs, SENTENCE_HEADERS } from "./sentences-io.mjs";
import { readBank } from "./bank-io.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const dataDir = join(root, "quiz-data");

const argv = process.argv.slice(2);
const dryRun = argv.includes("--dry-run");
const force = argv.includes("--force");
const onlyIdx = argv.indexOf("--only");
const only = onlyIdx >= 0 ? argv[onlyIdx + 1].split(",").map((s) => s.trim()) : null;

const want = (id) => !only || only.includes(id);

/* ============================ 语文合并表 ============================ */

/** 四个语文专题的固定顺序（与分类 order 一致） */
const CHINESE_CATEGORIES = ["poetry", "prose", "people", "idiom"];

function buildChinese() {
  const rows = [];
  const counts = {};
  for (const cat of CHINESE_CATEGORIES) {
    const file = join(dataDir, `${cat}.json`);
    if (!existsSync(file)) throw new Error(`缺少 ${file}`);
    const data = JSON.parse(readFileSync(file, "utf8"));
    const catId = String(data.id || cat);
    counts[catId] = data.questions.length;
    data.questions.forEach((q, i) => {
      const id = q.id ?? `${catId}_${String(i + 1).padStart(3, "0")}`;
      const kb = Array.isArray(q.kb) ? q.kb : [];
      const tags = [...kb, q.src].filter(Boolean).join(",");
      // 列顺序：id,type,stem,A,B,C,D,answer,tags,topic,difficulty,analysis
      rows.push([
        id,
        "SINGLE_CHOICE",
        q.q,
        q.o[0], q.o[1], q.o[2], q.o[3],
        "ABCD"[q.a],
        tags,
        catId,
        q.level ?? "",
        q.tip ?? "",
      ]);
    });
  }
  return { rows, counts };
}

/* ============================ bank.ts 各科目 ============================ */

/** 学科 → (文件, id 前缀, 是否带 topic 列) */
const BANK_SHEETS = [
  { key: "math", subject: "数学", file: "math-quiz.xlsx", prefix: "math" },
  { key: "science", subject: "科学", file: "science-quiz.xlsx", prefix: "sci" },
  { key: "history", subject: "历史国学", file: "history-quiz.xlsx", prefix: "his" },
  { key: "geography", subject: "地理常识", file: "geography-quiz.xlsx", prefix: "geo", withTopic: true },
];

function buildBankSheet(spec, bySubject) {
  const qs = bySubject.get(spec.subject) ?? [];
  const rows = qs.map((q, i) => {
    const id = `${spec.prefix}_${String(i + 1).padStart(3, "0")}`;
    const kb = q.kb ?? [];
    const tags = [...kb, q.src].filter(Boolean).join(",");
    const base = [
      id,
      "SINGLE_CHOICE",
      q.q,
      q.o[0], q.o[1], q.o[2], q.o[3],
      "ABCD"[q.a],
      tags,
    ];
    if (spec.withTopic) {
      base.push(q.topic ?? "");
      base.push(q.level ?? "");
      base.push(q.tip ?? "");
    } else {
      base.push(q.level ?? "");
      base.push(q.tip ?? "");
    }
    return base;
  });
  return rows;
}

/* ============================ 主流程 ============================ */

const plan = [];

if (want("chinese")) {
  const { rows, counts } = buildChinese();
  plan.push({ key: "chinese", file: "chinese-quiz.xlsx", headers: TOPIC_HEADERS, rows, detail: counts });
}
if (want("english")) {
  const file = join(dataDir, "english.json");
  if (existsSync(file)) {
    const data = JSON.parse(readFileSync(file, "utf8"));
    const rows = data.questions.map((q) => {
      const kb = Array.isArray(q.kb) ? q.kb : [];
      return [
        q.id, "SINGLE_CHOICE", q.q,
        q.o[0], q.o[1], q.o[2], q.o[3],
        "ABCD"[q.a],
        [...kb, q.src].filter(Boolean).join(","),
        q.level ?? "", q.tip ?? "",
      ];
    });
    plan.push({ key: "english", file: "english-quiz.xlsx", headers: HEADERS, rows });
  }
}

// 句子跟读表：4 列，数据来自 src/data/sentences.ts（由句子自己的转换链维护）
if (want("sentences")) {
  try {
    const ss = readSentencesFromTs();
    if (ss.length) {
      plan.push({
        key: "sentences",
        file: "english-sentences.xlsx",
        headers: SENTENCE_HEADERS,
        rows: ss.map((x) => [x.id, x.en, x.cn, x.note ?? ""]),
        widths: { id: 12, en: 46, cn: 34, note: 44 },
        rowHeight: 26,
      });
    }
  } catch (e) {
    console.warn("  跳过句子表：" + e.message);
  }
}

const needBank = BANK_SHEETS.some((s) => want(s.key));
const bySubject = needBank ? readBank() : new Map();
for (const spec of BANK_SHEETS) {
  if (!want(spec.key)) continue;
  const rows = buildBankSheet(spec, bySubject);
  if (!rows.length) continue;
  plan.push({
    key: spec.key,
    file: spec.file,
    headers: spec.withTopic ? TOPIC_HEADERS : HEADERS,
    rows,
  });
}

let written = 0;
let skipped = 0;
for (const item of plan) {
  const path = join(RAW_DIR, item.file);
  const exists = existsSync(path);
  const size = exists ? statSync(path).size : 0;
  const detail = item.detail ? "（" + Object.entries(item.detail).map(([k, v]) => `${k} ${v}`).join(" / ") + "）" : "";

  if (exists && !force) {
    console.log(`  跳过 ${item.file.padEnd(22)} 已存在（${item.rows.length} 行，${size} 字节），加 --force 才覆盖`);
    skipped++;
    continue;
  }
  if (dryRun) {
    console.log(`  [dry] 将写入 ${item.file.padEnd(22)} ${item.rows.length} 行${detail}`);
    continue;
  }
  writeSheet(path, item.headers, item.rows, {
    widths: item.widths,
    rowHeight: item.rowHeight,
  });
  console.log(`  写入 ${item.file.padEnd(22)} ${item.rows.length} 行${detail}`);
  written++;
}

if (dryRun) console.log("\n（--dry-run：没有写任何文件）");
else console.log(`\n完成：写入 ${written} 个 / 跳过 ${skipped} 个`);
console.log("下一步：node xlsx-to-quiz.mjs（把表格转回 JSON）或 npm run build:data");
