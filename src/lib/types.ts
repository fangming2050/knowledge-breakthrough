/**
 * 数据层公共类型定义。
 *
 * 约定：这里的所有类型都描述「已经过 normalize 校验、可以安全渲染」的数据。
 * 原始 JSON（可能是脏数据）统一用 `unknown` 接收，由各 normalize 函数负责收窄。
 */

/* ============================ 难度等级 ============================ */

/**
 * 题目难度：易 / 中 / 难。
 *
 * 由**数据源作者手填**（`quiz-data/*.json` 的 `level`、`bank.ts` 的 `level`、
 * 词库的 `level`），归一化时统一收窄成这个联合类型。
 * 缺省或写错一律按 `easy` 处理 —— 宁可少标难，不要把没标注的题吓到孩子。
 */
export type Difficulty = "easy" | "mid" | "hard";

export const DIFFICULTIES: readonly Difficulty[] = ["easy", "mid", "hard"];

export function isDifficulty(v: unknown): v is Difficulty {
  return v === "easy" || v === "mid" || v === "hard";
}

/* ============================ 英语词库 ============================ */

/** 词库的一条单词记录（normalize 之后的稳定形态）。 */
export interface Word {
  id: string;
  word: string;
  meaning: string;
  phonetic: string;
  pos: string;
  /** 完整词典释义，答题后揭示 */
  gloss: string;
  example: string;
  exampleCn: string;
  topic: string;
  level: number;
  /** 手填难度；缺省时归一化成 "easy" */
  difficulty: Difficulty;
  /** 短语/习惯用语，词卡渲染时需缩小字号 */
  isPhrase: boolean;
  /** 教材册 id */
  book: string;
  /** primary / junior / senior / theme / all */
  stage: string;
  grade: number;
  term: number;
  edition: string;
  unit: string;
  unitTitle: string;
  source: string;
  /** 同一单词还出现在哪些册里，用于「另见于 N 册」提示 */
  alsoIn: string[];
}

/** 词库分组（教材册 / 趣味主题）。 */
export interface Topic {
  id: string;
  label: string;
  color: string;
  fullLabel: string;
  stage: string;
  kind: string;
  grade: number;
  term: number;
  order: number;
  wordCount: number;
}

/** 学级（小学 / 初中 / 高中……）。 */
export interface Stage {
  id: string;
  label: string;
  color: string;
  order: number;
}

/** 教材分册。 */
export interface Book {
  id: string;
  title: string;
  shortLabel: string;
  stage: string;
  grade: number;
  term: number;
  edition: string;
}

export interface WordData {
  topics: Topic[];
  words: Word[];
  stages: Stage[];
  books: Book[];
}

/* ============================ 英语句子跟读 ============================ */

/** 一条跟读句子（实验阶段先内置两条，后续可迁到 JSON / 表格）。 */
export interface Sentence {
  id: string;
  /** 要朗读的英文，保留句末标点以便语音引擎处理语调 */
  en: string;
  /** 中文意思，默认折叠，点「看中文」才出现 */
  cn: string;
  /** 用法提示，显示在句子卡片底部 */
  note: string;
  /** 年级（3、4…），从 note 的教材标记推导；通用句为 null */
  grade: number | null;
  /** 册别（上 / 下），通用句为 null */
  term: "上" | "下" | null;
}

/* ============================ 语文题库 ============================ */

export interface QuizCategory {
  id: string;
  label: string;
  color: string;
  desc: string;
  order: number;
}

/** 题库中的一道题。`o[0]` 不保证是正确项，`a` 才是下标。 */
export interface QuizQuestion {
  id: string;
  category: string;
  q: string;
  o: string[];
  a: number;
  tip: string;
  src: string;
  kb: string[];
  /** 手填难度；缺省时归一化成 "easy" */
  difficulty: Difficulty;
}

export interface QuizData {
  version: number;
  categories: QuizCategory[];
  questions: QuizQuestion[];
}

/* ============================ 知识库 ============================ */

export interface KbUsedBy {
  questions: string[];
  words: string[];
}

/** 知识点外挂的一条外部链接（frontmatter 的 `links`）。 */
export interface KbLink {
  /** 展示文字；frontmatter 没写时由构建脚本用域名兜底 */
  label: string;
  /** 只允许 http(s) */
  url: string;
}

export interface KbNode {
  id: string;
  title: string;
  subject: string;
  type: string;
  tags: string[];
  aliases: string[];
  /** 外部知识链接，展示在知识点卡片最后面；可为空数组 */
  links: KbLink[];
  body: string;
  outlinks: string[];
  backlinks: string[];
  /** 手工指定的链接显示文字：{ 目标id: 显示文字 } */
  linkLabels: Record<string, string>;
  usedBy: KbUsedBy;
  /** 来源：人工精写卡（缺省）或 K12 教材知识点 */
  source?: "manual" | "k12";
  /** K12 教材知识点：学段与年级，用于卡册的年级专题 */
  gradeBand?: string;
  grade?: string;
  /** 数据集抽取置信度（0–1），低置信度卡片会给出提示 */
  confidence?: number;
}

export interface KbData {
  version: number;
  nodes: KbNode[];
  /** 节点 id → 在 nodes 中的下标，便于 O(1) 查表 */
  indexById: Record<string, number>;
}

/* ============================ 题目与答题 ============================ */

/** 学科内建题（数学 / 科学 / 历史国学 / 地理常识）。 */
export interface BankQuestion {
  s: string;
  q: string;
  o: string[];
  a: number;
  tip: string;
  /** 出处标注（可选），如「地貌学 · 五种基本地形」 */
  src?: string;
  /**
   * 专题归属（可选）。同一科目内可按专题再细分，如地理常识下分
   * overview（地理总览）/ china（中国地理）/ world（世界地理）。
   * 为空时该题在「全部专题」里出现，不属于任何具体专题。
   */
  topic?: string;
  /** 关联的 knowledge-bank 知识点 id（可选）；由 build-kb.mjs 校验是否存在 */
  kb?: string[];
  /** 手填难度；缺省时归一化成 "easy" */
  level?: Difficulty;
}

/** 词卡的两种问法：看英文选中文 / 看中文选英文。 */
export type WordQMode = "en2cn" | "cn2en";

/**
 * 「源题」是抽题池里的统一形态：
 * - `o[0]` **恒为正确项**，`a` 恒为 0；
 * - 交给 makeQuestion() 洗牌后才得到运行态题目。
 *
 * 这个不变式让上游（BANK、quizSources、wordSources）都能用同一种方式构造，
 * 也避免「选项顺序」与「判定下标」两套真相。
 */
export interface SourceQuestion {
  /** 本局去重标识：学科题用题干，题库题用 quiz:id，词卡用 word:id */
  key: string;
  s: string;
  q: string;
  o: string[];
  a: number;
  /** 可信 HTML 片段（调用方负责转义外部文本） */
  tip: string;
  kb?: string[];
  type?: "text" | "word";
  word?: Word | null;
  qmode?: WordQMode | "";
  /** 难度；缺省时由 makeQuestion 补成 "easy" */
  difficulty?: Difficulty;
}

/**
 * 运行态题目：孩子实际看到并作答的题。
 * `options` 已随机排列，`answer` 是正确项在 options 中的下标——唯一判定依据。
 */
export interface RunQuestion {
  q: string;
  s: string;
  tip: string;
  key: string;
  type: "text" | "word";
  word: Word | null;
  qmode: WordQMode | "";
  kb: string[];
  options: string[];
  answer: number;
  /** 难度（已补齐默认值，运行时一定存在） */
  difficulty: Difficulty;
}
