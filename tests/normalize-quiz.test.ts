import { describe, expect, it } from "vitest";
import { normalizeQuiz } from "../src/lib/normalize-quiz.js";

/** 构造一道结构合法的题；id 缺省时真正不写这个字段 */
function q(id: string | undefined, extra: Record<string, unknown> = {}) {
  const base: Record<string, unknown> = { q: "题干" + (id ?? ""), o: ["a", "b", "c", "d"], a: 0 };
  if (id !== undefined) base["id"] = id;
  return { ...base, ...extra };
}

const wrap = (questions: unknown[]) => ({ version: 1, categories: [], questions });

describe("normalizeQuiz 的 id 处理（Excel 题库要求 id 稳定）", () => {
  it("带 id 的题目正常通过", () => {
    const data = normalizeQuiz(wrap([q("en_001"), q("en_002"), q("en_003"), q("en_004")]));
    expect(data.questions.map((x) => x.id)).toEqual(["en_001", "en_002", "en_003", "en_004"]);
  });

  it("缺 id 直接报错，不再静默补号（否则 Excel 里漏填 id 的题会悄悄混进题库）", () => {
    expect(() => normalizeQuiz(wrap([q("en_001"), q(undefined), q("en_003"), q("en_004")]))).toThrow(
      /缺 id/,
    );
  });

  it("id 为空串同样视为缺失并报错", () => {
    expect(() => normalizeQuiz(wrap([q("en_001"), q("  "), q("en_003"), q("en_004")]))).toThrow(
      /缺 id/,
    );
  });

  it("重复 id 仍然跳过（保留原有去重行为）", () => {
    const data = normalizeQuiz(
      wrap([q("en_001"), q("en_001"), q("en_002"), q("en_003"), q("en_004")]),
    );
    expect(data.questions.map((x) => x.id)).toEqual(["en_001", "en_002", "en_003", "en_004"]);
  });
});
