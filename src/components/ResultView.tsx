/**
 * 结算页：探险证书。
 *
 * 星级、徽章、正确率全部来自 src/lib/scoring.ts，与单测用的是同一套函数，
 * 所以结算数字不会出现「页面算一套、测试算另一套」的情况。
 */
import { Icon, type IconId } from "./Icon.js";
import { accuracy, badgesFor, formatElapsed, spokenElapsed, starsFor } from "../lib/index.js";
import type { AnswerStats } from "../lib/answer-stats.js";
import type { GameState } from "../state/game-state.js";
import { TOTAL } from "../state/game-state.js";

interface ResultViewProps {
  state: GameState;
  elapsedMs: number;
  best: number;
  isRecord: boolean;
  /** 按 userId 从 IndexedDB 明细聚合的累计统计 */
  stats: AnswerStats;
  onAgain: () => void;
  onHome: () => void;
}

export function ResultView({ state, elapsedMs, best, isRecord, stats, onAgain, onHome }: ResultViewProps) {
  const stars = starsFor(state);
  const rate = accuracy(state);
  const badges = badgesFor(state, TOTAL);
  const weekMax = Math.max(1, ...stats.week.map((d) => d.answered));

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

            {/* 本机学习档案：按用户 id 存 IndexedDB，跨局累计 */}
            <div className="answer-stats" aria-label="本机学习统计">
              <div className="answer-stats-head">我的学习档案 <span>本机保存 · 按用户累计</span></div>
              <div className="answer-stats-grid">
                <div className="answer-stat">
                  <span className="stat-label">今日已答</span>
                  <span className="stat-num">{stats.todayAnswered}<i>题</i></span>
                </div>
                <div className="answer-stat">
                  <span className="stat-label">今日正确率</span>
                  <span className="stat-num">
                    {stats.todayAnswered > 0 ? stats.todayAccuracy : "—"}
                    {stats.todayAnswered > 0 ? <i>%</i> : null}
                  </span>
                </div>
                <div className="answer-stat">
                  <span className="stat-label">累计已答</span>
                  <span className="stat-num">{stats.totalAnswered}<i>题</i></span>
                </div>
                <div className="answer-stat answer-stat--week">
                  <span className="stat-label">最近 7 天</span>
                  <div className="week-chart">
                    <div className="week-bars">
                      {stats.week.map((d) => (
                        <span
                          key={d.key}
                          className={"week-bar" + (d.isToday ? " is-today" : "") + (d.answered ? "" : " is-empty")}
                          title={`${d.key}：${d.answered} 题`}
                          style={{ height: Math.max(12, Math.round((d.answered / weekMax) * 34)) + "px" }}
                        >
                          <i className="sr-only">{d.answered} 题</i>
                        </span>
                      ))}
                    </div>
                    <div className="week-days" aria-hidden="true">
                      {stats.week.map((d) => (
                        <span key={d.key} className={d.isToday ? "is-today" : ""}>
                          {["日", "一", "二", "三", "四", "五", "六"][new Date(d.key + "T00:00:00").getDay()]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
