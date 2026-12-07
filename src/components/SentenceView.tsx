/**
 * 英语句子跟读（实验版）。
 *
 * 不进答题/计分流程：这一页只做一件事——把词卡「点小喇叭听发音」的做法
 * 扩展到整句，提供正常 / 慢速两档，让孩子听清语调再跟读。
 * 键盘 R 重听，左右方向键换句。
 */
import { useCallback, useEffect, useState } from "react";
import { Icon } from "./Icon.js";
import type { SpeakResult } from "../hooks/useSpeech.js";
import type { Sentence } from "../lib/types.js";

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

export function SentenceView({ sentences, speak, onStop, speaking, onBack }: SentenceViewProps) {
  const [index, setIndex] = useState(0);
  const [showCn, setShowCn] = useState(false);
  const [slow, setSlow] = useState(false);
  const [status, setStatus] = useState("");

  const current = sentences[index];
  const hasPrev = index > 0;
  const hasNext = index < sentences.length - 1;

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
      if (next < 0 || next >= sentences.length || next === index) return;
      onStop();
      setIndex(next);
      setShowCn(false);
      setStatus("");
    },
    [index, onStop, sentences.length],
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

  if (!current) {
    return (
      <section className="view view-home sent-view">
        <div className="wrap">
          <p className="sent-empty">句库还没准备好，请稍后再来～</p>
          <button className="sent-back" type="button" onClick={onBack}>返回玩法</button>
        </div>
      </section>
    );
  }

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

        <div className="sent-card">
          <div className="tape" aria-hidden="true" />
          <div className="q-meta">
            <span className="tag tag--subject">英语 · 句子跟读</span>
            <span className="tag tag--num">
              {index + 1} / {sentences.length}
            </span>
            <span className="tag tag--fast">实验句库</span>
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
      </div>
    </section>
  );
}
