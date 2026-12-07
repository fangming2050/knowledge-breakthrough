/**
 * quiz-data/_geo-*.json  →  src/data/bank.ts 里的「地理常识」题库块
 *
 * 为什么要有这一步
 * ----------------
 * 人工写题时为了核对方便，我把正确项都放在第一位（o[0] 恒为正确答案）。
 * 但直接入库会有两个问题：
 *   1. 答案下标全是 0，孩子两次就摸出规律；
 *   2. 内建 BANK 的不变式是「o[0] 为正确项」，可一旦把正确项挪到别处就必须同步改 a。
 * 本脚本用固定种子洗牌，既保证入库后 a 分布均匀，又保证每次重跑结果一致（可复现、可 diff）。
 *
 * 数据源（都是下划线开头，build-kb / build-quiz 会自动跳过，不会被打包成分类）
 * ----------------------------------------------------------------
 *   _geography-src.json      地理总览 + 原有分支题（151）
 *   _geo-china-src.json      中国地理
 *   _geo-world-src.json      世界地理
 * 每题的 `topic` 决定它属于哪个专题：overview / china / world。
 *
 * 产物：src/data/bank.ts 中 `// >>> 地理题库 BEGIN` 与 `// <<< 地理题库 END` 之间的内容。
 * 该标记块整块重建，所以要改地理题请改源文件再重跑，不要直接改 bank.ts。
 * 标记块之外的旧地理常识题仍手工维护（它们已有 topic，不会被覆盖）。
 *
 * 用法：node build-geo-bank.mjs
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const bankPath = join(dir, "src/data/bank.ts");

const SOURCES = [
  "quiz-data/_geography-src.json",
  "quiz-data/_geo-china-src.json",
  "quiz-data/_geo-world-src.json",
];

const TOPICS = new Set(["overview", "china", "world"]);

const BEGIN = "  // >>> 地理题库 BEGIN（由 build-geo-bank.mjs 生成，请勿手改）";
const END = "  // <<< 地理题库 END";

/** 线性同余伪随机，固定种子 → 结果可复现 */
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

const rand = seeded(20261206);

/** 原地洗牌（Fisher-Yates），返回新数组 */
function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const problems = [];
const seenQ = new Set();
const lines = [];
const dist = [0, 0, 0, 0];
const topicTally = {};
const diffTally = { easy: 0, mid: 0, hard: 0 };
/** 与 build-quiz.mjs 保持一致的难度别名表 */
const DIFF_ALIASES = {
  easy: "easy", "易": "easy", "1": "easy",
  mid: "mid", medium: "mid", "中": "mid", "2": "mid",
  hard: "hard", "难": "hard", "3": "hard"
};

let total = 0;
for (const rel of SOURCES) {
  const abs = join(dir, rel);
  if (!existsSync(abs)) {
    problems.push(`${rel}：文件不存在`);
    continue;
  }
  let src;
  try {
    src = JSON.parse(readFileSync(abs, "utf8"));
  } catch (e) {
    problems.push(`${rel}：JSON 解析失败 ${e.message}`);
    continue;
  }
  if (!Array.isArray(src)) {
    problems.push(`${rel}：顶层应为数组`);
    continue;
  }

  src.forEach((q, i) => {
    const tag = `${rel} 第 ${i + 1} 题`;
    const text = String(q.q || "").trim();
    const opts = Array.isArray(q.o) ? q.o.map((x) => String(x).trim()) : [];
    // kb 允许写成字符串或字符串数组，统一归一成数组（手写源文件时常漏掉方括号）
    const kb = (Array.isArray(q.kb) ? q.kb : q.kb ? [q.kb] : []).map((x) => String(x).trim()).filter(Boolean);
    const topic = String(q.topic || "").trim();

    if (!text) return problems.push(`${tag}：题干为空`);
    if (opts.length !== 4 || opts.some((x) => !x)) return problems.push(`${tag}：选项必须是 4 个非空字符串`);
    if (new Set(opts.map((x) => x.toLowerCase())).size !== 4) return problems.push(`${tag}：选项有重复`);
    if (q.a !== 0) return problems.push(`${tag}：源文件约定 a 恒为 0（o[0] 为正确项），实际为 ${q.a}`);
    if (!kb.length) return problems.push(`${tag}：缺少 kb 知识点关联`);
    if (!TOPICS.has(topic)) return problems.push(`${tag}：topic 必须是 overview / china / world 之一，实际为「${topic}」`);
    if (seenQ.has(text)) return problems.push(`${tag}：题干重复`);
    if (!q.tip || !q.src) return problems.push(`${tag}：缺少 tip 或 src`);
    seenQ.add(text);
    total++;

    // 打乱选项并重新定位正确答案下标
    const correct = opts[0];
    const shuffled = shuffle(opts, rand);
    const a = shuffled.indexOf(correct);
    dist[a]++;
    topicTally[topic] = (topicTally[topic] ?? 0) + 1;

    const str = (s) => JSON.stringify(s);
    // 难度：源文件写 level，缺省 easy。值为 undefined 时整个 level 字段不出现，
    // 让 bank.ts 保持简洁（前端 normalize 同样兜底成 easy）
    const level = DIFF_ALIASES[String(q.level ?? "").trim().toLowerCase()];
    if (q.level != null && String(q.level).trim() !== "" && !level) {
      return problems.push(`${tag}：难度 level 无法识别：${JSON.stringify(q.level)}`);
    }
    const levelPart = level ? `,level:${str(level)}` : "";
    if (level) diffTally[level]++;
    lines.push(
      `  {s:"地理常识",q:${str(text)},o:[${shuffled.map(str).join(",")}],a:${a},` +
        `tip:${str(q.tip)},src:${str(q.src)},kb:[${kb.map(str).join(",")}],topic:${str(topic)}${levelPart}},`,
    );
  });
}

if (problems.length) {
  console.error("题库源文件有问题：");
  problems.forEach((p) => console.error("  - " + p));
  process.exit(1);
}

const block = [BEGIN, ...lines, END].join("\n");
const text = readFileSync(bankPath, "utf8");
const beginIdx = text.indexOf(BEGIN);
const endIdx = text.indexOf(END);

if (beginIdx < 0 || endIdx < beginIdx) {
  console.error("在 src/data/bank.ts 里找不到地理题库的标记块，请先确认 BEGIN/END 注释存在");
  process.exit(1);
}
const next = text.slice(0, beginIdx) + block + text.slice(endIdx + END.length);
writeFileSync(bankPath, next, "utf8");

console.log(`注入完成：${total} 道地理题 → src/data/bank.ts`);
console.log(`  专题分布：总览 ${topicTally.overview ?? 0} / 中国 ${topicTally.china ?? 0} / 世界 ${topicTally.world ?? 0}`);
console.log(`  已标难度：易 ${diffTally.easy} / 中 ${diffTally.mid} / 难 ${diffTally.hard}（未标的按易处理）`);
console.log(`  答案下标：0→${dist[0]} / 1→${dist[1]} / 2→${dist[2]} / 3→${dist[3]}`);
