/**
 * 首页：模式切换 → 学级 / 专题页签 → 科目选择 → 出发。
 *
 * 页签的显示条件与原版一致：
 *   - 学级页签只在「英语词卡」模式且词库就绪时出现
 *   - 语文专题页签只在「知识闯关」+ 选中语文 + 题库就绪时出现
 */
import { Icon } from "./Icon.js";
import { Mascot } from "./Mascot.js";
import type { GameState, Mode } from "../state/game-state.js";
import type { SubjectDef } from "../data/bank.js";

interface HomeViewProps {
  state: GameState;
  speech: string;
  subjects: SubjectDef[];
  stages: { id: string; label: string; count: number }[];
  categories: { id: string; label: string; count: number }[];
  pickLabel: string;
  modeHint: string;
  onSwitchMode: (m: Mode) => void;
  onPickStage: (id: string) => void;
  onPickCategory: (id: string) => void;
  onPickSubject: (id: string) => void;
  onStart: () => void;
  onPokeMascot: () => void;
}

export function HomeView({
  state,
  speech,
  subjects,
  stages,
  categories,
  pickLabel,
  modeHint,
  onSwitchMode,
  onPickStage,
  onPickCategory,
  onPickSubject,
  onStart,
  onPokeMascot,
}: HomeViewProps) {
  const showStages = state.mode === "words" && state.wordsReady;
  const showCategories =
    state.mode === "quiz" &&
    (state.subject === "语文" || state.subject === "英语") &&
    state.quizReady;

  return (
    <section className="view view-home" aria-labelledby="homeTitle">
      <div className="wrap home-grid">
        <div className="home-copy">
          <div className="eyebrow">
            <Icon id="i-star" solid style={{ color: "var(--coral)" }} /> 知识探险队 · 第 1 季
          </div>
          <h1 className="hero-title" id="homeTitle">
            答题<em>大冒险！</em>
          </h1>
          <p className="hero-sub">
            和星仔一起闯过 <strong>10 道关卡</strong>，答对收星星、连击拿加分，还能用道具救场。答错也不怕，星仔会把小知识悄悄讲给你听～
          </p>

          <div className="rules">
            <div className="rule">
              <i>
                <Icon id="i-star" solid />
              </i>
              答对得 100 分
            </div>
            <div className="rule">
              <i>
                <Icon id="i-bolt" solid />
              </i>
              连击越打越高
            </div>
            <div className="rule">
              <i>
                <Icon id="i-heart" solid />
              </i>
              3 颗爱心护体
            </div>
          </div>

          <div className="mode-switch" id="modeSwitch" role="tablist" aria-label="选择游戏模式">
            <button
              className="mode"
              type="button"
              role="tab"
              aria-selected={state.mode === "quiz"}
              disabled={false}
              onClick={() => onSwitchMode("quiz")}
            >
              <Icon id="i-book" size={17} />
              知识闯关
            </button>
            <button
              className="mode"
              type="button"
              role="tab"
              aria-selected={state.mode === "words"}
              disabled={!state.wordsReady}
              title={state.wordsReady ? "" : "词库加载中…"}
              onClick={() => onSwitchMode("words")}
            >
              <Icon id="i-cards" size={17} />
              英语词卡
            </button>
          </div>
          <p className="mode-hint" id="modeHint">
            {modeHint}
          </p>

          {showStages ? (
            <div className="stage-switch" id="stageSwitch" role="tablist" aria-label="选择学级">
              {stages.map((s) => (
                <button
                  key={s.id}
                  className="stage-tab"
                  type="button"
                  role="tab"
                  aria-selected={state.stage === s.id}
                  disabled={s.count === 0 && s.id !== "all"}
                  title={
                    s.count === 0 && s.id !== "all"
                      ? "还没收录这个学级：往 words-data/ 加一册文件并重跑 build 就自动出现"
                      : `${s.count} 个单词`
                  }
                  onClick={() => onPickStage(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          ) : null}

          {showCategories ? (
            <div className="stage-switch" id="categorySwitch" role="tablist" aria-label={`选择${state.subject}专题`}>
              {categories.map((c) => (
                <button
                  key={c.id}
                  className="stage-tab"
                  type="button"
                  role="tab"
                  aria-selected={state.category === c.id}
                  disabled={c.count === 0 && c.id !== "all"}
                  title={
                    c.count === 0 && c.id !== "all"
                      ? "这个专题还没有题目：往 quiz-data/ 加文件并重跑 build 就会自动出现"
                      : `${c.count} 道题`
                  }
                  onClick={() => onPickCategory(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          ) : null}

          <p className="pick-label" id="pickLabel">
            {pickLabel}
          </p>
          <div className="subjects" id="subjects" role="group" aria-label="选择题目的科目" data-mode={state.mode}>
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

          <button className="btn btn--sun" id="startBtn" onClick={onStart}>
            出发！开始闯关 <Icon id="i-arrow" size={22} />
          </button>

          <p className="home-foot">
            小提示：答题时按 <kbd>1</kbd>
            <kbd>2</kbd>
            <kbd>3</kbd>
            <kbd>4</kbd> 或 <kbd>A</kbd>
            <kbd>B</kbd>
            <kbd>C</kbd>
            <kbd>D</kbd> 选答案，<kbd>Enter</kbd> 进入下一题。
            <br />
            英语词卡模式按 <kbd>R</kbd> 听发音；点击右边的星仔，它会跟你说句悄悄话。
          </p>
        </div>

        <div className="hero-art">
          <div className="art-blob" aria-hidden="true" />
          <div className="speech" id="heroSpeech" dangerouslySetInnerHTML={{ __html: speech }} />
          <div className="sticker sticker--star" aria-hidden="true">
            <Icon id="i-star" solid size={32} />
          </div>
          <div className="sticker sticker--bulb" aria-hidden="true">
            <Icon id="i-bulb" size={28} />
          </div>
          <div className="sticker sticker--abc" aria-hidden="true">
            ABC
          </div>
          <div className="sticker sticker--123" aria-hidden="true">
            1 2 3
          </div>
          <div className="sticker sticker--pencil" aria-hidden="true">
            <Icon id="i-pencil" size={26} />
          </div>
          <Mascot mood={state.mood} onClick={onPokeMascot} label="吉祥物星仔，一只圆滚滚的小狐狸" />
        </div>
      </div>
    </section>
  );
}