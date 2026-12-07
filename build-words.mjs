/**
 * words-data/*.json  →  words.json  +  words.bundle.js
 *
 * 数据分层
 * --------
 *   words-data/                 唯一真源（人工维护，按教材分册，一册一个文件）
 *     pep-primary-g3-s1.json   命名：{edition}-{stage}-g{grade}[-s{term}].json
 *     pep-junior-g7-s1.json     已收录：初中 7~9 年级 5 册（丢文件即可，无需改代码）
 *     pep-junior-g9.json        -s 可省略 = 全册（term=0）
 *     pep-senior-g10-s1.json   未来加高中：同上
 *     _themes.json             趣味主题词（下划线开头 = 辅助文件，不当作教材册）
 *     _overrides.json           可选：人工修正个别词条，按 word 匹配覆盖
 *   words.json / words.bundle.js   编译产物，请勿手改
 *
 * 为什么还要 words.bundle.js：浏览器不允许 file:// 页面用 fetch 读本地文件
 * （CORS），但允许 <script src> 同步加载同目录的 .js，所以留一份同步副本，
 * 让「双击 index.html」也能玩到完整词库。线上 http(s) 会优先 fetch words.json。
 *
 * 用法：node build-words.mjs
 */

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const dataDir = join(dir, "words-data");

/**
 * 词条的难度（易 / 中 / 难）。
 *
 * 词库里已有 `level`（1~3，按学级/年级推导），语义就是「这个词有多难」，
 * 所以直接对齐三档；作者也可以在 overrides / _themes.json 里手填
 * `difficulty` 覆盖自动结果。缺省按 easy（最保守，不把没标的词标成难）。
 */
const DIFF_ALIASES = {
  easy: "easy", "易": "easy", "1": "easy",
  mid: "mid", medium: "mid", "中": "mid", "2": "mid",
  hard: "hard", "难": "hard", "3": "hard"
};
const diffOf = (level, override) => {
  const manual = DIFF_ALIASES[String(override ?? "").trim().toLowerCase()];
  if (manual) return manual;
  return level >= 3 ? "hard" : level === 2 ? "mid" : "easy";
};
const outJson = join(dir, "words.json");
const outBundle = join(dir, "words.bundle.js");

/* 学级定义：初中 / 高中 即使暂时没有词库也先占位，页面会显示「敬请期待」，
   等 words-data/ 里出现对应册文件后自动解锁。新增学级只需在这里加一行。 */
const STAGE_DEFS = [
  { id: "primary", label: "小学",     order: 1, color: "#F05436" },
  { id: "junior",  label: "初中",     order: 2, color: "#2E96C4" },
  { id: "senior",  label: "高中",     order: 3, color: "#7B5BC4" },
  { id: "theme",   label: "趣味主题", order: 9, color: "#FFC53D" }
];
const CN_NUM = ["零","一","二","三","四","五","六","七","八","九","十","十一","十二"];
/* 册文件名：{edition}-{stage}-g{grade}[-s{term}].json
   -s{term} 可省略 = 全册（如 pep-junior-g9.json 九年级全册），此时 term=0 */
const BOOK_RE = /^([a-z]+)-([a-z]+)-g(\d+)(?:-s(\d+))?\.json$/;
/* 词典里的词性 / 标记前缀：na. = 无固定词性，abbr. = 缩写 */
const POS_RE = /^((?:n|v|vt|vi|adj|adv|prep|pron|num|art|conj|int|aux|abbr|na|pref|suff)\.)\s*/i;

const readJson = p => JSON.parse(readFileSync(p, "utf8"));
const stageOrder = id => (STAGE_DEFS.find(s => s.id === id) || { order: 50 }).order;

function gradeName(stage, grade) {
  if (stage === "senior" && grade >= 10) return "高" + (CN_NUM[grade - 9] || grade);
  return CN_NUM[grade] || String(grade);
}
function shortLabel(stage, grade, term) {
  return gradeName(stage, grade) + (term === 1 ? "上" : term === 2 ? "下" : term === 0 ? "年级" : "");
}
/* 短语 / 习惯用语判定：含空格或句读标点，如 "Good morning!"、"What about ...?"。
   词卡主显示区需要据此缩小字号，未来也可配置「只背单词不背短语」。 */
const isPhrase = en => /[\s!?,.;:'"]|\.\.\./.test(String(en).trim());
function slug(s) {
  return s.toLowerCase().replace(/\.\.\./g, "_").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "w";
}

/** 词典式 zh → 选项用的短义项 meaning + 词性 pos + 完整释义 gloss（原文不丢）
 *  原始释义是「n. 尺；统治者；[测] 划线板」这种多义项长串，还混有词典标注、
 *  变体说明与中英混排。这里逐义项挑出第一段干净的中文，作为四选一选项文本。 */
function cleanZh(raw) {
  const gloss = String(raw || "").replace(/\s+/g, " ").trim();
  const pm = gloss.match(POS_RE);
  const pos = pm && pm[1].toLowerCase() !== "na." ? pm[1] : "";
  const segs = gloss.split(/[；;]/).map(s => s.trim()).filter(Boolean);
  let meaning = "";
  for (const seg of segs) {
    let t = seg
      .replace(POS_RE, "")
      .replace(/《[^》]*》/g, "")            // 《英汉医学词典》等来源标注
      .replace(/\[[^\]]*\]/g, "")           // [计] [测]
      .replace(/〔[^〕]*〕/g, "")            // 〔尤指划船〕
      .replace(/〈[^〉]*〉/g, "")            // 〈美〉〈英〉〈口〉〈非正式〉等地域/语体标注
      .replace(/【[^】]*】/g, "")            // 【食】【医】【旅】等学科标注
      .replace(/〖[^〗]*〗/g, "")
      .replace(/［[^］]*］/g, "")
      .replace(/<[^>]*>/g, "")
      .replace(/“[^”]*”/g, "")              // “wait/just a minute” 之类的引文
      .replace(/[（(][^）)]*[）)]/g, "")     // (=pen-friend) /（法语）/（俚）
      .trim();
    if (!t) continue;
    const cn = t.match(/[\u4e00-\u9fa5][\u4e00-\u9fa5·、…\s]*/);
    if (!cn) continue;                     // 纯英文/符号，换下一个义项
    t = cn[0].split(/[，,、]/)[0].replace(/^[·•\s]+|[；;，,。.…·\s]+$/g, "").trim();
    if (t && !/^(的变体|变体|同上|见上)$/.test(t)) { meaning = t; break; }
  }
  if (!meaning) meaning = (segs[0] || gloss).replace(POS_RE, "").slice(0, 14) || gloss.slice(0, 14);
  /* 通用保险：极少数词典条目只写「“even if”的变体」这类说明，清洗后会残留英文/引号。
     再剥一次引文与拉丁字符取中文；实在取不到就返回空，由调用方跳过该词条，
     绝不把乱码当成四选一选项交给孩子。 */
  if (/[A-Za-z“”‘’]/.test(meaning)) {
    const stripped = gloss
      .replace(/[“”‘'][^“”‘']*[“”‘']/g, "")
      .replace(/[A-Za-z]+/g, " ")
      .replace(/的变体|同上|见上/g, "");
    const c2 = stripped.match(/[\u4e00-\u9fa5][\u4e00-\u9fa5·、…\s]*/);
    meaning = c2 ? c2[0].replace(/[…·\s]+$/g, "").trim() : "";
  }
  if ([...meaning].length > 14) meaning = [...meaning].slice(0, 14).join("") + "…";
  return { pos, meaning, gloss };
}

/* ---------- 1. 收集教材册 ---------- */
if (!existsSync(dataDir)) {
  console.error("✗ 找不到 words-data/ 目录");
  process.exit(1);
}
const bookFiles = readdirSync(dataDir)
  .filter(f => f.endsWith(".json") && !f.startsWith("_"))
  .sort();
if (!bookFiles.length) {
  console.error("✗ words-data/ 里没有教材册文件（应形如 pep-primary-g3-s1.json）");
  process.exit(1);
}

const books = [];
for (const file of bookFiles) {
  const m = file.match(BOOK_RE);
  if (!m) {
    console.error(`✗ 无法识别文件名 ${file}，应形如 {edition}-{stage}-g{grade}-s{term}.json`);
    process.exit(1);
  }
  const d = readJson(join(dataDir, file));
  const [, ed, st, gr, tm] = m;
  const stage = d.stage || st;
  const grade = Number(d.grade ?? gr);
  const term = Number(d.term ?? tm ?? 0);          // 省略 -s{term} 的全册记为 0
  const units = Array.isArray(d.units) ? d.units : [];
  if (!units.length) {
    console.error(`✗ ${file} 缺少 units 数组`);
    process.exit(1);
  }
  books.push({
    file,                                  // 只用于内部读文件，不写进产物
    id: d.id || file.replace(/\.json$/, ""),
    title: d.title || file.replace(/\.json$/, ""),
    shortLabel: shortLabel(stage, grade, term),
    stage, grade, term,
    edition: d.edition || ed.toUpperCase(),
    source: d.source || "",
    units: units.length,
    wordCount: units.reduce((n, u) => n + (Array.isArray(u.words) ? u.words.length : 0), 0)
  });
}
books.sort((a, b) => stageOrder(a.stage) - stageOrder(b.stage) || a.grade - b.grade || a.term - b.term || a.id.localeCompare(b.id));

/* ---------- 2. 可选的人工修正表 ---------- */
const overridePath = join(dataDir, "_overrides.json");
const overrides = existsSync(overridePath) ? readJson(overridePath) : {};
const overrideOf = word => {
  const key = Object.keys(overrides).find(k => k.toLowerCase() === String(word).toLowerCase());
  return key ? (overrides[key] || {}) : {};
};

/* ---------- 3. 扁平化词条 ---------- */
const rows = [];   // 按「册 → 单元 → 词」顺序，保证去重时保留最低年级那条
for (const book of books) {
  const d = readJson(join(dataDir, book.file));
  const units = Array.isArray(d.units) ? d.units : [];
  units.forEach((u, ui) => {
    const unitId = String(u.id || "u" + (ui + 1));
    const unitTitle = String(u.title || unitId);
    (Array.isArray(u.words) ? u.words : []).forEach(raw => {
      const en = String(raw.en || "").trim();
      const zh = String(raw.zh || "").trim();
      if (!en || !zh) return;
      const { pos, meaning: autoMeaning, gloss } = cleanZh(zh);
      /* 人工修正表优先级最高，且要早于「无法清洗就跳过」的判断，
         否则词典只写变体说明的词条（如 made of）会被丢掉、修正表无处可改。 */
      const early = overrideOf(en);
      const meaning = (typeof early.meaning === "string" && early.meaning.trim())
        ? early.meaning.trim() : autoMeaning;
      // 词典只有变体说明或原数据是「无」占位且不人工修正，都不进四选一
      if (!meaning || /^(无|暂无|未收录|-|—)$/.test(meaning)) return;
      const level = book.stage === "senior" ? 3
        : book.stage === "junior" ? 2
        : book.grade >= 5 ? 2 : 1;
      rows.push({
        id: book.id + ":" + slug(en),
        word: en,
        isPhrase: isPhrase(en),
        phonetic: String(raw.phonetic || "").trim(),
        pos, meaning, gloss,
        example: "", exampleCn: "",
        topic: book.id,
        level,
        // 难度（易/中/难）：level 是「册内难度 1~3」，语义正好对齐，直接映射。
        // 作者也可以在 overrides 里手填 difficulty 覆盖。
        difficulty: diffOf(level, raw.difficulty),
        book: book.id,
        stage: book.stage, grade: book.grade, term: book.term,
        edition: book.edition, unit: unitId, unitTitle,
        source: book.source,
        alsoIn: []
      });
    });
  });
}

/* ---------- 4. 趣味主题词 ---------- */
const themePath = join(dataDir, "_themes.json");
let themeTopics = [];
if (existsSync(themePath)) {
  const t = readJson(themePath);
  themeTopics = (Array.isArray(t.topics) ? t.topics : []).map(x => ({
    id: String(x.id), label: String(x.label || x.id), color: String(x.color || "#2E96C4"),
    stage: "theme", kind: "theme", order: 0
  }));
  (Array.isArray(t.words) ? t.words : []).forEach(w => {
    const word = String(w.word || "").trim();
    const meaning = String(w.meaning || "").trim();
    if (!word || !meaning || /^(无|暂无|未收录|-|—)$/.test(meaning)) return;
    const level = Number(w.level) || 1;
    rows.push({
      id: String(w.id || slug(word)),
      word, meaning,
      isPhrase: isPhrase(word),
      phonetic: String(w.phonetic || "").trim(),
      pos: String(w.pos || "").trim(),
      gloss: String(w.gloss || "").trim() || meaning,
      example: String(w.example || "").trim(),
      exampleCn: String(w.exampleCn || "").trim(),
      topic: String(w.topic || "").trim(),
      level,
      difficulty: diffOf(level, w.difficulty),
      book: "", stage: "theme", grade: 0, term: 0,
      edition: "", unit: "", unitTitle: "", source: "",
      alsoIn: []
    });
  });
}

/* ---------- 5. 跨册复现：保留最低年级那条，其余记入 alsoIn ----------
   教材册与趣味主题是两个不同维度的分组（页面按学级互斥筛选），各自内部去重，
   避免 48 个主题词被教材词吃掉导致主题分组为空。 */
const byWord = new Map();
for (const r of rows) {
  const k = (r.stage === "theme" ? "T:" : "B:") + r.word.toLowerCase();
  const hit = byWord.get(k);
  if (!hit) { byWord.set(k, r); continue; }
  if (hit.book && r.book && hit.book !== r.book && !hit.alsoIn.includes(r.book)) hit.alsoIn.push(r.book);
}
let words = [...byWord.values()];

/* ---------- 6. 人工修正覆盖（最后一步，优先级最高） ---------- */
words = words.map(w => {
  const o = overrideOf(w.word);
  if (!Object.keys(o).length) return w;
  const patched = { ...w };
  for (const k of Object.keys(o)) {
    if (["word", "meaning", "phonetic", "pos", "gloss", "example", "exampleCn", "topic", "level", "difficulty"].includes(k)) {
      patched[k] = typeof o[k] === "string" ? o[k].trim() : o[k];
    }
  }
  if (!patched.meaning) patched.meaning = w.meaning;
  return patched;
});
if (words.length < 4) {
  console.error("✗ 有效单词不足 4 个，无法组成四选一");
  process.exit(1);
}

/* ---------- 7. 组装网站所需格式 ---------- */
books.forEach(b => { delete b.file; });
const knownStages = new Set(STAGE_DEFS.map(s => s.id));
for (const b of books) {
  if (!knownStages.has(b.stage)) {
    STAGE_DEFS.push({ id: b.stage, label: b.stage, order: 8, color: "#279A64" });
    knownStages.add(b.stage);
  }
}
const stages = STAGE_DEFS.slice().sort((a, b) => a.order - b.order);

const topics = [
  ...books.map(b => ({
    id: b.id, label: b.shortLabel, fullLabel: b.title, color: (STAGE_DEFS.find(s => s.id === b.stage) || {}).color || "#2E96C4",
    stage: b.stage, grade: b.grade, term: b.term, edition: b.edition,
    kind: "book", order: b.grade * 10 + b.term, wordCount: b.wordCount
  })),
  ...themeTopics.map((t, i) => ({ ...t, fullLabel: t.label, order: 100 + i }))
];

const meta = {
  name: "星仔英语词卡",
  version: 2,
  generatedBy: "build-words.mjs",
  note: "编译产物，请勿直接编辑。请改 words-data/ 下的教材册文件，再运行 node build-words.mjs。线上会 fetch 本文件；本地双击使用 words.bundle.js。",
  sources: bookFiles,
  fields: {
    word: "英文单词 / 短语（必填）",
    isPhrase: "true = 短语或习惯用语（含空格/标点），词卡会缩小字号；预留给「只背单词」配置",
    meaning: "四选一选项用的简短中文释义（由词典释义首义项清洗而来）",
    gloss: "完整词典释义，答题后揭示",
    phonetic: "音标，可留空", pos: "词性，如 n. / v.",
    example: "英文例句，可留空", exampleCn: "例句中文，可留空",
    topic: "分组 id：教材册 = book.id，趣味主题 = 主题 id（干扰项优先同组）",
    level: "难度 1~3（按学级/年级推导），预留给分级功能",
    book: "所属教材册 id，主题词为空",
    stage: "学级 primary / junior / senior / theme",
    grade: "年级（小学 3~6、初中 7~9、高中 10~12）", term: "册 1=上 2=下 0=全册（文件名可省略 -s）",
    edition: "教材版本，如 PEP", unit: "单元 id", unitTitle: "单元标题",
    source: "原始数据来源", alsoIn: "同一单词还出现在哪些册"
  }
};
const data = { meta, stages, books, topics, words };

/* ---------- 8. 输出 ---------- */
const compact = JSON.stringify(data);
const pretty = obj => JSON.stringify(obj, null, 2).split("\n").map((l, i) => i ? "  " + l : l).join("\n");
const lines = [
  "{",
  '  "meta": ' + pretty(meta) + ",",
  '  "stages": ' + pretty(stages) + ",",
  '  "books": ' + pretty(books) + ",",
  '  "topics": ' + pretty(topics) + ",",
  '  "words": ['
];
words.forEach((w, i) => lines.push("    " + JSON.stringify(w) + (i < words.length - 1 ? "," : "")));
lines.push("  ]", "}", "");
writeFileSync(outJson, lines.join("\n"), "utf8");

const banner =
  "/* 本文件由 build-words.mjs 自动生成，请勿直接编辑。\n" +
  "   改 words-data/ 下的教材册文件后运行：node build-words.mjs */\n";
writeFileSync(outBundle, banner + "window.WORD_BUNDLE = " + compact + ";\n", "utf8");

const noPhonetic = words.filter(w => !w.phonetic).length;
const longGloss = words.filter(w => w.gloss && w.gloss !== w.meaning).length;
console.log(`✓ 编译 ${bookFiles.length} 册 / ${rows.length} 条原始记录 → ${words.length} 个单词（跨册复现合并 ${rows.length - words.length} 条）`);
console.log(`  学级：${stages.map(s => s.label).join(" / ")}；分组 ${topics.length} 个；缺音标 ${noPhonetic}；保留完整释义 ${longGloss}`);
console.log(`  → words.json ${(Buffer.byteLength(lines.join("\n")) / 1024).toFixed(1)} KB`);
console.log(`  → words.bundle.js ${(Buffer.byteLength(compact) / 1024).toFixed(1)} KB`);
