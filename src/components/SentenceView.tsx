/**
 * 英语句子跟读（实验版）。
 *
 * 不进答题/计分流程：这一页只做一件事——把词卡「点小喇叭听发音」的做法
 * 扩展到整句，提供正常 / 慢速两档，让孩子听清语调再跟读。
 * 键盘 R 重听，左右方向键换句。
 * 支持按「年级 + 上册/下册」筛选，切换时自动回到第一句。
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Icon } from "./Icon.js";
import type { SpeakResult } from "../hooks/useSpeech.js";
import type { Sentence } from "../lib/types.js";
import {
  filterSentences,
  gradeLabel,
  gradeOptions,
  hasSentences,
  termCounts,
  type GradeFilter,
  type TermFilter,
} from "../lib/sentence-level.js";

interface SentenceViewProps {
  sentences: readonly Sentence[];
  /** 复用词卡那条朗读通道；slow=true 时用更慢的语速读整句 */
  speak: (text: string, slow: boolean) => SpeakResult;
  onStop: () => void;
  speaking: boolean;
  onBack: () => void;
}

const SPEAK_TIP: Record<Exclude<SpeakResult, "ok">, string> = {
  muted: "音效已静音，先打开右上角的小喇叭～",
  "no-voice": "没找到英语语音，换 Chrome 试试～",
  unsupported: "这个浏览器不支持朗读～",
};

const TERMS: readonly TermFilter[] = ["all", "上", "下"];

export function SentenceView({ sentences, speak, onStop, speaking, onBack }: SentenceViewProps) {
  const [grade, setGrade] = useState<GradeFilter>("all");
  const [term, setTerm] = useState<TermFilter>("all");
  const [index, setIndex] = useState(0);
  const [showCn, setShowCn] = useState(false);
  const [slow, setSlow] = useState(false);
  const [status, setStatus] = useState("");

  const grades = useMemo(() => gradeOptions(sentences), [sentences]);
  const counts = useMemo(() => termCounts(sentences, grade), [sentences, grade]);
  const visible = useMemo(() => filterSentences(sentences, grade, term), [sentences, grade, term]);
  const current = visible[index];

  const hasPrev = index > 0;
  const hasNext = index < visible.length - 1;
  const filterName =
    grade === "all" ? "全部年级" : gradeLabel(grade);
  const termName = term === "all" ? "全册" : term + "册";

  const reset = useCallback(() => {
    onStop();
    setIndex(0);
    setShowCn(false);
    setStatus("");
  }, [onStop]);

  const pickGrade = useCallback(
    (g: GradeFilter) => {
      // 切的年级若没有当前册别（比如四下为空），自动退回全册，避免进入空页
      const nextTerm =
        g !== "all" && term !== "all" && !hasSentences(sentences, g, term) ? "all" : term;
      setGrade(g);
      setTerm(nextTerm);
      reset();
    },
    [reset, sentences, term],
  );

  const pickTerm = useCallback(
    (t: TermFilter) => {
      if (!hasSentences(sentences, grade, t)) return;
      setTerm(t);
      reset();
    },
    [grade, reset, sentences],
  );

  const doSpeak = useCallback(
    (asSlow: boolean) => {
      if (!current) return;
      setSlow(asSlow);
      const result = speak(current.en, asSlow);
      setStatus(result === "ok" ? (asSlow ? "慢速朗读中，跟着读一遍～" : "认真听，注意句尾的语调～") : SPEAK_TIP[result]);
    },
    [current, speak],
  );

  const goTo = useCallback(
    (next: number) => {
      if (next < 0 || next >= visible.length || next === index) return;
      onStop();
      setIndex(next);
      setShowCn(false);
      setStatus("");
    },
    [index, onStop, visible.length],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === "r") {
        e.preventDefault();
        doSpeak(slow);
      } else if (e.key === "ArrowLeft" && hasPrev) {
        e.preventDefault();
        goTo(index - 1);
      } else if (e.key === "ArrowRight" && hasNext) {
        e.preventDefault();
        goTo(index + 1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [doSpeak, goTo, hasNext, hasPrev, index, slow]);

  // 离开这一页时别让句子继续念
  useEffect(() => () => onStop(), [onStop]);

  return (
    <section className="view view-home sent-view" aria-labelledby="sentTitle">
      <div className="wrap">
        <div className="sent-head">
          <div>
            <div className="eyebrow">
              <Icon id="i-volume" solid style={{ color: "var(--sky)" }} /> 英语 · 句子跟读
            </div>
            <h1 className="sent-title" id="sentTitle">听一句，跟读一句</h1>
            <p>先听完整句子，再点「慢速跟读」一句一句跟着说。</p>
          </div>
          <button className="sent-back" type="button" onClick={onBack}>
            返回玩法
          </button>
        </div>

        <div className="sent-filter" role="group" aria-label="按年级和册别筛选句子">
          <div className="sent-filter-row">
            <span className="sent-filter-label">年级</span>
            <div className="sent-filter-pills">
              <button
                type="button"
                className="sent-pill"
                aria-pressed={grade === "all"}
                onClick={() => pickGrade("all")}
              >
                全部
              </button>
              {grades.map((g) => (
                <button
                  key={g}
                  type="button"
                  className="sent-pill"
                  aria-pressed={grade === g}
                  onClick={() => pickGrade(g)}
                >
                  {gradeLabel(g)}
                </button>
              ))}
            </div>
          </div>
          <div className="sent-filter-row">
            <span className="sent-filter-label">册别</span>
            <div className="sent-filter-pills">
              {TERMS.map((t) => {
                const count = t === "all" ? undefined : counts[t];
                const disabled = !hasSentences(sentences, grade, t);
                return (
                  <button
                    key={t}
                    type="button"
                    className="sent-pill"
                    aria-pressed={term === t}
                    disabled={disabled}
                    onClick={() => pickTerm(t)}
                  >
                    {t === "all" ? "全册" : t + "册"}
                    {count !== undefined && count > 0 ? <i>{count}</i> : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {!current ? (
          <section className="sent-card">
            <p className="sent-empty">这个组合还没有句子，换个年级或册别试试～</p>
          </section>
        ) : (
          <div className="sent-card">
            <div className="tape" aria-hidden="true" />
            <div className="q-meta">
              <span className="tag tag--subject">英语 · 句子跟读</span>
              <span className="tag tag--num">
                {index + 1} / {visible.length}
              </span>
              <span className="tag tag--fast">{filterName} · {termName}</span>
            </div>

            <p className="sent-en" id="sentEn">{current.en}</p>

            <div className="sent-actions">
              <button
                className={"sent-speak" + (speaking && !slow ? " speaking" : "")}
                type="button"
                onClick={() => doSpeak(false)}
              >
                <Icon id="i-volume" size={17} />
                听句子
              </button>
              <button
                className={"sent-speak sent-speak--slow" + (speaking && slow ? " speaking" : "")}
                type="button"
                onClick={() => doSpeak(true)}
              >
                <Icon id="i-bolt" solid size={15} />
                慢速跟读
              </button>
              <button className="sent-toggle" type="button" onClick={() => setShowCn((v) => !v)}>
                {showCn ? "隐藏中文" : "看中文"}
              </button>
            </div>

            {showCn ? (
              <p className="sent-cn" id="sentCn">{current.cn}</p>
            ) : null}

            <p className="sent-note">小提示：{current.note}</p>
            <p className="sent-status" role="status" aria-live="polite">{status}</p>

            <div className="sent-nav">
              <button type="button" onClick={() => goTo(index - 1)} disabled={!hasPrev}>
                ← 上一句
              </button>
              <button type="button" onClick={() => goTo(index + 1)} disabled={!hasNext}>
                下一句 →
              </button>
            </div>
            <p className="sent-keys">
              按 <kbd>R</kbd> 重听 · <kbd>←</kbd> <kbd>→</kbd> 换句
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
