/**
 * 一局游戏的 reducer。
 *
 * 把原版 index.html 里散落在 choose() / next() / useHint() / useSkip() / finish()
 * 中的状态变更收敛成纯函数，好处：
 *   - 每个 transition 都能单独单测，不依赖 DOM
 *   - 「什么时候该锁题」「连击归零」这类规则只有一处实现
 *
 * 副作用（音效、粒子、飘分）不在这里，由调用方根据返回值决定，保持 reducer 纯净。
 */
import {
  INITIAL_HINTS,
  INITIAL_LIVES,
  INITIAL_SKIPS,
  isFast,
  scoreForAnswer,
} from "../lib/index.js";
import type {
  KbData,
  QuizData,
  RunQuestion,
  WordData,
} from "../lib/types.js";
import type { GameState, Mode, NodeState } from "./game-state.js";
import { TOTAL } from "./game-state.js";

export type Action =
  | { type: "DATA_WORDS"; data: WordData | null }
  | { type: "DATA_QUIZ"; data: QuizData | null }
  | { type: "DATA_KB"; data: KbData | null }
  | { type: "SET_MODE"; mode: Mode }
  | { type: "SET_SUBJECT"; subject: string }
  | { type: "SET_STAGE"; stage: string }
  | { type: "SET_CATEGORY"; category: string }
  | { type: "SET_MUTED"; muted: boolean }
  | { type: "SET_MOOD"; mood: GameState["mood"] }
  | { type: "START"; deck: RunQuestion[]; now: number; roundId: string }
  | { type: "CHOOSE"; choice: number; now: number }
  | { type: "NEXT"; now: number }
  | { type: "REPLACE_CURRENT"; question: RunQuestion; now: number }
  | { type: "USE_HINT"; slot: number }
  | { type: "CONSUME_SKIP" }
  | { type: "GO_HOME" }
  | { type: "OPEN_ATLAS" }
  | { type: "FINISH" };

/** 猫头鹰（星仔）的表情：随对错变化 */
const MOOD_OK: GameState["mood"] = "happy";
const MOOD_NO: GameState["mood"] = "sad";

export function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "DATA_WORDS":
      return { ...state, wordData: action.data, wordsReady: !!action.data };

    case "DATA_QUIZ": {
      const categories = action.data?.categories.filter((c) => c.id !== "all") ?? [];
      const stillValid =
        state.category === "all" || categories.some((c) => c.id === state.category);
      return {
        ...state,
        quizData: action.data,
        quizReady: !!action.data,
        category: stillValid ? state.category : "all",
      };
    }

    case "DATA_KB":
      return { ...state, kbData: action.data, kbReady: !!action.data };

    case "SET_MODE":
      if (action.mode === state.mode) return state;
      if (action.mode === "words" && !state.wordsReady) return state;
      return { ...state, mode: action.mode, subject: "all" };

    case "SET_SUBJECT":
      // 换科目必须把专题重置回「全部」。
      // 专题 id 在不同科目间不通用（地理的 china 在数学里不存在），
      // 若留着旧值，抽题池会被筛成空数组。
      return { ...state, subject: action.subject, category: "all" };

    case "SET_STAGE":
      return { ...state, stage: action.stage, subject: "all" };

    case "SET_CATEGORY":
      return { ...state, category: action.category };

    case "SET_MUTED":
      return { ...state, muted: action.muted };

    case "SET_MOOD":
      return { ...state, mood: action.mood };

    case "START":
      return {
        ...state,
        view: "play",
        deck: action.deck,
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
        nodeStates: [],
        lastChosen: -1,
        lastGain: 0,
        lastFast: false,
        qStart: action.now,
        lastDurationMs: 0,
        roundId: action.roundId,
        gameStart: action.now,
        mood: "think",
      };

    case "CHOOSE": {
      const q = state.deck[state.index];
      if (!q || state.locked) return state;
      if (state.eliminated.includes(action.choice)) return state;

      const ok = action.choice === q.answer;
      const durationMs = Math.max(0, Math.round(action.now - state.qStart));
      const seconds = durationMs / 1000;
      const fast = ok && isFast(seconds);
      const combo = ok ? state.combo + 1 : 0;
      const gain = ok ? scoreForAnswer(combo, fast) : 0;

      const nodeStates: NodeState[] = state.nodeStates.slice();
      nodeStates[state.index] = ok ? "ok" : "no";

      return {
        ...state,
        locked: true,
        lastChosen: action.choice,
        combo,
        maxCombo: Math.max(state.maxCombo, combo),
        correct: state.correct + (ok ? 1 : 0),
        answered: state.answered + 1,
        fastCount: state.fastCount + (fast ? 1 : 0),
        score: state.score + gain,
        lives: state.lives - (ok ? 0 : 1),
        lastGain: gain,
        lastFast: fast,
        lastDurationMs: durationMs,
        nodeStates,
        mood: ok ? MOOD_OK : MOOD_NO,
      };
    }

    case "NEXT": {
      if (!state.locked) return state;
      const over = state.lives <= 0 || state.index >= TOTAL - 1;
      if (over) return { ...state, view: "result" };
      return {
        ...state,
        index: state.index + 1,
        locked: false,
        lastChosen: -1,
        eliminated: [],
        lastGain: 0,
        lastFast: false,
        qStart: action.now,
        mood: "think",
      };
    }

    case "REPLACE_CURRENT": {
      if (state.skips <= 0 || state.locked) return state;
      const deck = state.deck.slice();
      deck[state.index] = action.question;
      return {
        ...state,
        deck,
        skips: state.skips - 1,
        locked: false,
        lastChosen: -1,
        eliminated: [],
        qStart: action.now,
        mood: "think",
      };
    }

    case "USE_HINT": {
      if (state.hints <= 0 || state.locked) return state;
      if (state.eliminated.includes(action.slot)) return state;
      return {
        ...state,
        hints: state.hints - 1,
        eliminated: [...state.eliminated, action.slot],
      };
    }

    case "CONSUME_SKIP":
      if (state.skips <= 0 || state.locked) return state;
      return { ...state, skips: state.skips - 1 };

    case "GO_HOME":
      return { ...state, view: "home", mood: "idle" };

    case "OPEN_ATLAS":
      // 知识库没加载好就不放行，避免出现空卡册
      if (!state.kbReady) return state;
      return { ...state, view: "atlas", mood: "idle" };

    case "FINISH":
      return { ...state, view: "result" };

    default:
      return state;
  }
}
