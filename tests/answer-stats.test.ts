import { describe, expect, it } from "vitest";
import { summarizeAnswers } from "../src/lib/answer-stats.js";
import type { AnswerRecord } from "../src/lib/answer-db.js";

/** 造一条记录：日期用本地时区，避开 UTC 跨天错位 */
function rec(day: string, result: "correct" | "wrong", time = "12:00:00", score = 100): AnswerRecord {
  return {
    answerId: "a",
    userId: "u",
    subject: "语文",
    topic: "all",
    result,
    durationMs: 3000,
    score,
    timestamp: new Date(`${day}T${time}`).getTime(),
  };
}

describe("summarizeAnswers", () => {
  const now = new Date("2026-12-07T20:00:00");

  it("空数据全部为 0，且仍给出最近 7 天骨架", () => {
    const s = summarizeAnswers([], now);
    expect(s.todayAnswered).toBe(0);
    expect(s.todayAccuracy).toBe(0);
    expect(s.totalAnswered).toBe(0);
    expect(s.week).toHaveLength(7);
    expect(s.week[6]!.isToday).toBe(true);
    expect(s.week.every((d) => d.answered === 0)).toBe(true);
  });

  it("今日已答 / 正确率按当天记录算", () => {
    const s = summarizeAnswers(
      [rec("2026-12-07", "correct"), rec("2026-12-07", "wrong", "13:00:00", 0), rec("2026-12-06", "correct")],
      now,
    );
    expect(s.todayAnswered).toBe(2);
    expect(s.todayCorrect).toBe(1);
    expect(s.todayAccuracy).toBe(50);
    expect(s.totalAnswered).toBe(3);
    expect(s.totalCorrect).toBe(2);
    expect(s.totalAccuracy).toBe(67);
  });

  it("最近 7 天图表从最早到今天，含每天答对数", () => {
    const s = summarizeAnswers(
      [
        rec("2026-12-07", "correct"),
        rec("2026-12-07", "correct", "13:00:00"),
        rec("2026-12-05", "wrong", "12:00:00", 0),
      ],
      now,
    );
    expect(s.week.map((d) => d.key)).toEqual([
      "2026-12-01",
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
      "2026-12-07",
    ]);
    expect(s.week[4]!.answered).toBe(1);
    expect(s.week[4]!.correct).toBe(0);
    expect(s.week[6]!.answered).toBe(2);
    expect(s.week[6]!.correct).toBe(2);
  });

  it("连续打卡：今天没答则从昨天往前数", () => {
    const s = summarizeAnswers(
      [rec("2026-12-06", "correct"), rec("2026-12-05", "correct"), rec("2026-12-03", "correct")],
      now,
    );
    expect(s.streak).toBe(2); // 12-06 + 12-05，12-04 断开
  });

  it("连续打卡：今天有答则把今天算进去", () => {
    const s = summarizeAnswers(
      [rec("2026-12-07", "correct"), rec("2026-12-06", "correct")],
      now,
    );
    expect(s.streak).toBe(2);
  });

  it("非法时间戳被跳过，不污染统计", () => {
    const bad = { ...rec("2026-12-07", "correct"), timestamp: Number.NaN };
    const s = summarizeAnswers([bad, rec("2026-12-07", "correct")], now);
    expect(s.todayAnswered).toBe(1);
  });
});
