import { describe, expect, it } from "vitest";
import type { QuizData, WordData } from "../src/lib/types.js";
import { bankSources, isEnglishCategory, quizSources, sliceQuizBySubject, wordSources, stageWords } from "../src/lib/sources.js";
import type { Rng } from "../src/lib/utils.js";

function seeded(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

function quizData(): QuizData {
  return {
    version: 2,
    categories: [
      { id: "poetry", label: "诗词", color: "#f00", desc: "", order: 1 },
      { id: "idiom", label: "成语典故", color: "#0f0", desc: "", order: 2 },
    ],
    questions: [
      { id: "a", category: "poetry", q: "诗题", o: ["对A", "错B", "错C", "错D"], a: 0, tip: "<未转义>", src: "《诗》", kb: ["wk-a"], difficulty: "easy" as const },
      { id: "b", category: "idiom", q: "成题", o: ["错A", "对B", "错C", "错D"], a: 1, tip: "提示", src: "《子》", kb: ["cy-b"], difficulty: "mid" as const },
    ],
  };
}

function wordData(): WordData {
  const words = Array.from({ length: 40 }, (_, i) => ({
    id: `w${i}`,
    word: `word${i}`,
    meaning: `释义${i}`,
    phonetic: "",
    pos: "",
    gloss: `释义${i}`,
    example: "",
    exampleCn: "",
    topic: i < 20 ? "t1" : "t2",
    level: 1,
    isPhrase: false,
    book: "book1",
    stage: i < 30 ? "primary" : "junior",
    grade: 0,
    term: 0,
    edition: "",
    unit: "",
    unitTitle: "",
    source: "",
    alsoIn: [],
    difficulty: "easy" as const,
  }));
  return {
    words,
    topics: [
      { id: "t1", label: "册一", color: "#111", fullLabel: "册一", stage: "primary", kind: "book", grade: 0, term: 0, order: 1, wordCount: 20 },
      { id: "t2", label: "册二", color: "#222", fullLabel: "册二", stage: "primary", kind: "book", grade: 0, term: 0, order: 2, wordCount: 20 },
    ],
    stages: [
      { id: "primary", label: "小学", color: "#333", order: 1 },
      { id: "junior", label: "初中", color: "#444", order: 2 },
    ],
    books: [{ id: "book1", title: "人教版七上", shortLabel: "七上", stage: "junior", grade: 7, term: 1, edition: "pep" }],
  };
}

describe("quizSources", () => {
  it("空数据安全返回空数组", () => {
    expect(quizSources(null)).toEqual([]);
    expect(quizSources(undefined)).toEqual([]);
  });

  /**
   * 回归测试：kb 必须随源题进入抽题池。
   * 原实现漏传 kb，导致答题后看不到「延伸阅读」标签。
   */
  it("保留每题的 kb 关联", () => {
    const out = quizSources(quizData());
    expect(out[0]?.kb).toEqual(["wk-a"]);
    expect(out[1]?.kb).toEqual(["cy-b"]);
  });

  it("保留原始正确答案下标 a（题库不保证 o[0] 正确）", () => {
    const out = quizSources(quizData());
    expect(out[1]?.a).toBe(1);
    expect(out[1]?.o[1]).toBe("对B");
  });

  it("key 前缀为 quiz:，用于本局去重", () => {
    expect(quizSources(quizData()).map((s) => s.key)).toEqual(["quiz:a", "quiz:b"]);
  });

  it("学科名带上专题中文标签", () => {
    expect(quizSources(quizData())[1]?.s).toBe("语文·成语典故");
  });

  it("tip 中的外部文本被转义，不会注入 HTML", () => {
    const first = quizSources(quizData())[0];
    expect(first?.tip).toContain("&lt;未转义&gt;");
    expect(first?.tip).not.toContain("<未转义>");
    // 自带的 <b> 标签仍然保留
    expect(first?.tip.startsWith("<b>《诗》</b>")).toBe(true);
  });

  it("按专题过滤", () => {
    const out = quizSources(quizData(), "idiom");
    expect(out.length).toBe(1);
    expect(out[0]?.key).toBe("quiz:b");
  });

  it("专题为空时回退到全部题目，不至于抽出空池", () => {
    expect(quizSources(quizData(), "not-exist").length).toBe(2);
  });
});

describe("stageWords", () => {
  it("all 返回全部，指定学级只返回该学级", () => {
    const data = wordData();
    expect(stageWords(data, "all").length).toBe(40);
    expect(stageWords(data, "primary").length).toBe(30);
    expect(stageWords(data, "junior").length).toBe(10);
  });

  it("返回副本，改动不影响原数据", () => {
    const data = wordData();
    stageWords(data, "junior").pop();
    expect(data.words.length).toBe(40);
  });
});

describe("wordSources", () => {
  it("空数据安全返回空数组", () => {
    expect(wordSources(null)).toEqual([]);
  });

  it("每题的四个选项互不重复且包含正确答案", () => {
    const data = wordData();
    const out = wordSources(data, { total: 10, rng: seeded(3) });
    expect(out.length).toBeGreaterThan(0);
    for (const s of out) {
      expect(s.o.length).toBe(4);
      expect(new Set(s.o.map((x) => x.toLowerCase())).size).toBe(4);
      expect(s.o[0]).toBe(s.word?.meaning);
      expect(s.a).toBe(0);
    }
  });

  it("key 带 word: 前缀，同一局不会重复抽到同一个词", () => {
    const out = wordSources(wordData(), { total: 10, rng: seeded(4) });
    const keys = out.map((s) => s.key);
    expect(new Set(keys).size).toBe(keys.length);
    keys.forEach((k) => expect(k.startsWith("word:")).toBe(true));
  });

  it("按学级筛选", () => {
    const out = wordSources(wordData(), { stage: "junior", total: 10, rng: seeded(5) });
    expect(out.every((s) => s.word?.stage === "junior")).toBe(true);
  });

  it("按分组筛选", () => {
    const out = wordSources(wordData(), { topic: "t1", total: 10, rng: seeded(6) });
    expect(out.every((s) => s.word?.topic === "t1")).toBe(true);
  });

  it("cn2en 模式以单词为选项", () => {
    const out = wordSources(wordData(), { qmode: "cn2en", total: 5, rng: seeded(7) });
    expect(out[0]?.q).toBe("下面哪个单词是它？");
    expect(out[0]?.o[0]).toBe(out[0]?.word?.word);
  });

  it("tip 中的单词与释义已转义", () => {
    const data = wordData();
    (data.words[0] as { meaning: string }).meaning = '<img src=x onerror=1>';
    const out = wordSources(data, { topic: "t1", total: 10, rng: seeded(8) });
    const hit = out.find((s) => s.key === "word:w0");
    if (hit) expect(hit.tip).not.toContain("<img");
  });

  it("词库不足以构造 4 个不重复选项时跳过该词，不出残题", () => {
    const data = wordData();
    // 只剩 2 个不同释义 → 无法凑 4 项
    data.words.forEach((w, i) => {
      w.meaning = i % 2 === 0 ? "同义" : "另一义";
    });
    const out = wordSources(data, { total: 10, rng: seeded(9) });
    expect(out.length).toBe(0);
  });

  it("分组过小时自动用同学级 / 全库补足到一局", () => {
    const data = wordData();
    const out = wordSources(data, { topic: "t2", total: 10, rng: seeded(10) });
    // t2 只有 20 个词，够一局；再缩到只剩 2 个词时验证补足逻辑
    expect(out.length).toBeGreaterThanOrEqual(10);

    const tiny = wordData();
    tiny.words = tiny.words.filter((w) => w.id === "w0" || w.id === "w1");
    const out2 = wordSources(tiny, { topic: "t1", total: 10, rng: seeded(11) });
    expect(out2.length).toBeLessThanOrEqual(2);
  });
});

describe("bankSources", () => {
  it("补上题干作为 key，保留原 a", () => {
    const out = bankSources([
      { s: "数学", q: "1+1=?", o: ["2", "3", "4", "5"], a: 0, tip: "t" },
      { s: "科学", q: "天是蓝的？", o: ["是", "否", "看情况", "不知道"], a: 1, tip: "t" },
    ]);
    expect(out.map((s) => s.key)).toEqual(["1+1=?", "天是蓝的？"]);
    expect(out[1]?.a).toBe(1);
  });

  it("带 topic 的题在科目名后补专题名，不带 topic 的保持原样", () => {
    const out = bankSources([
      { s: "地理常识", q: "长江注入哪个海？", o: ["东海", "渤海", "黄海", "南海"], a: 0, tip: "t", topic: "china" },
      { s: "地理常识", q: "最大的洋？", o: ["太平洋", "大西洋", "印度洋", "北冰洋"], a: 0, tip: "t", topic: "world" },
      { s: "数学", q: "1+1=?", o: ["2", "3", "4", "5"], a: 0, tip: "t" },
    ]);
    expect(out[0]?.s).toBe("地理常识 · 中国地理");
    expect(out[1]?.s).toBe("地理常识 · 世界地理");
    expect(out[2]?.s).toBe("数学");
  });

  it("kb 必须一路带到源题（否则答题后弹不出知识点卡片）", () => {
    const out = bankSources([
      { s: "地理常识", q: "有知识点的题", o: ["a", "b", "c", "d"], a: 0, tip: "t", kb: ["geo-index"] },
    ]);
    expect(out[0]?.kb).toEqual(["geo-index"]);
  });
});

describe("sliceQuizBySubject", () => {
  function mixed(): QuizData {
    return {
      version: 2,
      categories: [
        { id: "poetry", label: "诗词", color: "#f00", desc: "", order: 1 },
        { id: "en-grammar", label: "英语语法", color: "#0f0", desc: "", order: 5 },
      ],
      questions: [
        { id: "p1", category: "poetry", q: "诗题", o: ["对A", "错B", "错C", "错D"], a: 0, tip: "", src: "《诗》", kb: ["wk-a"], difficulty: "easy" as const },
        { id: "e1", category: "en-grammar", q: "语法题", o: ["对A", "错B", "错C", "错D"], a: 0, tip: "", src: "be 动词", kb: ["en-pres-be"], difficulty: "hard" as const },
      ],
    };
  }

  it("按 en- 前缀把英语语法题与语文题分开", () => {
    const data = mixed();
    expect(sliceQuizBySubject(data, "语文")?.questions.map((q) => q.id)).toEqual(["p1"]);
    expect(sliceQuizBySubject(data, "英语")?.questions.map((q) => q.id)).toEqual(["e1"]);
    // 原数据不被改动
    expect(data.questions.length).toBe(2);
  });

  it("英语题源题学科前缀为「英语·」", () => {
    const out = quizSources(sliceQuizBySubject(mixed(), "英语"));
    expect(out[0]?.s).toBe("英语·英语语法");
  });

  it("null 安全", () => {
    expect(sliceQuizBySubject(null, "英语")).toBeNull();
  });
});

describe("isEnglishCategory 与真实分类 id", () => {
  /**
   * 回归测试：线上真源里的英语分类 id 是 `english`（没有连字符），
   * 而判定只认 `en-` 前缀，结果「语文」科目下冒出了「英语语法」专题。
   */
  it("english 这种无连字符的写法也要认作英语", () => {
    expect(isEnglishCategory("english")).toBe(true);
    expect(isEnglishCategory("en-grammar")).toBe(true);
    expect(isEnglishCategory("en")).toBe(true);
  });

  it("语文分类不能被误判成英语", () => {
    for (const id of ["poetry", "prose", "people", "idiom", "math"]) {
      expect(isEnglishCategory(id)).toBe(false);
    }
  });

  it("用 english 作 id 时，语文一侧不再出现英语专题", () => {
    const data: QuizData = {
      version: 2,
      categories: [
        { id: "idiom", label: "成语典故", color: "#0f0", desc: "", order: 1 },
        { id: "english", label: "英语语法", color: "#00f", desc: "", order: 5 },
      ],
      questions: [
        { id: "i1", category: "idiom", q: "成语题", o: ["A", "B", "C", "D"], a: 0, tip: "", src: "", kb: [], difficulty: "easy" as const },
        { id: "e1", category: "english", q: "语法题", o: ["A", "B", "C", "D"], a: 0, tip: "", src: "", kb: [], difficulty: "easy" as const },
      ],
    };
    expect(sliceQuizBySubject(data, "语文")?.categories.map((c) => c.id)).toEqual(["idiom"]);
    expect(sliceQuizBySubject(data, "英语")?.categories.map((c) => c.id)).toEqual(["english"]);
  });
});
