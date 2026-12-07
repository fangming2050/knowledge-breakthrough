/**
 * 答题页：HUD + 左侧星仔与道具 + 题卡（选项 + 反馈浮层）。
 *
 * 组件的职责是「把 state 渲染成 DOM」，所有规则判定都在 reducer 里。
 * 唯一保留的本地状态是选项区高度测量——这属于布局细节，不该进全局状态。
 */
import { useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./Icon.js";
import { Mascot } from "./Mascot.js";
import { ProgressNodes } from "./ProgressNodes.js";
import { Lives, Combo } from "./Lives.js";
import { OptionButton, type OptionState } from "./OptionButton.js";
import { WordCard } from "./WordCard.js";
import { FeedbackLayer } from "./FeedbackLayer.js";
import { DifficultyBadge } from "./DifficultyBadge.js";
import type { GameState } from "../state/game-state.js";
import { TOTAL } from "../state/game-state.js";
import { COMBO_DISPLAY_MIN } from "../lib/index.js";
import type { KbNode } from "../lib/types.js";

interface PlayViewProps {
  state: GameState;
  bubbleHtml: string;
  onChoose: (i: number) => void;
  onNext: () => void;
  onHint: () => void;
  onSkip: () => void;
  onSpeak: () => void;
  onOpenKb: (id: string) => void;
  onPokeMascot: () => void;
  speaking: boolean;
  wordDetail: string;
  feedbackTitle: string;
  feedbackTipHtml: string;
  kbNodes: KbNode[];
  /** 8 秒窗口已过：闪电标签切换成鼓励文案 */
  fastWindowOver: boolean;
  scorePulseKey: number;
  livesHit: boolean;
}

export function PlayView({
  state,
  bubbleHtml,
  onChoose,
  onNext,
  onHint,
  onSkip,
  onSpeak,
  onOpenKb,
  onPokeMascot,
  speaking,
  wordDetail,
  feedbackTitle,
  feedbackTipHtml,
  kbNodes,
  fastWindowOver,
  scorePulseKey,
  livesHit,
}: PlayViewProps) {
  const q = state.deck[state.index];
  const optionsRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fbRef = useRef<HTMLDivElement>(null);
  const [optionHeight, setOptionHeight] = useState(0);
  const [stageMin, setStageMin] = useState(0);

  const revealed = state.locked;
  const isWord = q?.type === "word" && !!q.word;
  const en2cn = q?.qmode !== "cn2en";
  const isLast = state.index >= TOTAL - 1 || state.lives <= 0;

  // 浮层是 absolute 铺在选项上：用实测高度保证它盖满，且选项区跟着长高。
  // 额外多留 16px，让浮层下沿与最后一排选项错开，避免两条边贴成一条线。
  useLayoutEffect(() => {
    if (!revealed) {
      setOptionHeight(0);
      setStageMin(0);
      return;
    }
    const h = optionsRef.current?.offsetHeight ?? 0;
    setOptionHeight(h);
    requestAnimationFrame(() => {
      // fbRef 只是包裹层，里面的 .feedback 是 absolute，包裹层高度永远是 0；
      // 必须量浮层本身，题卡才会跟着长高、底部留白不被吃掉。
      const fb = fbRef.current?.querySelector(".feedback");
      setStageMin(fb?.getBoundingClientRect().height ?? 0);
    });
  }, [revealed, state.index]);

  const optionState = (i: number): OptionState => {
    if (!q) return "idle";
    if (state.eliminated.includes(i) && !revealed) return "eliminated";
    if (!revealed) return "idle";
    if (i === q.answer) return "correct";
    if (i === state.lastChosen) return "wrong";
    return "dim";
  };

  return (
    <section className="view view-play" aria-labelledby="qText">
      <div className="play-wrap">
        <div className="hud" aria-label="游戏状态">
          <ProgressNodes total={TOTAL} states={state.nodeStates} current={state.index} />
          <div className={"stamp" + (scorePulseKey ? " pop" : "")} id="stamp" key={scorePulseKey}>
            <span>SCORE</span>
            <b id="scoreVal">{state.score.toLocaleString("en-US")}</b>
          </div>
          <Combo combo={state.combo} min={COMBO_DISPLAY_MIN} />
          <Lives lives={state.lives} hit={livesHit} />
        </div>

        <div className="play-grid">
          <aside className="side">
            <Mascot mood={state.mood} onClick={onPokeMascot} label="吉祥物星仔" />
            <div className="bubble" id="bubble" dangerouslySetInnerHTML={{ __html: bubbleHtml }} />
            <div className="tools">
              <p className="tools-title">探险道具</p>
              <button
                className="tool"
                id="hintBtn"
                onClick={onHint}
                disabled={state.hints <= 0 || state.locked}
              >
                <span>
                  <Icon id="i-eye" size={16} style={{ verticalAlign: "-3px", marginRight: 5 }} />
                  去掉一个错误答案
                </span>
                <em id="hintLeft">×{state.hints}</em>
              </button>
              <button
                className="tool"
                id="skipBtn"
                onClick={onSkip}
                disabled={state.skips <= 0 || state.locked}
              >
                <span>
                  <Icon id="i-shuffle" size={16} style={{ verticalAlign: "-3px", marginRight: 5 }} />
                  换一道题
                </span>
                <em id="skipLeft">×{state.skips}</em>
              </button>
            </div>
            <p className="keys">
              <kbd>1</kbd>~<kbd>4</kbd> 选答案 · <kbd>H</kbd> 提示
              <br />
              <kbd>S</kbd> 换题 · <kbd>Enter</kbd> 下一题
            </p>
          </aside>

          <div
            className={"quiz-card" + (isWord ? " is-word" : "")}
            id="quizCard"
            tabIndex={-1}
            key={state.index}
          >
            <div className="tape" aria-hidden="true" />
            <div className="q-meta">
              <span className="tag tag--subject" id="qSubject">
                {q?.s ?? ""}
              </span>
              <span className="tag tag--num" id="qNum">
                第 {state.index + 1} / {TOTAL} 关
              </span>
              <DifficultyBadge difficulty={q?.difficulty} />
              {fastWindowOver && !revealed ? (
                <span className="tag tag--fast chill" id="qFast">
                  慢慢想，稳一点更重要～
                </span>
              ) : (
                <span className="tag tag--fast" id="qFast">
                  <Icon id="i-bolt" solid size={13} />8 秒内作答 +30
                </span>
              )}
            </div>

            {isWord && q?.word ? (
              <WordCard
                word={q.word}
                qmode={q.qmode}
                revealed={revealed}
                onSpeak={onSpeak}
                speaking={speaking}
                detail={wordDetail}
                en2cn={en2cn}
              />
            ) : null}

            <h2 className="q-text" id="qText">
              {q?.q ?? "题目加载中…"}
            </h2>
            <div className="answer-stage" ref={stageRef} style={{ minHeight: stageMin || undefined }}>
              <div className="options" id="options" role="group" aria-label="答案选项" ref={optionsRef}>
                {q?.options.map((text, i) => (
                  <OptionButton
                    key={`${state.index}-${i}-${text}`}
                    index={i}
                    text={text}
                    state={optionState(i)}
                    reveal={revealed}
                    onClick={() => onChoose(i)}
                  />
                ))}
              </div>

              <div ref={fbRef}>
                {revealed ? (
                  <FeedbackLayer
                    ok={state.lastGain > 0}
                    title={feedbackTitle}
                    wordText={q?.type === "word" && q.word ? wordFeedback(q, wordDetail) : ""}
                    showWord={q?.type === "word"}
                    tipHtml={feedbackTipHtml}
                    kbNodes={kbNodes}
                    onOpenKb={onOpenKb}
                    onNext={onNext}
                    isLast={isLast}
                    minHeight={optionHeight ? optionHeight + 16 : 0}
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 词卡答完后在浮层里重复一遍完整词条（原文是 word + 音标 + 词性 + 释义 + 出处） */function wordFeedback(q: { word?: unknown }, detail: string): string {
  const w = q.word as
    | { word: string; phonetic: string; pos: string; meaning: string }
    | undefined;
  if (!w) return "";
  return [w.word, w.phonetic, w.pos].filter(Boolean).join("  ") + "\n" + w.meaning + "\n" + detail;
}
