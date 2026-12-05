import { describe, expect, it } from "vitest";
import {
  BASE_SCORE,
  FAST_BONUS,
  INITIAL_LIVES,
  accuracy,
  badgesFor,
  isFast,
  scoreForAnswer,
  starsFor,
} from "../src/lib/scoring.js";

describe("isFast", () => {
  it("8 秒含边界算快", () => {
    expect(isFast(0)).toBe(true);
    expect(isFast(8)).toBe(true);
    expect(isFast(8.01)).toBe(false);
  });
});

describe("scoreForAnswer", () => {
  it("首题答对得基础分", () => {
    expect(scoreForAnswer(1, false)).toBe(BASE_SCORE);
  });

  it("连击每级 +20", () => {
    expect(scoreForAnswer(2, false)).toBe(BASE_SCORE + 20);
    expect(scoreForAnswer(3, false)).toBe(BASE_SCORE + 40);
  });

  it("连击加成封顶 +100", () => {
    expect(scoreForAnswer(6, false)).toBe(BASE_SCORE + 100);
    expect(scoreForAnswer(20, false)).toBe(BASE_SCORE + 100);
  });

  it("快答额外 +30", () => {
    expect(scoreForAnswer(1, true)).toBe(BASE_SCORE + FAST_BONUS);
  });

  it("comb0 传入也不会算出负加成", () => {
    expect(scoreForAnswer(0, false)).toBe(BASE_SCORE);
  });
});

describe("accuracy", () => {
  it("没作答时为 0，不产生 NaN", () => {
    expect(accuracy({ correct: 0, answered: 0 })).toBe(0);
  });

  it("四舍五入到整数百分比", () => {
    expect(accuracy({ correct: 7, answered: 10 })).toBe(70);
    expect(accuracy({ correct: 2, answered: 3 })).toBe(67);
  });
});

describe("starsFor", () => {
  it("90% 及以上三星", () => {
    expect(starsFor({ correct: 10, answered: 10, lives: 3 })).toBe(3);
    expect(starsFor({ correct: 9, answered: 10, lives: 1 })).toBe(3);
  });

  it("70%~89% 两星", () => {
    expect(starsFor({ correct: 7, answered: 10, lives: 3 })).toBe(2);
  });

  it("低于 70% 一星", () => {
    expect(starsFor({ correct: 6, answered: 10, lives: 3 })).toBe(1);
  });

  it("爱心耗尽最多两星", () => {
    expect(starsFor({ correct: 10, answered: 10, lives: 0 })).toBe(2);
  });
});

describe("badgesFor", () => {
  const base = {
    score: 1000,
    correct: 10,
    answered: 10,
    maxCombo: 10,
    lives: 3,
    fastCount: 10,
  };

  it("满条件时拿到 4 个成就徽章 + 1 个固定徽章", () => {
    const badges = badgesFor(base, 10);
    expect(badges.map((b) => b.label)).toEqual(["满分学霸", "连击达人", "闪电快手", "毫发无伤", "勇敢探险家"]);
  });

  it("「勇敢探险家」永远存在", () => {
    const minimal = { score: 0, correct: 0, answered: 3, maxCombo: 0, lives: 0, fastCount: 0 };
    expect(badgesFor(minimal, 10).map((b) => b.label)).toEqual(["勇敢探险家"]);
  });

  it("未打满全场不算满分学霸", () => {
    const partial = { ...base, correct: 3, answered: 3 };
    expect(badgesFor(partial, 10).some((b) => b.label === "满分学霸")).toBe(false);
  });

  it("失误过就不算毫发无伤", () => {
    const hurt = { ...base, lives: INITIAL_LIVES - 1 };
    expect(badgesFor(hurt, 10).some((b) => b.label === "毫发无伤")).toBe(false);
  });
});
