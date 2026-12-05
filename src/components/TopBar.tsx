/**
 * 顶栏：品牌 + 最高分 + 静音开关。
 */
import { Icon } from "./Icon.js";

interface TopBarProps {
  best: number;
  muted: boolean;
  onToggleMute: () => void;
}

export function TopBar({ best, muted, onToggleMute }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">
          <Icon id="i-star" solid size={22} />
        </div>
        <div>
          星仔答题大冒险<small>KNOWLEDGE QUEST CLUB</small>
        </div>
      </div>
      <div className="topbar-right">
        <div className="chip-best">
          <Icon id="i-trophy" style={{ color: "var(--coral)" }} />
          最高分 <b id="bestTop">{best.toLocaleString("en-US")}</b>
        </div>
        <button
          className="icon-btn"
          id="muteBtn"
          aria-label={muted ? "开启音效" : "关闭音效"}
          title="开关音效"
          onClick={onToggleMute}
        >
          <Icon id={muted ? "i-mute" : "i-volume"} />
        </button>
      </div>
    </header>
  );
}
