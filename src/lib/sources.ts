/**
 * 抽题池构造：把三种来源统一转成「源题」（o[0] 为正确项）。
 *
 * - BANK 内建学科题：本来就满足不变式，直接切片即可
 * - quizSources()  语文分类题库 → 源题
 * - wordSources()  英语词卡 → 源题（干扰项要保证四项互不重复）
 */

import type {
  BankQuestion,
  QuizData,
  RunQuestion,
  SourceQuestion,
  Word,
  WordData,
  WordQMode,
} from "./types.js";
import { makeQuestion } from "./make-question.js";
import { BANK_TOPICS } from "./bank-topics.js";
import { esc, pick, rand, shuffle, toDifficulty, type Rng } from "./utils.js";

/** 单局进度：总题数由调用方决定，数据层只负责「够不够抽」。 */
export const TOTAL_QUESTIONS = 10;

/**
 * 单局只抽这么多词生成源题。
 *
 * 词库涨到数千词后，若逐词对全库 filter+shuffle 会退化成 O(n²) 并拖慢开局。
 * 60 个足够 10 题 + 换题 + 预留。
 */
const WORD_POOL_CAP = 60;

/** 把题库过滤成符合当前专题的题目列表。 */
export function filterQuizPool(data: QuizData, category: string): QuizData["questions"] {
  if (category === "all") return data.questions.slice();
  const filtered = data.questions.filter((q) => q.category === category);
  return filtered.length ? filtered : data.questions.slice();
}

/**
 * 题库按学科切分：英语分类属于英语，其余是语文。
 *
 * 分类 id 的约定是 `en-` 前缀，但最早那个分类就叫 `english`（没有连字符），
 * 只判断 `en-` 会把它漏成语文，导致「语文」科目下出现「英语语法」专题。
 * 这里显式认下 `english` 与 `en` / `en-xxx` 两种写法。
 * 不用 `startsWith("en")`：那样会把 `end`、`energy` 之类误判成英语。
 */
export function isEnglishCategory(id: string): boolean {
  return id === "english" || id === "en" || id.startsWith("en-");
}

/**
 * 取某个学科下的题库子集。
 *
 * 「全部混合」模式下语文题与英语题要分开抽，否则 quizSources(all) 会把两边混在一起。
 * 返回新对象，不改动原数据。
 */
export function sliceQuizBySubject(
  data: QuizData | null | undefined,
  subject: "语文" | "英语",
): QuizData | null {
  if (!data) return null;
  const wantEnglish = subject === "英语";
  const categories = (data.categories ?? []).filter((c) => isEnglishCategory(c.id) === wantEnglish);
  const ids = new Set(categories.map((c) => c.id));
  return {
    version: data.version,
    categories,
    questions: data.questions.filter((q) => ids.has(q.category)),
  };
}

/** 语文分类题库 → 源题。
 *
 * 关键：`kb` 必须随源题一起进入抽题池，否则 makeDeck() 出来的题会丢掉
 * 知识点关联，答题后看不到「延伸阅读」标签。这个疏漏曾是线上 bug。
 *
 * 学科名前缀按分类 id 决定：`en-` 开头是英语语法题，其余算语文。
 */
export function quizSources(
  data: QuizData | null | undefined,
  category = "all",
): SourceQuestion[] {
  if (!data) return [];
  const labelOf = (id: string): string =>
    data.categories.find((c) => c.id === id)?.label ?? "语文";
  const subjectOf = (id: string): "英语" | "语文" => (id.startsWith("en-") ? "英语" : "语文");

  return filterQuizPool(data, category).map((q) => {
    const label = labelOf(q.category);
    return {
      key: "quiz:" + q.id,
      s: subjectOf(q.category) + "·" + label,
      q: q.q,
      o: q.o.slice(),
      a: q.a,
      kb: Array.isArray(q.kb) ? q.kb.slice() : [],
      // tip 是可信 HTML 片段：src 与 tip 文本都必须先转义
      tip: "<b>" + esc(q.src || label) + "</b><br>" + esc(q.tip),
      // 难度由数据源作者手填，归一化时已兜底成 easy
      difficulty: q.difficulty,
    };
  });
}

/** 按学级筛选单词。 */
export function stageWords(data: WordData, stage: string): Word[] {
  return stage === "all" ? data.words.slice() : data.words.filter((w) => w.stage === stage);
}

export interface WordSourceOptions {
  /** primary / junior / senior / all …… */
  stage?: string;
  /** 分组 id 或 "all" */
  topic?: string;
  /** en2cn / cn2en / mix */
  qmode?: WordQMode | "mix";
  total?: number;
  rng?: Rng;
}

/**
 * 英语词卡 → 源题。
 *
 * 干扰项优先级：同池 → 同学级 → 全库，按文本去重。
 * 凑不齐 4 个不重复选项就跳过该词，绝不出残题。
 */
export function wordSources(
  data: WordData | null | undefined,
  options: WordSourceOptions = {},
): SourceQuestion[] {
  if (!data) return [];
  const { stage = "all", topic = "all", qmode = "en2cn", total = TOTAL_QUESTIONS, rng = Math.random } = options;

  const all = data.words;
  const scoped = stageWords(data, stage);

  let pool = topic === "all" ? scoped.slice() : scoped.filter((w) => w.topic === topic);
  if (pool.length < 4) pool = scoped.slice();

  // 分组词数不足一局时，先用同学级、再用全库补足，避免同一局出现重复单词
  const taken = new Set(pool.map((w) => w.id));
  for (const source of [scoped, all]) {
    if (pool.length >= total) break;
    for (const w of shuffle(source, rng)) {
      if (pool.length >= total) break;
      if (taken.has(w.id)) continue;
      taken.add(w.id);
      pool.push(w);
    }
  }

  // ① 抽题池随机抽样，避免逐词对全库 filter/shuffle 的 O(n²)
  pool = shuffle(pool, rng).slice(0, WORD_POOL_CAP);

  // ② 三级干扰项候选只洗一次供所有题共用；每题从随机起点轮询，避免复制大数组
  const ids = new Set(pool.map((x) => x.id));
  const nearby = shuffle(scoped.filter((x) => !ids.has(x.id)), rng);
  nearby.forEach((x) => ids.add(x.id));
  const far = shuffle(all.filter((x) => !ids.has(x.id)), rng);
  const candidates = [...shuffle(pool, rng), ...nearby, ...far];

  const labelOf = (id: string): string => data.topics.find((t) => t.id === id)?.label ?? "英语词卡";
  const bookOf = (w: Word) => data.books.find((b) => b.id === w.book);

  const out: SourceQuestion[] = [];
  for (const w of pool) {
    const mode: WordQMode = qmode === "mix" ? (rand(2, rng) === 0 ? "en2cn" : "cn2en") : qmode;
    const field: "meaning" | "word" = mode === "en2cn" ? "meaning" : "word";
    const correct = w[field];

    const seen = new Set<string>([correct.toLowerCase()]);
    const wrong: string[] = [];
    const start = candidates.length ? rand(candidates.length, rng) : 0;
    for (let j = 0; j < candidates.length && wrong.length < 3; j++) {
      const cand = candidates[(start + j) % candidates.length] as Word;
      const text = cand[field];
      const k = text.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      wrong.push(text);
    }
    if (wrong.length < 3) continue;

    const book = bookOf(w);
    const src = book ? book.title + (w.unitTitle ? " · " + w.unitTitle : "") : "趣味主题 · " + labelOf(w.topic);
    const tip =
      "<b>" + esc(w.word) + "</b> " + esc(w.phonetic) + " " + esc(w.pos) + " " + esc(w.meaning) +
      (w.example ? "<br>例句：" + esc(w.example) + (w.exampleCn ? "（" + esc(w.exampleCn) + "）" : "") : "") +
      '<br><span class="tip-src">出处：' + esc(src) + "</span>";

    out.push({
      key: "word:" + w.id,
      q: mode === "en2cn" ? "这个单词是什么意思？" : "下面哪个单词是它？",
      s: "词卡·" + labelOf(w.topic),
      o: [correct, ...wrong],
      a: 0,
      tip,
      type: "word",
      word: w,
      qmode: mode,
    });
  }
  return out;
}

/** 把内建学科题转成源题（它们本来就满足不变式，只补 key）。
 *
 * 注意：`kb` 必须一并带过去。内建题库（如地理常识）也挂知识点，
 * 丢了 kb 会导致答题后看不到「延伸阅读」卡片。
 * 有 `src` 时按题库题的格式把出处放在解析前面，保持两种来源的提示框观感一致。
 *
 * 带 `topic` 的题会在科目名后面补上专题名（「地理常识 · 中国地理」），
 * 否则孩子在长局里分不清自己正在刷哪个专题。
 */
export function bankSources(bank: readonly BankQuestion[]): SourceQuestion[] {
  const topicLabel = new Map<string, string>();
  for (const topics of Object.values(BANK_TOPICS)) {
    for (const t of topics) topicLabel.set(t.id, t.label);
  }
  return bank.map((q) => {
    const t = q.topic ? topicLabel.get(q.topic) : "";
    return {
      key: q.q,
      s: t ? `${q.s} · ${t}` : q.s,
      q: q.q,
      o: q.o.slice(),
      a: q.a,
      tip: q.src ? "<b>" + esc(q.src) + "</b><br>" + esc(q.tip) : q.tip,
      kb: Array.isArray(q.kb) ? q.kb.slice() : [],
      // 内建学科题的 level 直接写在 bank.ts 里，没写就是 easy
      difficulty: toDifficulty(q.level),
    };
  });
}

export interface MakeDeckOptions {
  total?: number;
  rng?: Rng;
}

/**
 * 组一副牌：抽 total 道题，相邻两题答案不落在同一个字母。
 *
 * @param buildPool 每次需要补题时调用，返回新的源题池
 */
export function makeDeck(
  buildPool: () => SourceQuestion[],
  options: MakeDeckOptions = {},
): RunQuestion[] {
  const { total = TOTAL_QUESTIONS, rng = Math.random } = options;

  let pool = shuffle(buildPool(), rng);
  if (!pool.length) return [];

  const deck: RunQuestion[] = [];
  let prevSlot = -1;
  while (deck.length < total) {
    if (!pool.length) pool = shuffle(buildPool(), rng);
    const src = pool.shift() as SourceQuestion;
    const item = makeQuestion(src, prevSlot, rng);
    prevSlot = item.answer;
    deck.push(item);
  }
  return deck;
}

/** 换题用：从当前池里挑一道没用过的源题。 */
export function pickReplacement(
  pool: readonly SourceQuestion[],
  usedKeys: ReadonlySet<string>,
  currentKey: string,
  rng: Rng = Math.random,
): SourceQuestion | null {
  const fresh = pool.filter((q) => !usedKeys.has(q.key || q.q));
  if (fresh.length) return pick(fresh, rng) ?? null;
  const others = pool.filter((q) => (q.key || q.q) !== currentKey);
  if (others.length) return pick(others, rng) ?? null;
  return null;
}
