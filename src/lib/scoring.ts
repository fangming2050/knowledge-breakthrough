/**
 * 计分与对局结算的纯逻辑。
 *
 * 从原 index.html 的 choose() / finish() 里剥离出来的「不碰 DOM」的部分：
 * 分数、连击、星级、徽章。抽离后这部分可以单测，也方便以后换 React 时直接复用。
 */

/** 一题的基础分。 */
export const BASE_SCORE = 100;
/** 连击加成的上限（第 6 题起封顶）。 */
export const COMBO_BONUS_MAX = 100;
/** 每级连击加成。 */
export const COMBO_BONUS_STEP = 20;
/** 8 秒内作答的闪电奖励。 */
export const FAST_BONUS = 30;
/** 闪电奖励的时间窗（秒）。 */
export const FAST_WINDOW_SEC = 8;
/** 初始爱心数与道具数。 */
export const INITIAL_LIVES = 3;
export const INITIAL_HINTS = 2;
export const INITIAL_SKIPS = 1;

/** 动画/连击显示用的门槛：连击达到该值才显示连击徽标。 */
export const COMBO_DISPLAY_MIN = 2;

/** 答对时间窗判定。 */
export function isFast(seconds: number): boolean {
  return seconds <= FAST_WINDOW_SEC;
}

/**
 * 答对一题时的得分。
 * @param comboAfterThis 本题计入后的连击数（1 = 首次答对）
 */
export function scoreForAnswer(comboAfterThis: number, fast: boolean): number {
  const comboBonus = Math.min((Math.max(comboAfterThis, 1) - 1) * COMBO_BONUS_STEP, COMBO_BONUS_MAX);
  return BASE_SCORE + comboBonus + (fast ? FAST_BONUS : 0);
}

export interface RoundStats {
  score: number;
  correct: number;
  answered: number;
  maxCombo: number;
  lives: number;
  fastCount: number;
}

/** 正确率（0~100 整数）。 */
export function accuracy(stats: Pick<RoundStats, "correct" | "answered">): number {
  return stats.answered ? Math.round((stats.correct / stats.answered) * 100) : 0;
}

/**
 * 星级：90% 三星、70% 两星、其余一星；爱心耗尽最多两星。
 */
export function starsFor(stats: Pick<RoundStats, "correct" | "answered" | "lives">): number {
  const rate = accuracy(stats);
  let stars = rate >= 90 ? 3 : rate >= 70 ? 2 : 1;
  if (stats.lives <= 0) stars = Math.min(stars, 2);
  return stars;
}

export interface Badge {
  icon: string;
  label: string;
}

/** 结算徽章。 */
export function badgesFor(stats: RoundStats, total: number): Badge[] {
  const out: Badge[] = [];
  if (stats.correct === stats.answered && stats.answered >= total) out.push({ icon: "i-trophy", label: "满分学霸" });
  if (stats.maxCombo >= 5) out.push({ icon: "i-bolt", label: "连击达人" });
  if (stats.fastCount >= 4) out.push({ icon: "i-clock", label: "闪电快手" });
  if (stats.lives === INITIAL_LIVES) out.push({ icon: "i-heart", label: "毫发无伤" });
  out.push({ icon: "i-flag", label: "勇敢探险家" });
  return out;
}
