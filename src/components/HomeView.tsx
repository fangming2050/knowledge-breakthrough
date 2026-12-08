/**
 * 首页 = 学习工作台。
 *
 * 结构从「一列表单」改成三层：
 *   1. 问候条：星仔打招呼 + 今日目标进度
 *   2. 玩法卡片：知识闯关 / 英语词卡 / 知识卡册，点一下切换玩法
 *   3. 今日数据：真实累计（无记录时显示 0，不编造）
 *
 * 交互原则：卡片点一下立即切换 mode 并展开对应选项，不需要「先进去再选」。
 * 原来的学级 / 专题 / 科目选择器保留，挪到卡片下方的「展开区」，选中卡片配色跟着变。
 */
import { Icon } from "./Icon.js";
import { Mascot } from "./Mascot.js";
import type { GameState, Mode } from "../state/game-state.js";
import type { SubjectDef } from "../data/bank.js";
import { BANK } from "../data/bank.js";
import { bankTopicTabs } from "../lib/bank-topics.js";
import type { Summary } from "../lib/progress.js";

interface HomeViewProps {
  state: GameState;
  speech: string;
  subjects: SubjectDef[];
  stages: { id: string; label: string; count: number }[];
  categories: { id: string; label: string; count: number }[];
  pickLabel: string;
  modeHint: string;
  /** 今日学习记录（真实累计） */
  progress: Summary;
  /** 各玩法可选内容规模，用于卡片副标题 */
  totals: { quiz: number; words: number; sentences: number; kb: number };
  onSwitchMode: (m: Mode) => void;
  onPickStage: (id: string) => void;
  onPickCategory: (id: string) => void;
  onPickSubject: (id: string) => void;
  onStart: () => void;
  onPokeMascot: () => void;
  /** 知识卡册（打开独立浏览视图） */
  onOpenKb: () => void;
  /** 点最近 7 天的某一天，查看当天做题记录 */
  onPickDay: (day: string) => void;
}

const DAILY_GOAL = 10;

export function HomeView({
  state,
  speech,
  subjects,
  stages,
  categories,
  pickLabel,
  progress,
  totals,
  onSwitchMode,
  onPickStage,
  onPickCategory,
  onPickSubject,
  onStart,
  onPokeMascot,
  onOpenKb,
  onPickDay,
}: HomeViewProps) {
  const showStages = state.mode === "words" && state.wordsReady;
  // 语文、英语的专题来自 quiz-data；地理常识等内建科目的专题来自 bank.ts 的 topic 字段，
  // 只要该科目登记了专题就应该显示页签，不依赖 quizReady。
  const showCategories =
    state.mode === "quiz" &&
    (state.subject === "语文" ||
      state.subject === "英语" ||
      bankTopicTabs(BANK, state.subject).length > 0) &&
    (state.subject === "语文" || state.subject === "英语" ? state.quizReady : true);

  const goalDone = Math.min(progress.todayAnswered, DAILY_GOAL);
  const goalPct = Math.round((goalDone / DAILY_GOAL) * 100);
  const weekMax = Math.max(1, ...progress.week.map((d) => d.answered));

  return (
    <section className="view view-home" aria-labelledby="homeTitle">
      <div className="wrap desk">

        {/* ---------- 问候条 ---------- */}
        <div className="desk-hello">
          <div className="hello-art" aria-hidden="true">
            <Mascot
              mood={state.mood}
              onClick={onPokeMascot}
              className="hello-mascot"
              label="吉祥物星仔，一只圆滚滚的小狐狸，点一下听它说话"
            />
            <div className="hello-speech" dangerouslySetInnerHTML={{ __html: speech }} />
          </div>

          <div className="hello-copy">
            <div className="eyebrow">
              <Icon id="i-star" solid style={{ color: "var(--coral)" }} /> 知识探险队 · 第 1 季
            </div>
            <h1 className="hello-title" id="homeTitle">
              今天想<em>闯哪一关</em>？
            </h1>
            <p className="hello-sub">
              {progress.todayAnswered > 0 ? (
                <>
                  今天已经答了 <strong>{progress.todayAnswered}</strong> 题
                  {progress.todayAnswered >= DAILY_GOAL ? (
                    <>，目标完成啦，真棒！</>
                  ) : (
                    <>，再答 <strong>{DAILY_GOAL - progress.todayAnswered}</strong> 题就达成今日目标</>
                  )}
                </>
              ) : (
                <>今天的第一个挑战还在等你，答对就能收星星，还能把错题的小知识带回家～</>
              )}
            </p>

            <div className="goal">
              <div className="goal-bar" role="progressbar" aria-valuemin={0} aria-valuemax={DAILY_GOAL} aria-valuenow={goalDone} aria-label="今日答题目标进度">
                <span style={{ width: goalPct + "%" }} />
              </div>
              <span className="goal-num">
                {goalDone}<i>/{DAILY_GOAL}</i>
              </span>
            </div>
          </div>
        </div>

        {/* ---------- 玩法卡片 ---------- */}
        <div className="deck-label">
          <span>选个玩法</span>
          <span className="deck-label-hint">{modeHintFor(state.mode)}</span>
        </div>

        <div className="mode-cards" role="tablist" aria-label="选择玩法">
          <button
            className="mode-card mode-card--quiz"
            type="button"
            role="tab"
            aria-selected={state.mode === "quiz"}
            onClick={() => onSwitchMode("quiz")}
          >
            <span className="mc-icon">
              <Icon id="i-book" size={26} />
            </span>
            <span className="mc-title">知识闯关</span>
            <span className="mc-sub">语文 · 英语 · 数学等 6 科</span>
            <span className="mc-foot">
              <b>{totals.quiz}</b> 道题
            </span>
            <span className="mc-check" aria-hidden="true">
              <Icon id="i-check" size={16} />
            </span>
          </button>

          <button
            className="mode-card mode-card--words"
            type="button"
            role="tab"
            aria-selected={state.mode === "words"}
            disabled={!state.wordsReady}
            title={state.wordsReady ? "" : "词库加载中…"}
            onClick={() => onSwitchMode("words")}
          >
            <span className="mc-icon">
              <Icon id="i-cards" size={26} />
            </span>
            <span className="mc-title">英语词卡</span>
            <span className="mc-sub">按册背单词，能听发音</span>
            <span className="mc-foot">
              <b>{totals.words.toLocaleString("en-US")}</b> 个单词
            </span>
            <span className="mc-check" aria-hidden="true">
              <Icon id="i-check" size={16} />
            </span>
          </button>

          <button
            className="mode-card mode-card--sentences"
            type="button"
            role="tab"
            aria-selected={state.mode === "sentences"}
            onClick={() => onSwitchMode("sentences")}
          >
            <span className="mc-icon">
              <Icon id="i-volume" size={26} />
            </span>
            <span className="mc-title">句子跟读</span>
            <span className="mc-sub">英语整句朗读，慢速跟着说</span>
            <span className="mc-foot">
              <b>{totals.sentences}</b> 个句子
            </span>
            <span className="mc-check" aria-hidden="true">
              <Icon id="i-check" size={16} />
            </span>
          </button>

          <button className="mode-card mode-card--kb" type="button" onClick={onOpenKb}>
            <span className="mc-icon">
              <Icon id="i-bulb" size={26} />
            </span>
            <span className="mc-title">知识卡册</span>
            <span className="mc-sub">查成语、诗词、语法</span>
            <span className="mc-foot">
              <b>{totals.kb}</b> 个知识点
            </span>
            <span className="mc-check" aria-hidden="true">
              <Icon id="i-arrow" size={16} />
            </span>
          </button>
        </div>

        {/* ---------- 展开区：当前玩法的具体选项 ----------
         * 学级（词卡模式）单独占一行；然后是「科目 / 专题」双栏：
         * 左栏选科目，右栏选该科目的专题。专题固定在右栏，
         * 点科目时它不会跑到上方把整个面板顶开。
         */}
        <div className="deck-panel" data-mode={state.mode}>
          {showStages ? (
            <div className="opt-row">
              <span className="opt-label">学级</span>
              <div className="stage-switch" id="stageSwitch" role="tablist" aria-label="选择学级">
                {stages.map((s) => (
                  <button
                    key={s.id}
                    className="stage-tab"
                    type="button"
                    role="tab"
                    aria-selected={state.stage === s.id}
                    disabled={s.count === 0 && s.id !== "all"}
                    title={s.count === 0 && s.id !== "all" ? "还没收录这个学级" : `${s.count} 个单词`}
                    onClick={() => onPickStage(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="pick-cols">
            <div className="pick-col">
              <span className="opt-label">{state.mode === "words" ? "主题" : "科目"}</span>
              <div
                className="subjects"
                id="subjects"
                role="group"
                aria-label="选择题目的科目"
                data-mode={state.mode}
              >
                {subjects.map((s) => (
                  <button
                    key={s.id}
                    className="subject"
                    type="button"
                    data-id={s.id}
                    aria-pressed={state.subject === s.id}
                    onClick={() => onPickSubject(s.id)}
                  >
                    <span className="dot" style={{ background: s.color }} />
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 右栏：专题。知识闯关模式的语文 / 英语语法才有专题；
                其他情况用一个占位条说明，保持两栏高度稳定，面板不跳。 */}
            <div className="pick-col pick-col--topic">
              <span className="opt-label">专题</span>
              {showCategories ? (
                <div
                  className="stage-switch"
                  id="categorySwitch"
                  role="tablist"
                  aria-label={`选择${state.subject}专题`}
                >
                  {categories.map((c) => (
                    <button
                      key={c.id}
                      className="stage-tab"
                      type="button"
                      role="tab"
                      aria-selected={state.category === c.id}
                      disabled={c.count === 0 && c.id !== "all"}
                      title={c.count === 0 && c.id !== "all" ? "这个专题还没有题目" : `${c.count} 道题`}
                      onClick={() => onPickCategory(c.id)}
                    >
                      {c.label}
                      <i className="tab-count">{c.count}</i>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="topic-empty">
                  {state.mode === "words"
                    ? "词卡模式不分专题，选好主题直接出发"
                    : "这个科目不分专题，直接出发就好"}
                </p>
              )}
            </div>
          </div>

          <div className="opt-start">
            <p className="pick-label" id="pickLabel">
              {pickLabel}
            </p>
            <button className="btn btn--sun start-btn" id="startBtn" onClick={onStart}>
              出发！开始闯关 <Icon id="i-arrow" size={22} />
            </button>
          </div>
        </div>

        {/* ---------- 今日数据 ---------- */}
        <div className="stats-strip" aria-label="今日学习数据">
          <div className="stat">
            <span className="stat-label">今日已答</span>
            <span className="stat-num">
              {progress.todayAnswered}
              <i>题</i>
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">今日正确率</span>
            <span className="stat-num">
              {progress.todayAnswered > 0 ? progress.todayAccuracy : "—"}
              {progress.todayAnswered > 0 ? <i>%</i> : null}
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">连续打卡</span>
            <span className="stat-num">
              {progress.streak}
              <i>天</i>
            </span>
          </div>
          <div className="stat">
            <span className="stat-label">最高连击</span>
            <span className="stat-num">{progress.maxCombo}</span>
          </div>

          <div className="week-wrap" aria-label="最近 7 天答题量，点柱子看当天记录">
            <span className="stat-label">最近 7 天</span>
            <div className="week-chart">
              <div className="week-bars">
                {progress.week.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    className={"week-bar" + (d.isToday ? " is-today" : "") + (d.answered ? "" : " is-empty")}
                    title={`${d.key}：${d.answered} 题（点击查看当天记录）`}
                    aria-label={`${d.key}，答题 ${d.answered} 题，点击查看当天记录`}
                    onClick={() => onPickDay(d.key)}
                    style={{ height: Math.max(12, Math.round((d.answered / weekMax) * 34)) + "px" }}
                  >
                    <i className="sr-only">{d.answered} 题</i>
                  </button>
                ))}
              </div>
              <div className="week-days" aria-hidden="true">
                {progress.week.map((d) => (
                  <span key={d.key} className={d.isToday ? "is-today" : ""}>
                    {["日", "一", "二", "三", "四", "五", "六"][(new Date(d.key + "T00:00:00").getDay())]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="home-foot">
          小提示：答题时按 <kbd>1</kbd>
          <kbd>2</kbd>
          <kbd>3</kbd>
          <kbd>4</kbd> 或 <kbd>A</kbd>
          <kbd>B</kbd>
          <kbd>C</kbd>
          <kbd>D</kbd> 选答案，<kbd>Enter</kbd> 进下一题。英语词卡按 <kbd>R</kbd> 听发音。
        </p>
      </div>
    </section>
  );
}

function modeHintFor(mode: Mode): string {
  if (mode === "words") return "按学级或主题挑一组词";
  if (mode === "sentences") return "先听整句，再慢速跟读";
  return "五大板块任你挑";
}
