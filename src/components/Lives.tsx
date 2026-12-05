/**
 * 爱心与连击徽标。
 *
 * 爱心永远是 3 颗，失去的加 .lost 变灰缩小（保留占位，避免 HUD 抖动）。
 * 连击从 2 开始才显示（对应原版 COMBO_DISPLAY_MIN）。
 */
import { Icon } from "./Icon.js";
import { INITIAL_LIVES } from "../lib/index.js";

interface LivesProps {
  lives: number;
  /** 受伤时触发一次抖动动画 */
  hit?: boolean;
}

export function Lives({ lives, hit }: LivesProps) {
  return (
    <div className={["lives", hit ? "hit" : ""].filter(Boolean).join(" ")} id="lives" aria-label="剩余爱心">
      {Array.from({ length: INITIAL_LIVES }, (_, i) => (
        <span key={i} className={"life" + (i >= lives ? " lost" : "")}>
          <Icon id="i-heart" solid size={23} />
        </span>
      ))}
    </div>
  );
}

interface ComboProps {
  combo: number;
  min: number;
}

export function Combo({ combo, min }: ComboProps) {
  const on = combo >= min;
  return (
    <div className={"combo" + (on ? " on" : "")} id="combo">
      <Icon id="i-bolt" solid style={{ color: "var(--sun)" }} />
      <span id="comboVal">x{combo}</span>
    </div>
  );
}
