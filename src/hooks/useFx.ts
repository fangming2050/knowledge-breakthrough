/**
 * 特效层：粒子爆发 / 飘分 / 彩带。
 *
 * 原版是直接 appendChild 到 #fx-layer 再靠 animationend 自删。
 * 这里改成 React 渲染的列表：每个特效带 id，动画结束回调里从 state 移除，
 * 好处是卸载干净、不会残留孤立的 DOM 节点。
 */
import { useCallback, useRef, useState } from "react";

const COLORS = ["#F05436", "#FFC53D", "#2E96C4", "#279A64", "#7B5BC4"];

interface Particle {
  id: number;
  kind: "particle";
  x: number;
  y: number;
  dx: number;
  dy: number;
  rot: number;
  dur: number;
  color: string;
  shape: "dot" | "bar" | "square";
}

interface FloatScore {
  id: number;
  kind: "score";
  x: number;
  y: number;
  text: string;
}

interface Confetti {
  id: number;
  kind: "confetti";
  left: number;
  color: string;
  dur: number;
  delay: number;
  round: boolean;
}

export type FxItem = Particle | FloatScore | Confetti;

const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useFx() {
  const [items, setItems] = useState<FxItem[]>([]);
  const idRef = useRef(0);
  const next = () => ++idRef.current;

  const remove = useCallback((id: number) => {
    setItems((list) => list.filter((i) => i.id !== id));
  }, []);

  /** 答对时的粒子爆发 */
  const burst = useCallback((x: number, y: number, n = 18) => {
    if (reduceMotion()) return;
    const list: Particle[] = [];
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n + Math.random() * 0.5;
      const dist = 70 + Math.random() * 130;
      list.push({
        id: next(),
        kind: "particle",
        x,
        y,
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist,
        rot: Math.random() * 720 - 360,
        dur: 700 + Math.random() * 500,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
        shape: i % 3 === 0 ? "dot" : i % 3 === 1 ? "bar" : "square",
      });
    }
    setItems((prev) => [...prev, ...list]);
  }, []);

  /** 飘分 */
  const floatScore = useCallback((text: string, x: number, y: number) => {
    const id = next();
    setItems((prev) => [...prev, { id, kind: "score", x, y, text }]);
  }, []);

  /** 结算彩带 */
  const confettiRain = useCallback(() => {
    if (reduceMotion()) return;
    const list: Confetti[] = [];
    for (let i = 0; i < 70; i++) {
      list.push({
        id: next(),
        kind: "confetti",
        left: Math.random() * 100,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
        dur: 2.4 + Math.random() * 2.2,
        delay: Math.random() * 0.9,
        round: i % 2 === 0,
      });
    }
    setItems((prev) => [...prev, ...list]);
  }, []);

  const clear = useCallback(() => setItems([]), []);

  return { items, burst, floatScore, confettiRain, clear, remove };
}
