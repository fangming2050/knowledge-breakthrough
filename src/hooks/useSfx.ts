/**
 * 音效：Web Audio 合成，零音频文件。
 *
 * 与原版 tone() / sfx() 完全一致（同样的频率、时长、波形、音量），
 * 只是把 AudioContext 收进 hook 里，随组件生命周期释放。
 */
import { useCallback, useRef } from "react";

export type SfxKind = "click" | "correct" | "wrong" | "tool" | "finish";

export function useSfx(muted: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  const ac = useCallback((): AudioContext | null => {
    if (!ctxRef.current) {
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return null;
        ctxRef.current = new AC();
      } catch {
        return null;
      }
    }
    if (ctxRef.current.state === "suspended") void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const tone = useCallback(
    (freq: number, dur: number, type: OscillatorType = "sine", vol = 0.07, delay = 0) => {
      if (muted) return;
      const c = ac();
      if (!c) return;
      const t = c.currentTime + delay;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.03);
    },
    [ac, muted],
  );

  /** 组合音效 —— 参数与原版 sfx() 逐项对齐 */
  const sfx = useCallback(
    (kind: SfxKind, combo = 0) => {
      if (kind === "click") tone(520, 0.07, "square", 0.045);
      else if (kind === "correct") {
        tone(659, 0.12, "triangle", 0.08, 0);
        tone(880, 0.14, "triangle", 0.075, 0.085);
        tone(1175, 0.2, "triangle", 0.065, 0.17);
        if (combo >= 3) tone(1568, 0.14, "square", 0.035, 0.27);
      } else if (kind === "wrong") {
        tone(250, 0.18, "sine", 0.075, 0);
        tone(185, 0.26, "sine", 0.06, 0.11);
      } else if (kind === "tool") {
        tone(700, 0.08, "sine", 0.05);
        tone(940, 0.09, "sine", 0.04, 0.06);
      } else if (kind === "finish") {
        [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.28, "triangle", 0.07, i * 0.13));
      }
    },
    [tone],
  );

  /** 用户手势里调用一次，解锁音频 */
  const unlock = useCallback(() => {
    ac();
  }, [ac]);

  return { sfx, unlock };
}
