/**
 * 难度徽章 —— 题卡难度等级（易 / 中 / 难）的唯一渲染入口。
 *
 * 颜色、形状、阴影等全部由 difficulty.css 里的 `.diff*` 承担，这里只负责：
 * 1. 兜底：数据源漏填 level 时按「易」渲染，不让题卡出现空白；
 * 2. 无障碍标签：读屏读「难度：中等」，而不是孤零零一个「中」。
 *
 * 难度从哪来：数据源作者手填 `level`（quiz-data/*.json、bank.ts、词库 JSON），
 * 由 normalize 收窄成 `Difficulty`，随 SourceQuestion → RunQuestion 一路传到
 * `q.difficulty`。想加新档位只需改 types.ts 的联合类型 + difficulty.css 的令牌。
 */
import type { Difficulty } from "../lib/types.js";

export type { Difficulty };
export { isDifficulty } from "../lib/types.js";

const META: Record<Difficulty, { label: string; a11y: string }> = {
  easy: { label: "易", a11y: "难度：简单" },
  mid: { label: "中", a11y: "难度：中等" },
  hard: { label: "难", a11y: "难度：困难" },
};

/** 数据源写错档位名时的兜底，与 utils.toDifficulty 的默认值一致 */
const FALLBACK: Difficulty = "easy";

interface DifficultyBadgeProps {
  /** 缺省 / 非法值都会渲染成「易」 */
  difficulty?: Difficulty | null;
  /** sm = 紧凑款，用于 HUD / 选项行等高密度区域 */
  size?: "md" | "sm";
  /** solid = 反白款，铺在深色或彩色背景上时使用 */
  variant?: "outline" | "solid";
  /** 是否朗读给读屏；默认 true。纯装饰时应传 false */
  announce?: boolean;
}

export function DifficultyBadge({
  difficulty,
  size = "md",
  variant = "outline",
  announce = true,
}: DifficultyBadgeProps) {
  const key: Difficulty = difficulty && difficulty in META ? difficulty : FALLBACK;
  const meta = META[key];
  const cls = [
    "diff",
    `diff--${key}`,
    size === "sm" ? "diff--sm" : "",
    variant === "solid" ? "diff--solid" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={cls}
      data-difficulty={key}
      title={meta.a11y}
      aria-label={announce ? meta.a11y : undefined}
      aria-hidden={announce ? undefined : true}
    >
      {meta.label}
    </span>
  );
}
