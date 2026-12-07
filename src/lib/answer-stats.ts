/**
 * 答题明细的统计聚合（纯函数，可单测）。
 *
 * 输入是 IndexedDB 读出来的 AnswerRecord[]，输出首页/结果页要展示的指标：
 *   - 今日已答题数、今日正确率
 *   - 最近 7 天答题图表（每天答题数 / 答对数）
 *   - 累计答题数、累计正确率、连续打卡天数
 *
 * 不依赖任何浏览器 API：时间基准由参数传入，默认 new Date()。
 * 这样同一份代码既能跑在浏览器，也能在 Vitest 里用固定时间断言。
 */
import type { AnswerRecord } from "./answer-db.js";
import { dayKey } from "./progress.js";

export interface WeekDayStat {
  /** 本地日期键 YYYY-MM-DD */
  key: string;
  /** 当天答题数 */
  answered: number;
  /** 当天答对数 */
  correct: number;
  /** 是否今天 */
  isToday: boolean;
}

export interface AnswerStats {
  /** 今日已答题数 */
  todayAnswered: number;
  /** 今日答对数 */
  todayCorrect: number;
  /** 今日正确率（0~100 整数；没答过时为 0） */
  todayAccuracy: number;
  /** 最近 7 天，从最早到今天 */
  week: WeekDayStat[];
  /** 累计答题数 */
  totalAnswered: number;
  /** 累计答对数 */
  totalCorrect: number;
  /** 累计正确率（0~100 整数） */
  totalAccuracy: number;
  /** 到今天为止连续有答题记录的天数 */
  streak: number;
}

function shiftDay(base: Date, delta: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + delta);
  return d;
}

function percent(correct: number, answered: number): number {
  return answered > 0 ? Math.round((correct / answered) * 100) : 0;
}

/** 一条记录是否为「答对」——用严格相等，脏数据一律按错处理 */
function isCorrect(r: AnswerRecord): boolean {
  return r.result === "correct";
}

/**
 * 把答题明细聚合成展示用统计。
 * @param records 该用户的全部答题明细（顺序无所谓）
 * @param now     统计基准时间，默认当前时刻
 */
export function summarizeAnswers(records: AnswerRecord[], now: Date = new Date()): AnswerStats {
  const todayK = dayKey(now);
  const byDay = new Map<string, { answered: number; correct: number }>();
  let totalAnswered = 0;
  let totalCorrect = 0;

  for (const r of records) {
    // 防御：时间戳非法（NaN / 0 / 未来很远）的记录直接跳过，不污染图表
    if (!Number.isFinite(r.timestamp) || r.timestamp <= 0) continue;
    const k = dayKey(new Date(r.timestamp));
    const bucket = byDay.get(k) ?? { answered: 0, correct: 0 };
    bucket.answered += 1;
    if (isCorrect(r)) bucket.correct += 1;
    byDay.set(k, bucket);
    totalAnswered += 1;
    if (isCorrect(r)) totalCorrect += 1;
  }

  const today = byDay.get(todayK) ?? { answered: 0, correct: 0 };

  // 连续天数：今天有记录就从今天往回数，否则从昨天开始数
  let streak = 0;
  let cursor = today.answered ? now : shiftDay(now, -1);
  while (byDay.get(dayKey(cursor))?.answered) {
    streak += 1;
    cursor = shiftDay(cursor, -1);
    if (streak > 3650) break; // 防御：异常数据不至于死循环
  }

  const week: WeekDayStat[] = [];
  for (let i = 6; i >= 0; i--) {
    const k = dayKey(shiftDay(now, -i));
    const b = byDay.get(k) ?? { answered: 0, correct: 0 };
    week.push({ key: k, answered: b.answered, correct: b.correct, isToday: i === 0 });
  }

  return {
    todayAnswered: today.answered,
    todayCorrect: today.correct,
    todayAccuracy: percent(today.correct, today.answered),
    week,
    totalAnswered,
    totalCorrect,
    totalAccuracy: percent(totalCorrect, totalAnswered),
    streak,
  };
}

/** 空统计（加载中 / 存储不可用时的安全默认值） */
export function emptyAnswerStats(now: Date = new Date()): AnswerStats {
  return summarizeAnswers([], now);
}
