import { describe, expect, it } from "vitest";
import type { SourceQuestion } from "../src/lib/types.js";
import { makeQuestion } from "../src/lib/make-question.js";
import { makeDeck, pickReplacement } from "../src/lib/sources.js";
import type { Rng } from "../src/lib/utils.js";

function seeded(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

function src(q: string, correct: string, wrongs: [string, string, string]): SourceQuestion {
  return {
    key: q,
    s: "测试",
    q,
    // 不变式：o[0] 恒为正确项
    o: [correct, ...wrongs],
    a: 0,
    tip: "tip",
  };
}

describe("makeQuestion 判题正确性", () => {
  /**
   * 核心回归测试：无论选项怎么洗牌，`options[answer]` 必须等于源题的正确项。
   * 上一版成语题卡正是因为「洗牌后 answer 下标写错」导致 50 道题判定答案是错的。
   */
  it("洗牌后 options[answer] 恒等于正确项（1000 次随机）", () => {
    const rng = seeded(2024);
    const correct = "临危不惧";
    const s = src("火警演练里班长（　　），带着大家有序下楼。", correct, [
      "目瞪口呆",
      "怒气冲冲",
      "垂头丧气",
    ]);
    for (let i = 0; i < 1000; i++) {
      const run = makeQuestion(s, -1, rng);
      expect(run.options[run.answer]).toBe(correct);
    }
  });

  it("四个选项内容与源题完全一致，只是顺序变化", () => {
    const s = src("题干", "甲", ["乙", "丙", "丁"]);
    const run = makeQuestion(s, -1, seeded(1));
    expect(run.options.slice().sort()).toEqual(["丁", "乙", "丙", "甲"].sort());
    expect(new Set(run.options).size).toBe(4);
  });

  it("答案位置随时间均匀分布（不总在同一个字母）", () => {
    const rng = seeded(99);
    const s = src("题干", "对", ["错1", "错2", "错3"]);
    const counts = [0, 0, 0, 0];
    const N = 4000;
    for (let i = 0; i < N; i++) {
      const run = makeQuestion(s, -1, rng);
      counts[run.answer] = (counts[run.answer] as number) + 1;
    }
    for (const c of counts) {
      // 每个位置占比应在 25% ± 5%
      expect(c / N).toBeGreaterThan(0.2);
      expect(c / N).toBeLessThan(0.3);
    }
  });

  it("avoidSlot 能避开上题答案位置（只要存在别的选择）", () => {
    const rng = seeded(5);
    const s = src("题干", "对", ["错1", "错2", "错3"]);
    for (let i = 0; i < 200; i++) {
      const prev = 2;
      const run = makeQuestion(s, prev, rng);
      expect(run.answer).not.toBe(prev);
    }
  });

  it("源题 a 越界时抛出明确错误，而不是静默产出错题", () => {
    const bad: SourceQuestion = { key: "k", s: "测试", q: "坏题", o: ["a", "b", "c", "d"], a: 9, tip: "" };
    expect(() => makeQuestion(bad, -1, seeded(1))).toThrow(/越界/);
  });

  it("保留 kb / type / word / qmode 字段", () => {
    const s: SourceQuestion = {
      key: "word:x",
      s: "词卡·测试",
      q: "这个单词是什么意思？",
      o: ["苹果", "香蕉", "橙子", "梨"],
      a: 0,
      tip: "tip",
      type: "word",
      qmode: "en2cn",
      kb: ["cy-a", "cy-b"],
    };
    const run = makeQuestion(s, -1, seeded(3));
    expect(run.kb).toEqual(["cy-a", "cy-b"]);
    expect(run.type).toBe("word");
    expect(run.qmode).toBe("en2cn");
  });

  it("kb 是副本，改动运行态题目不会污染源题", () => {
    const s: SourceQuestion = { key: "k", s: "测试", q: "q", o: ["a", "b", "c", "d"], a: 0, tip: "", kb: ["x"] };
    const run = makeQuestion(s, -1, seeded(1));
    run.kb.push("y");
    expect(s.kb).toEqual(["x"]);
  });

  it("key 缺失时回退为题干", () => {
    const s: SourceQuestion = { key: "", s: "测试", q: "只有题干", o: ["a", "b", "c", "d"], a: 0, tip: "" };
    expect(makeQuestion(s, -1, seeded(1)).key).toBe("只有题干");
  });
});

describe("makeDeck", () => {
  const pool = (): SourceQuestion[] =>
    Array.from({ length: 30 }, (_, i) => src(`题${i}`, `对${i}`, ["甲", "乙", "丙"] as [string, string, string]));

  it("组出指定题数", () => {
    const deck = makeDeck(pool, { total: 10, rng: seeded(1) });
    expect(deck.length).toBe(10);
  });

  it("源题不足时自动补池，不会卡死或返回残牌", () => {
    const small = (): SourceQuestion[] => [src("唯一题", "对", ["甲", "乙", "丙"])];
    const deck = makeDeck(small, { total: 5, rng: seeded(1) });
    expect(deck.length).toBe(5);
    deck.forEach((d) => expect(d.options[d.answer]).toBe("对"));
  });

  it("空池返回空牌，不抛错", () => {
    expect(makeDeck(() => [], { total: 10, rng: seeded(1) })).toEqual([]);
  });

  it("相邻两题答案位置不同", () => {
    // 让 avoidSlot 生效需要池里不同题的正确答案文本不同，这里用足够多题
    const deck = makeDeck(pool, { total: 10, rng: seeded(123) });
    for (let i = 1; i < deck.length; i++) {
      expect(deck[i]!.answer).not.toBe(deck[i - 1]!.answer);
    }
  });

  it("每题的判定答案都正确", () => {
    const deck = makeDeck(pool, { total: 10, rng: seeded(77) });
    deck.forEach((d) => {
      const idx = Number(String(d.key).replace("题", ""));
      expect(d.options[d.answer]).toBe(`对${idx}`);
    });
  });
});

describe("pickReplacement", () => {
  const pool: SourceQuestion[] = [
    src("A", "对A", ["x", "y", "z"]),
    src("B", "对B", ["x", "y", "z"]),
    src("C", "对C", ["x", "y", "z"]),
  ];

  it("优先返回未使用过的题", () => {
    const used = new Set(["A", "B"]);
    const got = pickReplacement(pool, used, "A", seeded(1));
    expect(got?.key).toBe("C");
  });

  it("全部用过时退回一道不同的题", () => {
    const used = new Set(["A", "B", "C"]);
    const got = pickReplacement(pool, used, "A", seeded(1));
    expect(got).not.toBeNull();
    expect(got?.key).not.toBe("A");
  });

  it("只有当前一题时返回 null", () => {
    const only = [src("A", "对A", ["x", "y", "z"])];
    expect(pickReplacement(only, new Set(["A"]), "A", seeded(1))).toBeNull();
  });
});
