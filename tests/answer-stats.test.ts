import { describe, expect, it } from "vitest";
import { groupRounds, roundsForDay, summarizeAnswers } from "../src/lib/answer-stats.js";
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

describe("groupRounds / roundsForDay", () => {
  /** 造一条带 roundId 的记录，时间用当天不同分钟 */
  function inRound(roundId: string, minute: number, result: "correct" | "wrong", subject = "语文"): AnswerRecord {
    return {
      ...rec("2026-12-07", result, `12:${String(minute).padStart(2, "0")}:00`),
      roundId,
      subject,
      durationMs: 3000,
    };
  }

  it("同一局的多道题聚成一条，正确数 / 总数 / 耗时 / 完成时间正确", () => {
    const rounds = groupRounds([
      inRound("r1", 1, "correct"),
      inRound("r1", 2, "wrong"),
      inRound("r1", 3, "correct"),
    ]);
    expect(rounds).toHaveLength(1);
    expect(rounds[0]).toMatchObject({ roundId: "r1", subject: "语文", correct: 2, total: 3, durationMs: 9000 });
    expect(rounds[0]!.completedAt).toBe(new Date("2026-12-07T12:03:00").getTime());
  });

  it("两局分开聚合，按完成时间从新到旧", () => {
    const rounds = groupRounds([
      inRound("r1", 1, "correct"),
      inRound("r2", 20, "wrong"),
      inRound("r1", 2, "correct"),
    ]);
    expect(rounds).toHaveLength(2);
    expect(rounds[0]!.roundId).toBe("r2");
    expect(rounds[1]!.roundId).toBe("r1");
    expect(rounds[1]!.correct).toBe(2);
  });

  it("历史无 roundId 的记录：时间邻近且同学科同专题合并成一局", () => {
    const rounds = groupRounds([
      rec("2026-12-07", "correct", "12:00:00"),
      rec("2026-12-07", "wrong", "12:01:00", 0),
    ]);
    expect(rounds).toHaveLength(1);
    expect(rounds[0]!.total).toBe(2);
    expect(rounds[0]!.correct).toBe(1);
  });

  it("历史无 roundId 的记录：间隔超过 30 分钟或学科不同则切局", () => {
    const rounds = groupRounds([
      rec("2026-12-07", "correct", "12:00:00"),
      rec("2026-12-07", "correct", "13:00:00"),
      { ...rec("2026-12-07", "correct", "13:01:00"), subject: "数学" },
    ]);
    expect(rounds).toHaveLength(3);
  });

  it("roundsForDay 只取指定日期的局", () => {
    const rows = [
      inRound("r1", 1, "correct"),
      { ...inRound("r2", 2, "correct"), ...rec("2026-12-06", "correct") },
    ];
    expect(roundsForDay(rows, "2026-12-07")).toHaveLength(1);
    expect(roundsForDay(rows, "2026-12-06")).toHaveLength(1);
    expect(roundsForDay(rows, "2026-12-05")).toHaveLength(0);
  });
});
