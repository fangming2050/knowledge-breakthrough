/**
 * 应用外壳。
 *
 * 这一层做三件事：
 *   1. 加载三份数据（词库 / 题库 / 知识库）并灌进 reducer
 *   2. 把 state 派生成各组件的 props（文案、选项状态、浮层内容）
 *   3. 处理副作用：音效、粒子、朗读、键盘快捷键
 *
 * 规则判定一律走 reducer，这里不重复实现任何计分或连击逻辑。
 */
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { TopBar } from "./components/TopBar.js";
import { IconSprite } from "./components/Icon.js";
import { HomeView } from "./components/HomeView.js";
import { PlayView } from "./components/PlayView.js";
import { ResultView } from "./components/ResultView.js";
import { KbModal } from "./components/KbModal.js";
import { SentenceView } from "./components/SentenceView.js";
import { DayRecordsModal } from "./components/DayRecordsModal.js";
import { AtlasView } from "./components/AtlasView.js";
import { reducer } from "./state/reducer.js";
import { initialState, TOTAL, WORD_QMODE } from "./state/game-state.js";
import type { Mode } from "./state/game-state.js";
import { BANK, SUBJECTS } from "./data/bank.js";
import { SENTENCES } from "./data/sentences.js";
import { loadK12Knowledge, loadKnowledge, loadQuiz, loadWords } from "./data/load.js";
import { useSfx } from "./hooks/useSfx.js";
import { useSpeech } from "./hooks/useSpeech.js";
import { useFx } from "./hooks/useFx.js";
import {
  bankSources,
  bankTopicTabs,
  esc,
  filterBankByTopic,
  findKbNode,
  makeDeck,
  makeQuestion,
  pick,
  pickReplacement,
  quizSources,
  sliceQuizBySubject,
  wordSources,
} from "./lib/index.js";
import type { KbData, KbNode, RunQuestion, SourceQuestion, Word } from "./lib/types.js";
import { recordRound, summarize } from "./lib/progress.js";
import type { Summary } from "./lib/progress.js";
import { getAnswers, saveAnswer, uuid } from "./lib/answer-db.js";
import type { AnswerRecord } from "./lib/answer-db.js";
import { emptyAnswerStats, roundsForDay, summarizeAnswers } from "./lib/answer-stats.js";
import type { AnswerStats } from "./lib/answer-stats.js";

/* ---------- 本地存储（file:// 下 localStorage 可能抛错，全部 try 包住） ---------- */
const BEST_KEY = "star-quiz-best";
const MUTE_KEY = "star-quiz-muted";

function readBest(): number {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}
function writeBest(v: number) {
  try {
    localStorage.setItem(BEST_KEY, String(v));
  } catch {
    /* noop */
  }
}
function readMute(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === "1";
  } catch {
    return false;
  }
}
function writeMute(v: boolean) {
  try {
    localStorage.setItem(MUTE_KEY, v ? "1" : "0");
  } catch {
    /* noop */
  }
}

/* ---------- 文案池（与原版逐字一致） ---------- */
const PRAISE_OK = ["太棒啦，答对了！", "漂亮，这题拿下！", "稳稳得分！", "厉害，完全是学霸！", "没错，就是它！"];
const PRAISE_NO = ["差一点点～", "没关系，记住它！", "这题有点小陷阱", "别灰心，继续冲！", "学会啦，下一题更稳！"];
const BUBBLE_OK = ["哇！<b>答对啦～</b>", "<b>好厉害！</b>继续冲！", "星仔给你鼓掌！", "这题<b>稳稳拿下</b>！"];
const BUBBLE_NO = ["<b>别灰心～</b>学会就好！", "星仔陪你<b>再试一次</b>！", "记住它，下回就会啦！"];
const ENCOURAGE = [
  "偷偷告诉你：先读完四个选项再选，更稳哦～",
  "遇到不会的题，用「去掉一个错误答案」道具呀！",
  "连击越高，加分越多，稳住别急～",
  "答错也没关系，星仔会讲给你听的！",
  "8 秒内答完还有闪电加分，但想清楚更重要～",
  "你已经比昨天的自己更厉害啦！",
];
const MODE_HINT: Record<Mode, string> = {
  quiz: "五大板块混着来，答对收星星～",
  words: "按学级 / 教材分册背单词，答完翻开释义与出处～",
  sentences: "点小喇叭听整句，再切慢速跟着读～",
};
const MODE_SPEECH: Record<Mode, string> = {
  quiz: "嗨！我是星仔，<br>一起出发吧～",
  words: "一起背单词吧！<br><b>点小喇叭能听发音～</b>",
  sentences: "一起读句子吧！<br><b>慢速一点更好跟哦～</b>",
};

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    const s = initialState();
    s.muted = readMute();
    return s;
  });

  const [best, setBest] = useState(readBest);
  const [isRecord, setIsRecord] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  /** 今日学习记录（工作台用）。最高连击仍来自这里；其余指标被下面的明细统计覆盖。 */
  const [progress, setProgress] = useState(() => summarize());
  /** 按 userId 从 IndexedDB 明细聚合出的统计（首页 / 结果页共用） */
  const [answerStats, setAnswerStats] = useState<AnswerStats>(emptyAnswerStats);
  /** 原始明细（弹窗按天聚合用），与 answerStats 同批读取 */
  const [answerRecords, setAnswerRecords] = useState<AnswerRecord[]>([]);
  /** 图表里点中的日期（YYYY-MM-DD），非空则打开当天记录弹窗 */
  const [pickedDay, setPickedDay] = useState<string | null>(null);
  const [speechText, setSpeechText] = useState(MODE_SPEECH.quiz);
  const [bubble, setBubble] = useState("星仔在给你加油！<br><b>仔细读题哦～</b>");
  const [feedbackTitle, setFeedbackTitle] = useState("");
  const [fastOver, setFastOver] = useState(false);
  const [kbNode, setKbNode] = useState<KbNode | null>(null);
  /** K12 教材知识点很大，只有真正打开卡册时才加载一次 */
  const [k12Data, setK12Data] = useState<KbData | null>(null);
  const [k12Status, setK12Status] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [scorePulse, setScorePulse] = useState(0);
  const [livesHit, setLivesHit] = useState(false);

  const { sfx, unlock } = useSfx(state.muted);
  const { speak, stop, speaking } = useSpeech();
  const { items, burst, floatScore, confettiRain, remove } = useFx();
  const fastTimer = useRef<number | null>(null);
  const prevLocked = useRef(false);
  /** 答题明细落库的「已记录题数」基线，避免同一题重复写入 */
  const lastAnsweredForDb = useRef(0);

  /** 从 IndexedDB 明细重算统计（挂载时、每次写入后调用） */
  const refreshStats = useCallback(async () => {
    const rows = await getAnswers();
    setAnswerRecords(rows);
    setAnswerStats(summarizeAnswers(rows));
  }, []);

  /* ---------- 数据加载 ---------- */
  useEffect(() => {
    void refreshStats();
  }, [refreshStats]);

  useEffect(() => {
    let alive = true;
    void (async () => {
      const [q, w, k] = await Promise.all([loadQuiz(), loadWords(), loadKnowledge()]);
      if (!alive) return;
      dispatch({ type: "DATA_QUIZ", data: q.data });
      dispatch({ type: "DATA_WORDS", data: w.data });
      dispatch({ type: "DATA_KB", data: k.data });
    })();
    return () => {
      alive = false;
    };
  }, []);

  /* 打开卡册才拉 K12 教材知识点；失败也不影响精写知识库和答题。
   * 用 ref 而不是 k12Status 做门槛：setStatus("loading") 会让依赖变化并触发 cleanup，
   * 那样第一次加载的回调会被取消，卡册永远停在「正在翻开」。 */
  const k12Started = useRef(false);
  useEffect(() => {
    if (state.view !== "atlas" || k12Started.current) return;
    k12Started.current = true;
    setK12Status("loading");
    void loadK12Knowledge().then(({ data }) => {
      setK12Data(data);
      setK12Status(data ? "ready" : "error");
    });
  }, [state.view]);

  /* ---------- 8 秒闪电窗口 ---------- */
  useEffect(() => {
    if (fastTimer.current) window.clearTimeout(fastTimer.current);
    setFastOver(false);
    if (state.view !== "play" || state.locked) return;
    fastTimer.current = window.setTimeout(() => setFastOver(true), 8000);
    return () => {
      if (fastTimer.current) window.clearTimeout(fastTimer.current);
    };
  }, [state.view, state.index, state.locked]);

  /* ---------- 抽题池 ---------- */
  const buildPool = useMemo(() => {
    return () => {
      if (state.mode === "words") {
        return wordSources(state.wordData, {
          stage: state.stage,
          topic: state.subject,
          qmode: WORD_QMODE,
          total: TOTAL,
        });
      }
      const bank = bankSources(BANK);
      const quiz = state.quizReady ? quizSources(state.quizData, state.category) : [];
      if (state.subject === "语文") return quizSources(sliceQuizBySubject(state.quizData, "语文"), state.category);
      if (state.subject === "英语") return quizSources(sliceQuizBySubject(state.quizData, "英语"), state.category);
      if (state.subject === "all") return bank.concat(quiz);
      // 有专题的内建科目（如地理常识）按选中专题抽题；其余科目沿用「整个科目」的老行为
      return bankSources(filterBankByTopic(BANK, state.subject, state.category));
    };
  }, [state.mode, state.stage, state.subject, state.category, state.wordData, state.quizData, state.quizReady]);

  /* ---------- 派生数据 ---------- */
  const currentQ: RunQuestion | undefined = state.deck[state.index];

  const stageTabs = useMemo(() => {
    const d = state.wordData;
    if (!d) return [];
    const count = (id: string) =>
      id === "all" ? d.words.length : d.words.filter((w) => w.stage === id).length;
    return [{ id: "all", label: "全部学级", count: d.words.length }].concat(
      (d.stages ?? []).map((s) => ({ id: s.id, label: s.label, count: count(s.id) })),
    );
  }, [state.wordData]);

  const categoryTabs = useMemo(() => {
    // 内建科目（如地理常识）的专题来自 bank.ts 的 topic 字段
    const builtin = bankTopicTabs(BANK, state.subject);
    if (builtin.length) return builtin;
    const d = sliceQuizBySubject(state.quizData, state.subject === "英语" ? "英语" : "语文");
    if (!d || !d.questions.length) return [];
    const count = (id: string) =>
      id === "all" ? d.questions.length : d.questions.filter((q) => q.category === id).length;
    return [{ id: "all", label: "全部专题", count: d.questions.length }].concat(
      (d.categories ?? []).map((c) => ({ id: c.id, label: c.label, count: count(c.id) })),
    );
  }, [state.quizData, state.subject]);

  const subjects = useMemo(() => {
    if (state.mode !== "words") return SUBJECTS as unknown as { id: string; label: string; color: string }[];
    const d = state.wordData;
    if (!d) return [];
    const list = [
      {
        id: "all",
        label: state.stage === "all" ? "全部单词" : "本学级全部",
        color: "#F05436",
      },
    ];
    const topics = (d.topics ?? [])
      .filter((t) => state.stage === "all" || t.stage === state.stage)
      .slice()
      .sort((a, b) => (a.order || 0) - (b.order || 0) || String(a.label).localeCompare(String(b.label), "zh"));
    for (const t of topics) list.push({ id: t.id, label: t.label, color: t.color });
    return list;
  }, [state.mode, state.stage, state.wordData]);

  const pickLabel = useMemo(() => {
    if (state.mode === "words") {
      if (state.stage === "all") return "想背哪一册 / 哪一组单词？";
      if (state.stage === "theme") return "选一组主题词，开始背单词：";
      return "选一册（或全部）开始背单词：";
    }
    if ((state.subject === "语文" || state.subject === "英语") && state.quizReady) {
      return `想挑战${state.subject}的哪个专题？`;
    }
    return "今天想挑战哪一科？";
  }, [state.mode, state.stage, state.subject, state.quizReady]);

  /* 词卡答题后揭示的补充信息（原版 renderWordCard 里拼的那段） */
  const wordDetail = useMemo(() => {
    const w = currentQ?.word as Word | null;
    if (!w || !state.wordData) return "";
    const book = (state.wordData.books ?? []).find((b) => b.id === w.book);
    const topic = (state.wordData.topics ?? []).find((t) => t.id === w.topic);
    const src = book ? book.title + (w.unitTitle ? " · " + w.unitTitle : "") : "趣味主题 · " + (topic?.label ?? "词卡");
    const gloss = (w.gloss || "").trim();
    const detail: string[] = [];
    if (w.example) detail.push(w.example + (w.exampleCn ? "  —— " + w.exampleCn : ""));
    if (gloss && gloss !== w.meaning) detail.push("完整释义：" + (gloss.length > 56 ? gloss.slice(0, 56) + "…" : gloss));
    detail.push("出处：" + src + (w.alsoIn && w.alsoIn.length ? "（另见于 " + w.alsoIn.length + " 册）" : ""));
    return detail.join("\n");
  }, [currentQ, state.wordData]);

  /* 反馈浮层里的 tip（可信 HTML，外部文本先 esc） */
  const feedbackTipHtml = useMemo(() => {
    const q = currentQ;
    if (!q || !state.locked) return "";
    const reward =
      (state.lastFast ? " ⚡<b>闪电奖励 +30</b>" : "") +
      (state.combo >= 2 ? "　🔥<b>连击 x" + state.combo + "</b>" : "");
    if (q.type === "word") {
      return state.lastGain > 0 ? reward : "<b>正确答案：</b>" + "ABCD".charAt(q.answer) + reward;
    }
    return state.lastGain > 0
      ? "<b>原来如此：</b>" + q.tip + reward
      : "<b>正确答案：</b>" + "ABCD".charAt(q.answer) + "．" + esc(q.options[q.answer]) + "<br><b>原来如此：</b>" + q.tip;
  }, [currentQ, state.locked, state.lastFast, state.combo, state.lastGain]);

  const kbNodes = useMemo(() => {
    const q = currentQ;
    if (!q || !state.kbReady || !q.kb?.length) return [];
    return q.kb.map((id) => findKbNode(state.kbData, id)).filter((n): n is KbNode => !!n);
  }, [currentQ, state.kbReady, state.kbData]);

  /* ---------- 作答后的副作用（音效 / 粒子 / 飘分 / 文案） ---------- */
  useEffect(() => {
    if (state.locked && !prevLocked.current) {
      const ok = state.lastGain > 0;
      if (ok) {
        sfx("correct", state.combo);
        burst(window.innerWidth * 0.62, window.innerHeight * 0.22, 18);
        floatScore("+" + state.lastGain, window.innerWidth * 0.58, window.innerHeight * 0.2);
        setBubble(pick(BUBBLE_OK) ?? BUBBLE_OK[0]!);
      } else {
        sfx("wrong");
        setLivesHit(true);
        window.setTimeout(() => setLivesHit(false), 420);
        setBubble(pick(BUBBLE_NO) ?? BUBBLE_NO[0]!);
      }
      setFeedbackTitle(pick(ok ? PRAISE_OK : PRAISE_NO) ?? "");
      setScorePulse((n) => n + 1);
    }
    prevLocked.current = state.locked;
  }, [state.locked, state.lastGain, state.combo, sfx, burst, floatScore]);

  /* ---------- 答题明细落库：每答一题写一条（按 answered 增量触发，天然去重） ---------- */
  useEffect(() => {
    const answered = state.answered;
    if (answered === 0) {
      lastAnsweredForDb.current = 0; // 新的一局，重置基线
      return;
    }
    if (answered <= lastAnsweredForDb.current) return;
    lastAnsweredForDb.current = answered;
    const ok = state.nodeStates[state.index] === "ok";
    void saveAnswer({
      subject: state.subject,
      topic: state.category,
      result: ok ? "correct" : "wrong",
      durationMs: state.lastDurationMs,
      score: state.lastGain,
      roundId: state.roundId,
    }).then(refreshStats);
  }, [
    state.answered,
    state.index,
    state.nodeStates,
    state.subject,
    state.category,
    state.lastDurationMs,
    state.lastGain,
    refreshStats,
  ]);

  /* ---------- 进入结算 ---------- */
  useEffect(() => {
    if (state.view !== "result") return;
    stop();
    setElapsedMs(Math.max(1, Math.round(performance.now() - state.gameStart)));
    const prev = readBest();
    const record = state.score > prev;
    setIsRecord(record);
    if (record) writeBest(state.score);
    setBest(Math.max(prev, state.score));
    // 累计到今日记录：工作台的「今日已答 / 正确率 / 连续天数」全靠这里
    recordRound(state.correct, state.answered, state.maxCombo);
    setProgress(summarize());
    sfx("finish");
    window.setTimeout(confettiRain, 180);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.view]);

  /* ---------- 动作 ---------- */
  const startGame = () => {
    if (state.mode === "words" && !state.wordsReady) return;
    const deck = makeDeck(buildPool, { total: TOTAL });
    if (!deck.length) return;
    unlock();
    sfx("click");
    setElapsedMs(0);
    setIsRecord(false);
    prevLocked.current = false;
    dispatch({ type: "START", deck, now: performance.now(), roundId: uuid() });
    setBubble("星仔在给你加油！<br><b>仔细读题哦～</b>");
  };

  const choose = (i: number) => {
    sfx("click");
    dispatch({ type: "CHOOSE", choice: i, now: performance.now() });
  };

  const nextQuestion = () => {
    sfx("click");
    dispatch({ type: "NEXT", now: performance.now() });
  };

  const useHintAction = () => {
    const q = currentQ;
    if (!q || state.hints <= 0 || state.locked) return;
    const wrong = [0, 1, 2, 3].filter((i) => i !== q.answer && !state.eliminated.includes(i));
    const slot = pick(wrong);
    if (slot == null) return;
    sfx("tool");
    dispatch({ type: "USE_HINT", slot });
    setBubble("用掉一个提示～<br><b>剩下三个里选！</b>");
  };

  const useSkipAction = () => {
    if (state.skips <= 0 || state.locked || !currentQ) return;
    const used = new Set(state.deck.map((d) => d.key || d.q));
    const all: SourceQuestion[] = buildPool();
    const src = pickReplacement(all, used, currentQ.key || currentQ.q);
    if (!src) return;
    sfx("tool");
    const prevSlot = state.index > 0 ? (state.deck[state.index - 1]?.answer ?? -1) : -1;
    const q = makeQuestion(src, prevSlot);
    dispatch({ type: "REPLACE_CURRENT", question: q, now: performance.now() });
  };

  const goHome = () => {
    sfx("click");
    stop();
    dispatch({ type: "GO_HOME" });
    setSpeechText(MODE_SPEECH[state.mode]);
    // 回到工作台时重读今日记录，保证看到最新进度
    setProgress(summarize());
  };

  const toggleMute = () => {
    const m = !state.muted;
    dispatch({ type: "SET_MUTED", muted: m });
    writeMute(m);
    if (!m) sfx("click");
  };

  const speakCurrent = () => {
    const w = currentQ?.word;
    if (!w) return;
    const r = speak(w.word, state.muted);
    if (r !== "ok") {
      // 静音 / 不支持 / 无英文语音 的提示由气泡承担
      setBubble(
        r === "muted"
          ? "音效已静音，<b>先打开右上角的小喇叭</b>～"
          : r === "no-voice"
            ? "没找到英语语音，<b>换 Chrome</b> 试试～"
            : "这个浏览器不支持朗读～",
      );
    }
  };

  /** 句子跟读复用词卡的朗读通道，只是把整句语速放慢一档 */
  const speakSentence = (text: string, slow: boolean) => speak(text, state.muted, slow ? 0.68 : 0.92);

  const pokeMascot = () => {
    setSpeechText(pick(ENCOURAGE) ?? ENCOURAGE[0]!);
    sfx("click");
  };

  /* ---------- 键盘 ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();

      if (k === "escape" && kbNode) {
        e.preventDefault();
        setKbNode(null);
        return;
      }

      if (state.view === "home") {
        // 句子跟读页自己处理 R / 方向键，别让 Enter 误触发上一局的闯关
        if (state.mode === "sentences") return;
        if (k === "enter" && !(document.activeElement instanceof HTMLButtonElement)) {
          e.preventDefault();
          startGame();
        }
        return;
      }

      if (state.view === "play") {
        const wc = document.getElementById("wordCard");
        const wcMode = wc?.dataset.qmode;
        if (k === "r" && wc && (wcMode !== "cn2en" || wc.classList.contains("revealed"))) {
          e.preventDefault();
          speakCurrent();
          return;
        }
        if (!state.locked && ["1", "2", "3", "4"].includes(k)) {
          e.preventDefault();
          choose(Number(k) - 1);
          return;
        }
        if (!state.locked && ["a", "b", "c", "d"].includes(k)) {
          e.preventDefault();
          choose("abcd".indexOf(k));
          return;
        }
        if (!state.locked && k === "h") {
          e.preventDefault();
          useHintAction();
          return;
        }
        if (!state.locked && k === "s") {
          e.preventDefault();
          useSkipAction();
          return;
        }
        if (state.locked && (k === "enter" || k === " ")) {
          e.preventDefault();
          nextQuestion();
          return;
        }
      }

      if (state.view === "result" && k === "enter" && !(document.activeElement instanceof HTMLButtonElement)) {
        e.preventDefault();
        startGame();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.view, state.locked, state.deck, state.index, kbNode, state.muted, currentQ]);

  /* body 的 data-view 驱动 .view 的显示（沿用原版 CSS） */
  useEffect(() => {
    document.body.dataset.view = state.view;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [state.view]);

  /**
   * 首页「今日数据」统一由 IndexedDB 明细驱动。
   * maxCombo 明细里没有（回答明细不含连击字段），继续沿用旧 localStorage 的记录。
   * week 结构比 Summary["week"] 多一个 correct 字段，向下兼容。
   */
  const homeProgress: Summary = useMemo(
    () => ({
      todayAnswered: answerStats.todayAnswered,
      todayCorrect: answerStats.todayCorrect,
      todayAccuracy: answerStats.todayAccuracy,
      streak: answerStats.streak,
      maxCombo: progress.maxCombo,
      week: answerStats.week,
      activeDays: answerStats.totalAnswered > 0 ? answerStats.week.filter((d) => d.answered > 0).length : 0,
    }),
    [answerStats, progress.maxCombo],
  );

  const modeHint =
    state.mode === "words" && !state.wordsReady
      ? "词库没找到：请检查 words.json，或运行 node build-words.mjs 生成副本。"
      : MODE_HINT[state.mode];

  return (
    <>
      <IconSprite />
      <TopBar best={best} muted={state.muted} onToggleMute={toggleMute} />

      <main>
        {state.view === "atlas" && state.kbData ? (
          <AtlasView
            data={state.kbData}
            k12Data={k12Data}
            k12Status={k12Status}
            onBack={() => {
              sfx("click");
              dispatch({ type: "GO_HOME" });
              setSpeechText(MODE_SPEECH[state.mode]);
              setProgress(summarize());
            }}
          />
        ) : state.mode === "sentences" ? (
          <SentenceView
            sentences={SENTENCES}
            speak={speakSentence}
            onStop={stop}
            speaking={speaking}
            onBack={() => {
              sfx("click");
              stop();
              dispatch({ type: "SET_MODE", mode: "quiz" });
              setSpeechText(MODE_SPEECH.quiz);
            }}
          />
        ) : (
        <HomeView
          state={state}
          speech={speechText}
          subjects={subjects}
          stages={stageTabs}
          categories={categoryTabs}
          pickLabel={pickLabel}
          modeHint={modeHint}
          progress={homeProgress}
          totals={{
            quiz: state.quizData?.questions.length ?? 0,
            words: state.wordData?.words.length ?? 0,
            sentences: SENTENCES.length,
            kb: state.kbData?.nodes.length ?? 0,
          }}
          onSwitchMode={(m) => {
            dispatch({ type: "SET_MODE", mode: m });
            setSpeechText(MODE_SPEECH[m]);
            sfx("click");
          }}
          onPickStage={(id) => {
            dispatch({ type: "SET_STAGE", stage: id });
            sfx("click");
          }}
          onPickCategory={(id) => {
            dispatch({ type: "SET_CATEGORY", category: id });
            sfx("click");
          }}
          onPickSubject={(id) => {
            dispatch({ type: "SET_SUBJECT", subject: id });
            sfx("click");
          }}
          onStart={startGame}
          onPokeMascot={pokeMascot}
          onOpenKb={() => {
            sfx("click");
            if (!state.kbReady) {
              setSpeechText("知识卡册还在<strong>加载</strong>，<br>稍等一下下～");
              return;
            }
            dispatch({ type: "OPEN_ATLAS" });
          }}
          onPickDay={(day) => {
            sfx("click");
            setPickedDay(day);
          }}
        />
        )}

        {state.deck.length ? (
          <PlayView
            state={state}
            bubbleHtml={bubble}
            onChoose={choose}
            onNext={nextQuestion}
            onHint={useHintAction}
            onSkip={useSkipAction}
            onSpeak={speakCurrent}
            onOpenKb={(id) => {
              const n = findKbNode(state.kbData, id);
              if (n) setKbNode(n);
            }}
            onPokeMascot={() => {
              setBubble(pick(ENCOURAGE) ?? ENCOURAGE[0]!);
              sfx("click");
            }}
            speaking={speaking}
            wordDetail={wordDetail}
            feedbackTitle={feedbackTitle}
            feedbackTipHtml={feedbackTipHtml}
            kbNodes={kbNodes}
            fastWindowOver={fastOver}
            scorePulseKey={scorePulse}
            livesHit={livesHit}
          />
        ) : null}

        <ResultView
          state={state}
          elapsedMs={elapsedMs}
          best={best}
          isRecord={isRecord}
          stats={answerStats}
          onAgain={startGame}
          onHome={goHome}
        />
      </main>

      {/* 特效层 */}
      <div id="fx-layer" aria-hidden="true">
        {items.map((it) => {
          if (it.kind === "particle") {
            return (
              <i
                key={it.id}
                className="particle"
                style={{
                  left: it.x,
                  top: it.y,
                  background: it.color,
                  borderRadius: it.shape === "dot" ? "50%" : it.shape === "bar" ? "2px" : "0",
                  width: it.shape === "bar" ? 8 : 12,
                  height: it.shape === "bar" ? 16 : 12,
                  ["--dx" as string]: `${it.dx}px`,
                  ["--dy" as string]: `${it.dy}px`,
                  ["--rot" as string]: `${it.rot}deg`,
                  ["--pd" as string]: `${it.dur}ms`,
                }}
                onAnimationEnd={() => remove(it.id)}
              />
            );
          }
          if (it.kind === "score") {
            return (
              <div
                key={it.id}
                className="floaty-score"
                style={{ left: it.x, top: it.y }}
                onAnimationEnd={() => remove(it.id)}
              >
                {it.text}
              </div>
            );
          }
          return (
            <i
              key={it.id}
              className="confetti"
              style={{
                left: `${it.left}vw`,
                background: it.color,
                borderRadius: it.round ? "50%" : "0",
                ["--cd" as string]: `${it.dur}s`,
                animationDelay: `${it.delay}s`,
              }}
              onAnimationEnd={() => remove(it.id)}
            />
          );
        })}
      </div>

      <div id="live" className="sr-only" aria-live="polite" />

      {kbNode && state.kbData ? (
        <KbModal
          node={kbNode}
          data={state.kbData}
          onClose={() => setKbNode(null)}
          onNavigate={(id) => {
            const n = findKbNode(state.kbData, id);
            if (n) setKbNode(n);
          }}
        />
      ) : null}

      {pickedDay ? (
        <DayRecordsModal
          day={pickedDay}
          rounds={roundsForDay(answerRecords, pickedDay)}
          onClose={() => setPickedDay(null)}
        />
      ) : null}
    </>
  );
}
