/**
 * 英文朗读：浏览器原生 Web Speech API。
 *
 * 词卡读单词、句子跟读读整句都走这里，区别只在 rate：
 * 单词沿用 0.9，整句可传入更慢的语速给孩子跟读。
 *
 * 原版踩过的坑这里原样保留：
 *   - 只写 u.lang="en-US" 不够，中文系统会拿中文引擎逐字母拼读 → 必须显式挑 voice
 *   - voices 列表异步加载，要监听 voiceschanged 再挑一次
 *   - 词条里的 ... / sb. / sth. 先转成能读的英文，否则会念 "dot dot dot"、"S B"
 *   - Chrome 在 cancel() 后同一帧 speak() 有时静音 → 延到下一帧
 */
import { useCallback, useEffect, useRef, useState } from "react";

/** 朗读结果；调用方据此给静音 / 无语音的提示 */
export type SpeakResult = "ok" | "muted" | "unsupported" | "no-voice";

const NOVELTY =
  /compact|eloquence|novelty|bad news|good news|bahh|albert|zarvox|trinoids|whisper|cellos|deranged|bubbles/;
const NATURAL =
  /natural|premium|enhanced|neural|siri|google|microsoft|samantha|alex|daniel|karen|aria|zira|allison|ava|susan/;

/** 英文语音打分，越高越适合念教材单词 */
function enVoiceScore(v: SpeechSynthesisVoice): number {
  const name = (v.name || "").toLowerCase();
  const lang = (v.lang || "").toLowerCase().replace("_", "-");
  if (!/^en(-|$)/.test(lang)) return -1;
  let s = 25;
  if (lang === "en-us") s += 45;
  else if (lang === "en-gb") s += 20;
  if (v.localService) s += 15;
  if (NATURAL.test(name)) s += 40;
  if (NOVELTY.test(name)) s -= 80;
  return s;
}

/** 把词条转成能念的英文 */
function spokenText(raw: string): string {
  let s = String(raw || "").trim();
  s = s.replace(/\bsb\./gi, "somebody").replace(/\bsth\./gi, "something");
  s = s.replace(/\.{2,}|…/g, " ");
  s = s.replace(/[“”"~*#|\/\\_]/g, " ");
  s = s.replace(/\s+/g, " ").replace(/\s+([,.!?;:])/g, "$1").trim();
  return s || String(raw || "").trim();
}

export function useSpeech() {
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const warnedRef = useRef(false);
  const seqRef = useRef(0);

  const refresh = useCallback(() => {
    if (!("speechSynthesis" in window)) return;
    let list: SpeechSynthesisVoice[] = [];
    try {
      list = (speechSynthesis.getVoices() || []).filter((v) => enVoiceScore(v) >= 0);
    } catch {
      /* 某些浏览器拿不到列表，退回默认 */
    }
    if (!list.length) {
      setVoice(null);
      return;
    }
    const best = list.reduce((a, b) => (enVoiceScore(b) > enVoiceScore(a) ? b : a), list[0]!);
    setVoice(best);
  }, []);

  useEffect(() => {
    refresh();
    try {
      if (typeof speechSynthesis.addEventListener === "function") {
        speechSynthesis.addEventListener("voiceschanged", refresh);
        return () => speechSynthesis.removeEventListener("voiceschanged", refresh);
      }
      speechSynthesis.onvoiceschanged = refresh;
      return () => {
        speechSynthesis.onvoiceschanged = null;
      };
    } catch {
      return;
    }
  }, [refresh]);

  const stop = useCallback(() => {
    seqRef.current++;
    try {
      if ("speechSynthesis" in window) speechSynthesis.cancel();
    } catch {
      /* noop */
    }
    setSpeaking(false);
  }, []);

  /**
   * 朗读一段英文：单词用默认 0.9，整句跟读可传更慢的 rate。
   * 句尾的 ? . ! 原样保留，语音引擎会据此处理语调。
   */
  const speak = useCallback(
    (raw: string, muted: boolean, rate = 0.9): SpeakResult => {
      if (!raw) return "unsupported";
      if (muted) return "muted";
      if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
        return "unsupported";
      }
      if (!voice && !warnedRef.current) {
        warnedRef.current = true;
        return "no-voice";
      }
      try {
        speechSynthesis.cancel();
        if (speechSynthesis.paused) speechSynthesis.resume();
        const u = new SpeechSynthesisUtterance(spokenText(raw));
        if (voice) {
          u.voice = voice;
          u.lang = voice.lang || "en-US";
        } else {
          u.lang = "en-US";
        }
        // 别让调用方传进来的极端值把语音引擎搞坏（Chrome 建议 0.1~10，给孩子用 0.5~1.2 足够）
        u.rate = Math.min(1.2, Math.max(0.4, rate));
        u.pitch = 1;
        u.volume = 1;
        const seq = ++seqRef.current;
        u.onstart = () => {
          if (seq === seqRef.current) setSpeaking(true);
        };
        u.onend = u.onerror = () => {
          if (seq === seqRef.current) setSpeaking(false);
        };
        setTimeout(() => {
          if (seq !== seqRef.current) return;
          try {
            speechSynthesis.speak(u);
          } catch {
            setSpeaking(false);
          }
        }, 60);
      } catch {
        return "unsupported";
      }
      return "ok";
    },
    [voice],
  );

  return { speak, stop, speaking, voice };
}
