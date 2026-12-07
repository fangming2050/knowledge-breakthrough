import { describe, expect, it } from "vitest";
import { esc, pick, rand, shuffle, toDifficulty, type Rng } from "../src/lib/utils.js";

/** 线性同余伪随机，保证测试可复现。 */
function seeded(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

describe("esc", () => {
  it("转义全部五个 HTML 危险字符", () => {
    expect(esc(`<a href="x">'&'</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;",
    );
  });

  it("null / undefined 变成空串，数字正常转字符串", () => {
    expect(esc(null)).toBe("");
    expect(esc(undefined)).toBe("");
    expect(esc(0)).toBe("0");
  });

  it("不会重复转义已转义内容之外的普通文本", () => {
    expect(esc("守株待兔")).toBe("守株待兔");
  });
});

describe("shuffle", () => {
  it("不改动入参", () => {
    const input = [1, 2, 3, 4, 5];
    const copy = input.slice();
    shuffle(input, seeded(1));
    expect(input).toEqual(copy);
  });

  it("保持元素多重集合不变", () => {
    const input = Array.from({ length: 200 }, (_, i) => i);
    const out = shuffle(input, seeded(7));
    expect(out.length).toBe(input.length);
    expect(out.slice().sort((a, b) => a - b)).toEqual(input);
  });

  it("同一随机源下结果可复现", () => {
    const a = shuffle([1, 2, 3, 4, 5, 6, 7, 8], seeded(42));
    const b = shuffle([1, 2, 3, 4, 5, 6, 7, 8], seeded(42));
    expect(a).toEqual(b);
  });

  it("空数组与单元素安全", () => {
    expect(shuffle([], seeded(1))).toEqual([]);
    expect(shuffle(["x"], seeded(1))).toEqual(["x"]);
  });
});

describe("rand / pick", () => {
  it("rand 始终落在 [0, max)", () => {
    const rng = seeded(3);
    for (let i = 0; i < 500; i++) {
      const v = rand(7, rng);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(7);
      expect(Number.isInteger(v)).toBe(true);
    }
  });

  it("pick 对空数组返回 undefined，不抛错", () => {
    expect(pick([])).toBeUndefined();
  });

  it("pick 只返回数组内元素", () => {
    const rng = seeded(11);
    const arr = ["a", "b", "c"];
    for (let i = 0; i < 100; i++) expect(arr).toContain(pick(arr, rng));
  });
});

describe("toDifficulty（数据源手填 level 的收窄）", () => {
  it("认三种写法：英文 / 中文 / 数字", () => {
    for (const v of ["easy", "EASY", " easy ", "易", "1"]) expect(toDifficulty(v)).toBe("easy");
    for (const v of ["mid", "medium", "MID", "中", "2"]) expect(toDifficulty(v)).toBe("mid");
    for (const v of ["hard", "HARD", "难", "3"]) expect(toDifficulty(v)).toBe("hard");
  });

  it("没填、写错、类型不对一律兜底成 easy", () => {
    for (const v of [undefined, null, "", "   ", "很难", "impossible", 9, {}, []]) {
      expect(toDifficulty(v)).toBe("easy");
    }
  });
});
