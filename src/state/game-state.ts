/**
 * 一局游戏的全部状态。
 *
 * 对应原版 index.html 里的 `const S = {...}`，字段名保持一致，
 * 这样从原代码对迁移时不用在脑子里做二次翻译。
 */
import type { KbData, QuizData, RunQuestion, WordData } from "../lib/types.js";
import type { Mood } from "../components/Mascot.js";
import { INITIAL_HINTS, INITIAL_LIVES, INITIAL_SKIPS } from "../lib/scoring.js";

/** atlas 是独立浏览视图，不进答题 Mode，互不干扰 */
export type View = "home" | "play" | "result" | "atlas";
/** 句子跟读不进答题流程，只是首页的一个英语练习专题 */
export type Mode = "quiz" | "words" | "sentences";
export type NodeState = "ok" | "no";

/** 词卡题型：只改这一处即可切换问法（与原版 WORD_QMODE 对应）。 */
export const WORD_QMODE = "en2cn" as const;

export const TOTAL = 10;

export interface GameState {
  view: View;
  mode: Mode;
  subject: string;
  stage: string;
  category: string;

  deck: RunQuestion[];
  index: number;
  score: number;
  combo: number;
  maxCombo: number;
  lives: number;
  correct: number;
  answered: number;
  fastCount: number;
  hints: number;
  skips: number;

  locked: boolean;
  eliminated: number[];
  /** 本题开始时间（performance.now），用于 8 秒闪电判定 */
  qStart: number;
  /** 本题作答耗时（毫秒），CHOOSE 时定格，供答题明细落库使用 */
  lastDurationMs: number;
  /** 本局 id，开局时生成，同一局所有明细共用（弹窗按局聚合用） */
  roundId: string;
  gameStart: number;

  nodeStates: NodeState[];
  lastChosen: number;
  /** 本题得分，用于飘字动画 */
  lastGain: number;
  lastFast: boolean;

  muted: boolean;
  mood: Mood;

  wordsReady: boolean;
  wordData: WordData | null;
  quizReady: boolean;
  quizData: QuizData | null;
  kbReady: boolean;
  kbData: KbData | null;
}

export function initialState(): GameState {
  return {
    view: "home",
    mode: "quiz",
    subject: "all",
    stage: "primary",
    category: "all",

    deck: [],
    index: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    lives: INITIAL_LIVES,
    correct: 0,
    answered: 0,
    fastCount: 0,
    hints: INITIAL_HINTS,
    skips: INITIAL_SKIPS,

    locked: false,
    eliminated: [],
    qStart: 0,
    lastDurationMs: 0,
    roundId: "",
    gameStart: 0,

    nodeStates: [],
    lastChosen: -1,
    lastGain: 0,
    lastFast: false,

    muted: false,
    mood: "idle",

    wordsReady: false,
    wordData: null,
    quizReady: false,
    quizData: null,
    kbReady: false,
    kbData: null,
  };
}
