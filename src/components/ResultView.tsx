/**
 * 结算页：探险证书。
 *
 * 星级、徽章、正确率全部来自 src/lib/scoring.ts，与单测用的是同一套函数，
 * 所以结算数字不会出现「页面算一套、测试算另一套」的情况。
 */
import { Icon, type IconId } from "./Icon.js";
import { accuracy, badgesFor, formatElapsed, spokenElapsed, starsFor } from "../lib/index.js";
import type { GameState } from "../state/game-state.js";
import { TOTAL } from "../state/game-state.js";

interface ResultViewProps {
  state: GameState;
  elapsedMs: number;
  best: number;
  isRecord: boolean;
  onAgain: () => void;
  onHome: () => void;
}

export function ResultView({ state, elapsedMs, best, isRecord, onAgain, onHome }: ResultViewProps) {
  const stars = starsFor(state);
  const rate = accuracy(state);
  const badges = badgesFor(state, TOTAL);

  const title = stars === 3 ? "完美通关！" : stars === 2 ? "闯关成功！" : "闯关完成！";
  const sub =
    stars === 3
      ? "星仔惊呆了，这成绩太漂亮啦～"
      : stars === 2
        ? "很棒！再练一练就能拿三星啦～"
        : "每一次尝试都在变强，星仔给你盖章！";

  return (
    <section className="view view-result" aria-labelledby="resultTitle">
      <div className="result-wrap">
        <div className="cert">
          <div className="seal" aria-hidden="true">
            探险
            <br />
            认证
            <br />★ ★ ★
          </div>
          <div className="cert-inner">
            <div className="cert-kicker">KNOWLEDGE QUEST · 探险证书</div>
            <h2 id="resultTitle">{title}</h2>
            <p className="cert-sub" id="resultSub">
              {sub}
            </p>
            <div className="stars" id="stars" aria-label="星级评价">
              {[0, 1, 2].map((i) => (
                <span key={i} className={"s" + (i < stars ? "" : " off")}>
                  <Icon id="i-star" solid />
                </span>
              ))}
            </div>
            <div className="big-score" id="finalScore">
              {state.score.toLocaleString("en-US")}
            </div>
            <div className="big-score-label">本局总分 · TOTAL SCORE</div>
            <div className="stats">
              <div className="stat">
                <b id="statCorrect">
                  {state.correct}/{state.answered}
                </b>
                <span>答对题数</span>
              </div>
              <div className="stat">
                <b id="statCombo">x{state.maxCombo}</b>
                <span>最高连击</span>
              </div>
              <div className="stat">
                <b id="statTime" aria-label={spokenElapsed(elapsedMs)} title={spokenElapsed(elapsedMs)}>
                  {formatElapsed(elapsedMs)}
                </b>
                <span>闯关用时</span>
              </div>
              <div className="stat">
                <b id="statRate">{rate}%</b>
                <span>正确率</span>
              </div>
            </div>
            <div className="badges" id="badges" aria-label="获得的徽章">
              {badges.map((b, i) => (
                <span key={`${b.label}-${i}`} className="badge">
                  <i>
                    <Icon id={b.icon as IconId} size={17} />
                  </i>
                  {b.label}
                </span>
              ))}
            </div>
            <p className="best-line">
              历史最高分 <b id="bestFinal">{best.toLocaleString("en-US")}</b> 分
              <span id="recordTag">
                {isRecord ? <span className="new-record">新纪录！</span> : null}
              </span>
            </p>
            <div className="result-actions">
              <button className="btn btn--sun" id="againBtn" onClick={onAgain}>
                再玩一次 <Icon id="i-arrow" size={21} />
              </button>
              <button className="btn" id="homeBtn" onClick={onHome}>
                换个科目
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
