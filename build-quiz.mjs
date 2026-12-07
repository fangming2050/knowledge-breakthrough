/**
 * quiz-data/*.json  →  quiz.json  +  quiz.bundle.js
 *
 * 数据分层（与英语词库 build-words.mjs 同构）
 * --------
 *   quiz-data/                      唯一真源（人工维护，一个分类一个文件）
 *     poetry.json                   古代诗词
 *     prose.json                    文言文
 *     people.json                   名人事迹
 *     idiom.json                    成语典故
 *     _themes.json                  预留：跨分类的综合题（下划线开头 = 辅助文件）
 *   quiz.json / quiz.bundle.js       编译产物，请勿手改
 *
 * 为什么还要 quiz.bundle.js：浏览器不允许 file:// 页面用 fetch 读本地 JSON
 * （CORS），但允许 <script src> 同步加载同目录 .js，所以留一份同步副本，
 * 让「双击 index.html」也能玩到完整题库。http(s) 下优先 fetch quiz.json。
 *
 * 新增分类：往 quiz-data/ 丢一个同名结构的 JSON 文件，重跑脚本即可，无需改代码。
 * 用法：node build-quiz.mjs
 */

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const dataDir = join(dir, "quiz-data");
const outJson = join(dir, "quiz.json");
const outBundle = join(dir, "quiz.bundle.js");

const files = readdirSync(dataDir).filter(f => f.endsWith(".json") && !f.startsWith("_")).sort();
if (!files.length) {
  console.error("quiz-data/ 里没有分类 JSON 文件");
  process.exit(1);
}

/**
 * 难度档位。源文件里写 `level: "easy" | "mid" | "hard"`（也认 易/中/难、1/2/3）。
 * 没写就是 easy，写错了只在构建日志里警告并退回 easy，不阻断构建。
 */
const DIFF_ALIASES = {
  easy: "easy", "易": "easy", "1": "easy",
  mid: "mid", medium: "mid", "中": "mid", "2": "mid",
  hard: "hard", "难": "hard", "3": "hard"
};
const normalizeDifficulty = (v) => DIFF_ALIASES[String(v ?? "").trim().toLowerCase()] || "easy";

const categories = [];
const questions = [];
const seenId = new Set();
const seenQ = new Set();
const problems = [];
const fail = (file, msg) => problems.push(`${file}: ${msg}`);

for (const file of files) {
  let raw;
  try {
    raw = JSON.parse(readFileSync(join(dataDir, file), "utf8"));
  } catch (e) {
    fail(file, "JSON 解析失败：" + e.message);
    continue;
  }
  const cat = {
    id: String(raw.id || "").trim(),
    label: String(raw.label || "").trim(),
    color: /^#[0-9a-fA-F]{3,8}$/.test(raw.color) ? raw.color : "#2E96C4",
    desc: String(raw.desc || "").trim(),
    order: Number.isFinite(Number(raw.order)) ? Number(raw.order) : 99
  };
  if (!cat.id || !cat.label) { fail(file, "缺少 id 或 label"); continue; }
  if (!Array.isArray(raw.questions)) { fail(file, "缺少 questions 数组"); continue; }

  let count = 0;
  raw.questions.forEach((q, i) => {
    const tag = `${file} 第 ${i + 1} 题`;
    if (!q || typeof q !== "object") { fail(tag, "不是对象"); return; }
    const text = String(q.q || "").trim();
    const opts = Array.isArray(q.o) ? q.o.map(x => String(x == null ? "" : x).trim()) : [];
    const ans = Number(q.a);
    if (!text) { fail(tag, "题干为空"); return; }
    if (opts.length !== 4 || opts.some(x => !x)) { fail(tag, "选项必须是 4 个非空字符串"); return; }
    if (new Set(opts.map(x => x.toLowerCase())).size !== 4) { fail(tag, "选项有重复"); return; }
    if (!Number.isInteger(ans) || ans < 0 || ans > 3) { fail(tag, "答案下标 a 必须是 0~3"); return; }
    const id = String(q.id || `${cat.id}-${String(i + 1).padStart(2, "0")}`).trim();
    if (seenId.has(id)) { fail(tag, "题目 id 重复：" + id); return; }
    if (seenQ.has(text)) { fail(tag, "题干与其他题重复：" + text.slice(0, 20)); return; }
    seenId.add(id); seenQ.add(text);
    const rawLevel = q.level;
    if (rawLevel != null && String(rawLevel).trim() !== "" && !DIFF_ALIASES[String(rawLevel).trim().toLowerCase()]) {
      fail(tag, `难度 level 无法识别：${JSON.stringify(rawLevel)}（只认 easy / mid / hard，或 易 / 中 / 难）`);
      return;
    }
    questions.push({
      id, category: cat.id,
      q: text,
      o: opts,
      a: ans,
      tip: String(q.tip || "").trim(),
      src: String(q.src || "").trim(),
      // 关联到 knowledge-bank 的知识点 id（可选）；由 build-kb.mjs 校验是否存在
      kb: Array.isArray(q.kb) ? q.kb.filter(x => typeof x === "string" && x.trim()).map(x => x.trim()) : [],
      // 难度：手填，缺省 easy。必写字段——前端 normalize 会再兜一次底
      level: normalizeDifficulty(q.level)
    });
    count++;
  });
  if (count < 4) fail(file, `有效题目仅 ${count} 道，不足 4 道无法组成四选一`);
  cat.count = count;
  categories.push(cat);
  console.log(`  ${file.padEnd(20)} → ${cat.label.padEnd(6)} ${count} 题`);
}

if (problems.length) {
  console.error("\n构建失败，请先修正：");
  problems.forEach(p => console.error("  - " + p));
  process.exit(1);
}

categories.sort((a, b) => a.order - b.order || a.label.localeCompare(b.label, "zh"));
const order = new Map(categories.map((c, i) => [c.id, i]));
questions.sort((a, b) => (order.get(a.category) - order.get(b.category)) || a.id.localeCompare(b.id));

const out = { version: 1, categories, questions };
writeFileSync(outJson, JSON.stringify(out, null, 2), "utf8");
writeFileSync(outBundle, "window.QUIZ_BUNDLE = " + JSON.stringify(out) + ";\n", "utf8");
const diffCount = questions.reduce((acc, q) => { acc[q.level] = (acc[q.level] || 0) + 1; return acc; }, {});
console.log(`\n构建完成：${categories.length} 个分类 / ${questions.length} 道题`);
console.log(`  难度分布  易 ${diffCount.easy || 0} / 中 ${diffCount.mid || 0} / 难 ${diffCount.hard || 0}`);
console.log("  " + outJson.replace(dir + "/", ""));
console.log("  " + outBundle.replace(dir + "/", ""));
