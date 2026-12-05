/**
 * 吉祥物「星仔」—— 一只圆滚滚的小狐狸。
 *
 * SVG 路径与原版 index.html 逐字一致，五张脸靠 `data-mood` 切换显示，
 * 所以这里不做任何路径计算，只把同一份图形按 mood 复用到不同容器。
 */
export type Mood = "idle" | "think" | "happy" | "sad" | "cheer";

const U = "http://www.w3.org/2000/svg";

interface MascotProps {
  mood: Mood;
  onClick?: () => void;
  className?: string;
  /** 原版 home 页与 play 页的 aria-label 不同 */
  label?: string;
}

/** 身体（不含脸）：耳朵、头部、肚子上的星星、腮红、手臂、尾巴 */
function Body() {
  return (
    <g
      stroke="#3A2A22"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M176 176c30-2 46-24 40-46-4-15-18-22-30-16 8 4 12 12 9 20-4 11-17 18-30 20z"
        fill="#FFC53D"
      />
      <path d="M62 78L54 26l40 30z" fill="#F05436" />
      <path d="M178 78l8-52-40 30z" fill="#F05436" />
      <path d="M68 66l-3-24 19 15z" fill="#FFDBD0" strokeWidth="3" />
      <path d="M172 66l3-24-19 15z" fill="#FFDBD0" strokeWidth="3" />
      <ellipse cx="120" cy="128" rx="80" ry="74" fill="#F05436" />
      <path
        d="M52 128c0-40 30-68 68-68s68 28 68 68c0 34-30 60-68 60s-68-26-68-60z"
        fill="#FFFCF5"
      />
      <path
        d="M120 150l7.5 15 16.5 2.4-12 11.6 2.9 16.5L120 187.7l-14.9 7.8 2.9-16.5-12-11.6 16.5-2.4z"
        fill="#FFC53D"
        strokeWidth="3.5"
      />
      <ellipse cx="76" cy="140" rx="12" ry="7" fill="#FFB3A0" stroke="none" />
      <ellipse cx="164" cy="140" rx="12" ry="7" fill="#FFB3A0" stroke="none" />
      <path d="M48 158c-12 2-18 12-16 22" fill="none" />
      <path d="M192 158c12 2 18 12 16 22" fill="none" />
    </g>
  );
}

const K = "#3A2A22";

/** 五张脸，类名与原版一致，靠 CSS 的 [data-mood] 规则控制显示 */
function Face({ mood }: { mood: Mood }) {
  const show = `face face-${mood}`;

  if (mood === "idle") {
    return (
      <g className={show}>
        <g className="eye-blink" fill={K}>
          <ellipse cx="95" cy="118" rx="6.5" ry="8.5" />
          <ellipse cx="145" cy="118" rx="6.5" ry="8.5" />
        </g>
        <path
          d="M111 139q9 9 18 0"
          fill="none"
          stroke={K}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>
    );
  }
  if (mood === "think") {
    return (
      <g className={show}>
        <g fill={K}>
          <ellipse cx="95" cy="118" rx="6.5" ry="8.5" />
          <ellipse cx="145" cy="118" rx="6.5" ry="8.5" />
        </g>
        <path
          d="M109 141h20"
          fill="none"
          stroke={K}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="176" cy="66" r="7" fill="#FFFCF5" stroke={K} strokeWidth="3" />
        <circle cx="192" cy="50" r="4" fill="#FFFCF5" stroke={K} strokeWidth="2.5" />
      </g>
    );
  }
  if (mood === "happy") {
    return (
      <g className={show}>
        <path
          d="M86 120q9-12 18 0M136 120q9-12 18 0"
          fill="none"
          stroke={K}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M106 136q14 18 28 0z"
          fill="#F05436"
          stroke={K}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M74 92l-8-8M166 92l8-8" stroke={K} strokeWidth="4" strokeLinecap="round" />
      </g>
    );
  }
  if (mood === "sad") {
    return (
      <g className={show}>
        <path
          d="M87 126q8 8 17 0M136 126q8 8 17 0"
          fill="none"
          stroke={K}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M110 148q10-10 20 0"
          fill="none"
          stroke={K}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M150 130q6 10 0 14"
          fill="none"
          stroke="#2E96C4"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    );
  }
  return (
    <g className={show}>
      <path
        d="M86 120q9-12 18 0M136 120q9-12 18 0"
        fill="none"
        stroke={K}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M104 134q16 22 32 0z"
        fill="#F05436"
        stroke={K}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M62 96l-12-10M178 96l12-10" stroke="#FFC53D" strokeWidth="5" strokeLinecap="round" />
      <path d="M74 92l-8-8M166 92l8-8" stroke={K} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

/** 只渲染当前 mood 的那一张脸（原版是 5 张都在 DOM 里、用 CSS 切换） */
export function Mascot({ mood, onClick, className = "", label }: MascotProps) {
  const cls = ["mascot", className].filter(Boolean).join(" ");
  return (
    <div
      className={cls}
      data-mood={mood}
      role="img"
      aria-label={label ?? "吉祥物星仔"}
      onClick={onClick}
      style={onClick ? { cursor: "pointer" } : undefined}
    >
      <svg viewBox="0 0 240 240" xmlns={U}>
        <Body />
        <Face mood={mood} />
      </svg>
    </div>
  );
}
