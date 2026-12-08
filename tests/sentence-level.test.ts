/** 句子跟读「年级 + 册别」筛选规则的单测。 */
import { describe, expect, it } from "vitest";
import {
  filterSentences,
  gradeLabel,
  gradeOptions,
  hasSentences,
  termCounts,
} from "../src/lib/sentence-level.js";
import type { Sentence } from "../src/lib/types.js";

function s(id: string, grade: number | null, term: "上" | "下" | null): Sentence {
  return { id, en: id, cn: id, note: "", grade, term };
}

const BANK: Sentence[] = [
  s("g3a1", 3, "上"),
  s("g3a2", 3, "上"),
  s("g3b1", 3, "下"),
  s("g4a1", 4, "上"),
  s("general", null, null),
];

describe("gradeOptions", () => {
  it("升序去重且不收通用句", () => {
    expect(gradeOptions(BANK)).toEqual([3, 4]);
  });
});

describe("gradeLabel", () => {
  it("已收录年级给中文名，未收录的兜底", () => {
    expect(gradeLabel(3)).toBe("三年级");
    expect(gradeLabel(9)).toBe("9年级");
  });
});

describe("termCounts", () => {
  it("按年级统计册别", () => {
    expect(termCounts(BANK, 3)).toEqual({ 上: 2, 下: 1 });
    expect(termCounts(BANK, 4)).toEqual({ 上: 1, 下: 0 });
  });

  it("全部年级时累加所有年级", () => {
    expect(termCounts(BANK, "all")).toEqual({ 上: 3, 下: 1 });
  });
});

describe("filterSentences", () => {
  it("全选返回全部（含通用句）", () => {
    expect(filterSentences(BANK, "all", "all")).toHaveLength(5);
  });

  it("精确匹配年级 + 册别", () => {
    expect(filterSentences(BANK, 3, "上").map((x) => x.id)).toEqual(["g3a1", "g3a2"]);
    expect(filterSentences(BANK, 4, "上").map((x) => x.id)).toEqual(["g4a1"]);
  });

  it("通用句只在两个维度都为全部时出现", () => {
    expect(filterSentences(BANK, 3, "all").some((x) => x.id === "general")).toBe(false);
    expect(filterSentences(BANK, "all", "上").some((x) => x.id === "general")).toBe(false);
    expect(filterSentences(BANK, "all", "all").some((x) => x.id === "general")).toBe(true);
  });

  it("空组合返回空数组", () => {
    expect(filterSentences(BANK, 4, "下")).toEqual([]);
  });
});

describe("hasSentences", () => {
  it("有数据的组合为真，四下这种空组合为假", () => {
    expect(hasSentences(BANK, 3, "上")).toBe(true);
    expect(hasSentences(BANK, 4, "下")).toBe(false);
    expect(hasSentences(BANK, "all", "all")).toBe(true);
  });
});
