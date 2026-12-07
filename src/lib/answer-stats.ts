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

/* ==================== 按局的做题记录（弹窗用） ==================== */

/** 一条「局记录」：某一天里的一局答题，供弹窗列表展示 */
export interface RoundRecord {
  /** 局 id（历史数据无 roundId 时按时间邻近合成） */
  roundId: string;
  /** 学科 */
  subject: string;
  /** 专题；"all" 视作无专题 */
  topic: string;
  /** 答对题数 */
  correct: number;
  /** 本局总题数 */
  total: number;
  /** 本局累计答题耗时（毫秒） */
  durationMs: number;
  /** 本局完成时间（最后一题的时间戳） */
  completedAt: number;
}

/**
 * 把明细按局聚合成一条条做题记录。
 *
 * - 新数据有 roundId：严格按 roundId 分组，跨题、跨学科都不会串局。
 * - 历史数据没有 roundId：按「同一学科 + 同一专题 + 相邻两题间隔 ≤ 30 分钟」
 *   近似切局，避免把不同时间的答题混成一条；合成 id 形如 `legacy:{时间戳}`。
 *
 * 结果按完成时间从新到旧排序（最近的局排在最前）。
 */
export function groupRounds(records: AnswerRecord[]): RoundRecord[] {
  const valid = records
    .filter((r) => Number.isFinite(r.timestamp) && r.timestamp > 0)
    .slice()
    .sort((a, b) => a.timestamp - b.timestamp);

  // 有 roundId 的：按 id 收进 Map，位置不连续也不会拆成两组
  const byId = new Map<string, AnswerRecord[]>();
  // 无 roundId 的历史数据：按「同学科 + 同专题 + 相邻 ≤ 30 分钟」切局
  const legacy: { key: string; rows: AnswerRecord[] }[] = [];
  let currentLegacy: { key: string; rows: AnswerRecord[] } | null = null;

  for (const r of valid) {
    const explicit = typeof r.roundId === "string" && r.roundId.length > 0 ? r.roundId : null;
    if (explicit) {
      const bucket = byId.get(explicit) ?? [];
      bucket.push(r);
      byId.set(explicit, bucket);
      currentLegacy = null; // 遇到新数据，断开历史数据的连续段
      continue;
    }
    const last = currentLegacy?.rows[currentLegacy.rows.length - 1];
    const close =
      last !== undefined &&
      last.subject === r.subject &&
      last.topic === r.topic &&
      r.timestamp - last.timestamp <= 30 * 60 * 1000;
    if (close && currentLegacy) {
      currentLegacy.rows.push(r);
    } else {
      currentLegacy = { key: `legacy:${r.timestamp}`, rows: [r] };
      legacy.push(currentLegacy);
    }
  }

  const all: { id: string; rows: AnswerRecord[] }[] = [
    ...[...byId].map(([id, rows]) => ({ id, rows })),
    ...legacy.map((g) => ({ id: g.key, rows: g.rows })),
  ];

  return all
    .map((g) => {
      const first = g.rows[0]!;
      const last = g.rows[g.rows.length - 1]!;
      return {
        roundId: g.id,
        subject: first.subject,
        topic: first.topic,
        correct: g.rows.filter(isCorrect).length,
        total: g.rows.length,
        durationMs: g.rows.reduce((sum, r) => sum + Math.max(0, Number(r.durationMs) || 0), 0),
        completedAt: last.timestamp,
      };
    })
    .sort((a, b) => b.completedAt - a.completedAt);
}

/** 取某一天（本地日期键）的局记录，按完成时间从新到旧 */
export function roundsForDay(records: AnswerRecord[], day: string): RoundRecord[] {
  return groupRounds(records).filter((r) => dayKey(new Date(r.completedAt)) === day);
}
