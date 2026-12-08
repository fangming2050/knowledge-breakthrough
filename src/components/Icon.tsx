/**
 * 内联 SVG 图标库。
 *
 * 原版把一堆 <symbol> 放在页面顶部的隐藏 <svg> 里，各处用 <use href="#i-xxx"/> 引用。
 * React 版保留这个做法：一次定义、随处复用，且不需要额外的图标字体或网络请求。
 */
import type { CSSProperties } from "react";

export type IconId =
  | "i-star"
  | "i-heart"
  | "i-bolt"
  | "i-check"
  | "i-cross"
  | "i-volume"
  | "i-mute"
  | "i-bulb"
  | "i-clock"
  | "i-trophy"
  | "i-flag"
  | "i-arrow"
  | "i-pencil"
  | "i-shuffle"
  | "i-eye"
  | "i-book"
  | "i-cards"
  | "i-search"
  | "i-grid"
  | "i-list"
  | "i-link";

/** 图标定义表：一次挂到页面里，供 <Icon> 引用 */
export function IconSprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <symbol id="i-star" viewBox="0 0 24 24">
          <path
            d="M12 2.4l2.95 6.02 6.65.96-4.8 4.68 1.13 6.62L12 17.55l-5.93 3.13 1.13-6.62-4.8-4.68 6.65-.96z"
            fill="currentColor"
            stroke="none"
          />
        </symbol>
        <symbol id="i-heart" viewBox="0 0 24 24">
          <path
            d="M12 20.5S3.5 15 3.5 9.2A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.5 2.8C20.5 15 12 20.5 12 20.5z"
            fill="currentColor"
            stroke="none"
          />
        </symbol>
        <symbol id="i-bolt" viewBox="0 0 24 24">
          <path
            d="M13.5 2.5L5 13.5h5.5L9.5 21.5 19 10.5h-5.5z"
            fill="currentColor"
            stroke="none"
          />
        </symbol>
        <symbol id="i-check" viewBox="0 0 24 24">
          <path d="M4.5 12.5l5 5 10-11" />
        </symbol>
        <symbol id="i-cross" viewBox="0 0 24 24">
          <path d="M6 6l12 12M18 6L6 18" />
        </symbol>
        <symbol id="i-volume" viewBox="0 0 24 24">
          <path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" />
        </symbol>
        <symbol id="i-mute" viewBox="0 0 24 24">
          <path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4zM16.5 9.5l5 5M21.5 9.5l-5 5" />
        </symbol>
        <symbol id="i-bulb" viewBox="0 0 24 24">
          <path d="M9 18h6M9.5 21h5M8 14.5a6.5 6.5 0 1 1 8 0c-.7.6-1 1.4-1 2.5H9c0-1.1-.3-1.9-1-2.5z" />
        </symbol>
        <symbol id="i-clock" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7v5.3l3.4 2" />
        </symbol>
        <symbol id="i-trophy" viewBox="0 0 24 24">
          <path d="M7 3.5h10v5a5 5 0 0 1-10 0zM7 5H4v2a3.5 3.5 0 0 0 3.5 3.5M17 5h3v2a3.5 3.5 0 0 1-3.5 3.5M12 13.5V17M8.5 20.5h7M9.5 17h5v3.5h-5z" />
        </symbol>
        <symbol id="i-flag" viewBox="0 0 24 24">
          <path d="M5.5 21V3.5M5.5 4.5h12l-2.5 4 2.5 4h-12" />
        </symbol>
        <symbol id="i-arrow" viewBox="0 0 24 24">
          <path d="M4 12h15M13 6l6 6-6 6" />
        </symbol>
        <symbol id="i-pencil" viewBox="0 0 24 24">
          <path d="M4 20l4.5-1 10-10-3.5-3.5-10 10zM14 6.5l3.5 3.5M16.5 4l3.5 3.5" />
        </symbol>
        <symbol id="i-shuffle" viewBox="0 0 24 24">
          <path d="M3.5 6.5h3c4 0 5 11 9 11h4M16.5 14.5l3 3-3 3M3.5 17.5h3c1.6 0 2.7-1.7 3.6-3.7M15 8.2c.7-1.1 1.5-1.7 2.5-1.7h4M16.5 3.5l3 3-3 3" />
        </symbol>
        <symbol id="i-eye" viewBox="0 0 24 24">
          <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" />
          <circle cx="12" cy="12" r="2.6" />
        </symbol>
        <symbol id="i-book" viewBox="0 0 24 24">
          <path d="M3.5 4.5h6a2.5 2.5 0 0 1 2.5 2.5V20a2.5 2.5 0 0 0-2.5-2.5h-6zM20.5 4.5h-6A2.5 2.5 0 0 0 12 7v13a2.5 2.5 0 0 1 2.5-2.5h6z" />
        </symbol>
        <symbol id="i-cards" viewBox="0 0 24 24">
          <rect x="3" y="5.5" width="12" height="14.5" rx="2" />
          <path d="M8 5.5V3.5h10.5A2.5 2.5 0 0 1 21 6v12.5" />
          <path d="M6.8 11h4.4M9 8.6v4.8" />
        </symbol>
        <symbol id="i-search" viewBox="0 0 24 24">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5L21 21" />
        </symbol>
        <symbol id="i-grid" viewBox="0 0 24 24">
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
        </symbol>
        <symbol id="i-list" viewBox="0 0 24 24">
          <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />
        </symbol>
        <symbol id="i-link" viewBox="0 0 24 24">
          <path d="M9 15l6-6M10.5 6.5l1.5-1.5a4 4 0 0 1 5.7 5.7L16 12M13.5 17.5L12 19a4 4 0 0 1-5.7-5.7L8 12" />
        </symbol>
      </defs>
    </svg>
  );
}

interface IconProps {
  id: IconId;
  /** 统一用 px，避免各处手写 style */
  size?: number;
  solid?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function Icon({ id, size, solid, className = "", style }: IconProps) {
  const cls = ["icon", solid ? "icon--solid" : "", className].filter(Boolean).join(" ");
  return (
    <svg className={cls} style={{ ...(size ? { width: size, height: size } : {}), ...style }}>
      <use href={`#${id}`} />
    </svg>
  );
}
