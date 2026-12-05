/**
 * 答题反馈浮层。
 *
 * 原版设计的关键点（务必保持）：浮层是 position:absolute 盖在选项上方，
 * 不占文档流，这样答完不用下滑就能点「下一题」。
 * 高度靠父组件量出选项区实际高度后传进来，不能用百分比。
 */
import { Icon } from "./Icon.js";
import type { KbNode } from "../lib/types.js";

interface FeedbackProps {
  ok: boolean;
  title: string;
  wordText: string;
  showWord: boolean;
  /** tip 是可信 HTML 片段，已在上游转义 */
  tipHtml: string;
  kbNodes: KbNode[];
  onOpenKb: (id: string) => void;
  onNext: () => void;
  isLast: boolean;
  /** 铺满选项区的高度（px） */
  minHeight: number;
}

export function FeedbackLayer({
  ok,
  title,
  wordText,
  showWord,
  tipHtml,
  kbNodes,
  onOpenKb,
  onNext,
  isLast,
  minHeight,
}: FeedbackProps) {
  return (
    <div
      className={"feedback " + (ok ? "ok" : "no")}
      id="feedback"
      aria-live="polite"
      style={{ minHeight: minHeight ? `${minHeight}px` : undefined }}
    >
      <div className="fb-icon" id="fbIcon">
        {ok ? "✓" : "✗"}
      </div>
      <div className="fb-body">
        <p className="fb-title" id="fbTitle">
          {title}
        </p>
        {showWord ? (
          <p className="fb-word" id="fbWord" style={{ whiteSpace: "pre-line" }}>
            {wordText}
          </p>
        ) : null}
        <p className="fb-tip" id="fbTip" dangerouslySetInnerHTML={{ __html: tipHtml }} />
        {kbNodes.length ? (
          <div className="fb-kb" id="fbKb">
            <span className="fb-kb-label">延伸阅读：</span>
            {kbNodes.map((n) => (
              <button key={n.id} className="kb-chip" onClick={() => onOpenKb(n.id)}>
                {n.title}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <button className="btn btn--sm btn--mint fb-next" id="nextBtn" onClick={onNext}>
        {isLast ? "看看成绩 " : "下一题 "}
        <Icon id="i-arrow" size={18} />
      </button>
    </div>
  );
}
