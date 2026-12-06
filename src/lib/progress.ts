/**
 * 学习记录：按天累计答题数、正确数，用于工作台的「今日已答 / 正确率 / 连续天数」。
 *
 * 为什么单独存一份而不是从最高分推算：最高分只是一局的峰值，
 * 孩子想知道的是「今天做了多少」「坚持了几天」，这是跨局累计量。
 *
 * 全部走 localStorage，且 try 包住 —— file:// 下 localStorage 可能抛错。
 * 数据缺失时一律返回 0，绝不编造进度。
 */

const KEY = "star-quiz-daily";

/** 某一天的记录 */
export interface DayStat {
  /** 答题总数 */
  answered: number;
  /** 答对数 */
  correct: number;
}

export interface DailyLog {
  /** { "2026-12-06": { answered: 10, correct: 8 } } */
  days: Record<string, DayStat>;
  /** 历史最高连击 */
  maxCombo: number;
}

const EMPTY: DailyLog = { days: {}, maxCombo: 0 };

/** 本地日期键，按设备时区算，避免 UTC 跨天错位 */
export function dayKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function readLog(): DailyLog {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY, days: {} };
    const parsed = JSON.parse(raw) as Partial<DailyLog>;
    const days: Record<string, DayStat> = {};
    for (const [k, v] of Object.entries(parsed.days ?? {})) {
      const answered = Number((v as DayStat)?.answered);
      const correct = Number((v as DayStat)?.correct);
      if (Number.isFinite(answered) && Number.isFinite(correct) && answered >= 0) {
        days[k] = { answered: Math.max(0, Math.round(answered)), correct: Math.max(0, Math.round(correct)) };
      }
    }
    const maxCombo = Number(parsed.maxCombo);
    return { days, maxCombo: Number.isFinite(maxCombo) && maxCombo > 0 ? Math.round(maxCombo) : 0 };
  } catch {
    return { ...EMPTY, days: {} };
  }
}

function writeLog(log: DailyLog): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(log));
  } catch {
    /* 存不了就算了，不影响答题 */
  }
}

/** 记录一局的成绩。一局结束时调用一次。 */
export function recordRound(correct: number, answered: number, maxCombo: number): void {
  if (!answered) return;
  const log = readLog();
  const key = dayKey();
  const today = log.days[key] ?? { answered: 0, correct: 0 };
  log.days[key] = {
    answered: today.answered + Math.max(0, answered),
    correct: today.correct + Math.max(0, Math.min(correct, answered)),
  };
  log.maxCombo = Math.max(log.maxCombo, Math.max(0, Math.round(maxCombo)));
  writeLog(log);
}

export interface Summary {
  todayAnswered: number;
  todayCorrect: number;
  /** 0~100 的整数百分比；没答过时为 0 */
  todayAccuracy: number;
  /** 到今天为止连续有记录的天数（今天没答则从昨天往前数） */
  streak: number;
  maxCombo: number;
  /** 最近 7 天，从最早到今天，用于画小柱状图 */
  week: { key: string; answered: number; isToday: boolean }[];
  /** 有记录的累计天数 */
  activeDays: number;
}

function shiftDay(base: Date, delta: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + delta);
  return d;
}

export function summarize(log: DailyLog = readLog()): Summary {
  const today = new Date();
  const todayStat = log.days[dayKey(today)] ?? { answered: 0, correct: 0 };
  const acc = todayStat.answered > 0 ? Math.round((todayStat.correct / todayStat.answered) * 100) : 0;

  // 连续天数：今天有记录就从今天往回数，否则从昨天开始数
  let streak = 0;
  let cursor = log.days[dayKey(today)]?.answered ? today : shiftDay(today, -1);
  while (log.days[dayKey(cursor)]?.answered) {
    streak++;
    cursor = shiftDay(cursor, -1);
    if (streak > 3650) break; // 防御：异常数据不至于死循环
  }

  const week: Summary["week"] = [];
  for (let i = 6; i >= 0; i--) {
    const d = shiftDay(today, -i);
    const k = dayKey(d);
    week.push({ key: k, answered: log.days[k]?.answered ?? 0, isToday: i === 0 });
  }

  return {
    todayAnswered: todayStat.answered,
    todayCorrect: todayStat.correct,
    todayAccuracy: acc,
    streak,
    maxCombo: log.maxCombo,
    week,
    activeDays: Object.values(log.days).filter((d) => d.answered > 0).length,
  };
}

export function clearLog(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
