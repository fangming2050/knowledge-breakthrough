/**
 * 当天做题记录弹窗。
 *
 * 由首页「最近 7 天」柱状图里点某一天触发，按局展示：
 *   学科 / 专题 / 正确·总题数 / 耗时 / 完成时间
 * 每页 10 条，可翻页；空数据、关闭方式（Esc / 点遮罩 / 关闭按钮）与知识卡册一致。
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { formatElapsed } from "../lib/utils.js";
import type { RoundRecord } from "../lib/answer-stats.js";

const PAGE_SIZE = 10;

interface DayRecordsModalProps {
  /** 日期键 YYYY-MM-DD */
  day: string;
  /** 该天的局记录（已按完成时间从新到旧） */
  rounds: RoundRecord[];
  onClose: () => void;
}

/** 无专题显示「-」；"all" / 空串都视作无专题 */
function topicLabel(topic: string): string {
  return !topic || topic === "all" ? "-" : topic;
}

/** 时间戳 → HH:MM（本地时区） */
function timeLabel(ts: number): string {
  const d = new Date(ts);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function DayRecordsModal({ day, rounds, onClose }: DayRecordsModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [page, setPage] = useState(0);

  const totalPages = Math.max(1, Math.ceil(rounds.length / PAGE_SIZE));
  // 记录数变化（写入新局）时把越界的页码收回来
  const safePage = Math.min(page, totalPages - 1);
  const slice = useMemo(
    () => rounds.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE),
    [rounds, safePage],
  );

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const [y, m, d] = day.split("-");
  const dayLabel = y && m && d ? `${Number(m)} 月 ${Number(d)} 日` : day;

  return (
    <div
      className="day-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="day-panel" role="dialog" aria-modal="true" aria-labelledby="dayModalTitle">
        <button ref={closeRef} className="day-close" aria-label="关闭当天记录" onClick={onClose}>
          ×
        </button>
        <div className="day-head">
          <span className="day-kicker">做题记录</span>
          <h3 id="dayModalTitle">{dayLabel}</h3>
          <p className="day-sub">
            共 <b>{rounds.length}</b> 局 · 每页 {PAGE_SIZE} 条
          </p>
        </div>

        {rounds.length === 0 ? (
          <div className="day-empty">
            <p>这一天还没有答题记录</p>
            <span>答完一局后，记录会自动出现在这里</span>
          </div>
        ) : (
          <>
            <div className="day-list" role="list">
              <div className="day-row day-row--head" aria-hidden="true">
                <span>学科</span>
                <span>专题</span>
                <span>正确/总题数</span>
                <span>耗时</span>
                <span>完成时间</span>
              </div>
              {slice.map((r) => (
                <div className="day-row" role="listitem" key={r.roundId}>
                  <span className="day-subject">{r.subject}</span>
                  <span className="day-topic">{topicLabel(r.topic)}</span>
                  <span className="day-count">
                    <b>{r.correct}</b>/{r.total}
                  </span>
                  <span className="day-time">{formatElapsed(r.durationMs)}</span>
                  <span className="day-finished">{timeLabel(r.completedAt)}</span>
                </div>
              ))}
            </div>

            {totalPages > 1 ? (
              <div className="day-pager" aria-label="记录分页">
                <button
                  type="button"
                  className="day-page-btn"
                  disabled={safePage === 0}
                  onClick={() => setPage(safePage - 1)}
                  aria-label="上一页"
                >
                  上一页
                </button>
                <span className="day-page-num" aria-live="polite">
                  {safePage + 1} / {totalPages}
                </span>
                <button
                  type="button"
                  className="day-page-btn"
                  disabled={safePage >= totalPages - 1}
                  onClick={() => setPage(safePage + 1)}
                  aria-label="下一页"
                >
                  下一页
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
