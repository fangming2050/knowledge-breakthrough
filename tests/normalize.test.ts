import { describe, expect, it } from "vitest";
import { normalizeWords } from "../src/lib/normalize-words.js";
import { normalizeQuiz } from "../src/lib/normalize-quiz.js";
import { normalizeKb, findKbNode } from "../src/lib/normalize-kb.js";

describe("normalizeWords", () => {
  const word = (over: Record<string, unknown> = {}) => ({
    word: "apple",
    meaning: "苹果",
    stage: "primary",
    topic: "t1",
    ...over,
  });

  it("结构不对时抛错，便于调用方回退到内嵌副本", () => {
    expect(() => normalizeWords(null)).toThrow(/words/);
    expect(() => normalizeWords({})).toThrow(/words/);
    expect(() => normalizeWords({ words: "not-array" })).toThrow(/words/);
  });

  it("有效单词不足 4 个时抛错", () => {
    expect(() => normalizeWords({ words: [word(), word({ word: "b" }), word({ word: "c" })] })).toThrow(/不足/);
  });

  it("丢弃缺 word 或 meaning 的脏数据", () => {
    const data = normalizeWords({
      words: [word(), word({ word: "" }), word({ meaning: "" }), word({ word: "pear" }), word({ word: "fig" }), word({ word: "kiwi" })],
    });
    expect(data.words.map((w) => w.word)).toEqual(["apple", "pear", "fig", "kiwi"]);
  });

  it("按 stage 区分去重：教材词与主题词同名各保留一份", () => {
    const data = normalizeWords({
      words: [
        word({ word: "apple", stage: "primary" }),
        word({ word: "Apple", stage: "primary" }),
        word({ word: "apple", stage: "theme" }),
        word({ word: "pear" }),
        word({ word: "fig" }),
        word({ word: "kiwi" }),
      ],
    });
    const apples = data.words.filter((w) => w.word.toLowerCase() === "apple");
    expect(apples.length).toBe(2);
  });

  it("没有 topics 字段时从单词反推主题并补色", () => {
    const data = normalizeWords({
      words: [word({ topic: "a" }), word({ word: "b", topic: "a" }), word({ word: "c", topic: "b" }), word({ word: "d", topic: "b" })],
    });
    expect(data.topics.map((t) => t.id)).toEqual(["a", "b"]);
    expect(data.topics.every((t) => t.color.startsWith("#"))).toBe(true);
  });

  it("没有 stages 时补一个「全部」学级，保证 UI 可用", () => {
    const data = normalizeWords({ words: [word(), word({ word: "b" }), word({ word: "c" }), word({ word: "d" })] });
    expect(data.stages).toEqual([{ id: "all", label: "全部", color: "#2E96C4", order: 0 }]);
  });

  it("stages 按 order 排序", () => {
    const data = normalizeWords({
      words: [word(), word({ word: "b" }), word({ word: "c" }), word({ word: "d" })],
      stages: [
        { id: "junior", label: "初中", order: 2 },
        { id: "primary", label: "小学", order: 1 },
      ],
    });
    expect(data.stages.map((s) => s.id)).toEqual(["primary", "junior"]);
  });

  it("gloss 缺省时回填 meaning", () => {
    const data = normalizeWords({ words: [word(), word({ word: "b" }), word({ word: "c" }), word({ word: "d" })] });
    expect(data.words[0]?.gloss).toBe("苹果");
  });

  it("数字字段非法时降级为 0，不产生 NaN", () => {
    const data = normalizeWords({ words: [word({ grade: "abc" }), word({ word: "b" }), word({ word: "c" }), word({ word: "d" })] });
    expect(data.words[0]?.grade).toBe(0);
  });
});

describe("normalizeQuiz", () => {
  const q = (over: Record<string, unknown> = {}) => ({
    id: "p1",
    category: "poetry",
    q: "题干",
    o: ["A", "B", "C", "D"],
    a: 0,
    tip: "t",
    src: "s",
    kb: [],
    ...over,
  });

  it("结构不对或题目不足时抛错", () => {
    expect(() => normalizeQuiz(null)).toThrow(/questions/);
    expect(() => normalizeQuiz({ questions: [q()] })).toThrow(/不足/);
  });

  it("题目 level 透传成 difficulty，没填默认 easy", () => {
    const data = normalizeQuiz({
      questions: [q({ id: "a" }), q({ id: "b", level: "hard" }), q({ id: "c", level: "中" }), q({ id: "d", level: "写错了" })],
    });
    const byId = new Map(data.questions.map((x) => [x.id, x.difficulty]));
    expect(byId.get("a")).toBe("easy");   // 没填
    expect(byId.get("b")).toBe("hard");   // 英文
    expect(byId.get("c")).toBe("mid");    // 中文
    expect(byId.get("d")).toBe("easy");   // 写错 → 兜底
  });

  it("丢弃选项数不为 4 的题", () => {
    const data = normalizeQuiz({
      questions: [
        q({ id: "1" }),
        q({ id: "2" }),
        q({ id: "3" }),
        q({ id: "4" }),
        q({ id: "5", o: ["A", "B", "C"] }),
        q({ id: "6", o: ["A", "B", "C", "D", "E"] }),
      ],
    });
    expect(data.questions.map((x) => x.id)).toEqual(["1", "2", "3", "4"]);
  });

  it("丢弃选项重复的题（否则唯一正确答案失效）", () => {
    expect(() => normalizeQuiz({ questions: [q({ id: "1" }), q({ id: "2" }), q({ id: "3" }), q({ id: "4", o: ["A", "A", "C", "D"] })] })).toThrow(/不足/);
  });

  it("丢弃答案下标越界或非整数的题", () => {
    const valid = [q({ id: "1" }), q({ id: "2" }), q({ id: "3" })];
    const data = normalizeQuiz({ questions: [...valid, q({ id: "4", a: 9 }), q({ id: "5", a: 1.5 }), q({ id: "6" })] });
    expect(data.questions.map((x) => x.id)).toEqual(["1", "2", "3", "6"]);
  });

  it("按 id 去重，保留首次出现的题目", () => {
    const data = normalizeQuiz({
      questions: [q({ q: "第一次" }), q({ q: "第二次重复" }), q({ id: "2" }), q({ id: "3" }), q({ id: "4" })],
    });
    expect(data.questions.map((x) => x.id)).toEqual(["p1", "2", "3", "4"]);
    expect(data.questions[0]?.q).toBe("第一次");
  });

  it("保留 kb 数组并清洗空项", () => {
    const data = normalizeQuiz({
      questions: [q({ id: "1", kb: ["cy-a", "", "cy-b"] }), q({ id: "2" }), q({ id: "3" }), q({ id: "4" })],
    });
    expect(data.questions[0]?.kb).toEqual(["cy-a", "cy-b"]);
  });

  it("categories 按 order 排序", () => {
    const data = normalizeQuiz({
      categories: [
        { id: "prose", label: "文言文", order: 2 },
        { id: "poetry", label: "诗词", order: 1 },
      ],
      questions: [q({ id: "1" }), q({ id: "2" }), q({ id: "3" }), q({ id: "4" })],
    });
    expect(data.categories.map((c) => c.id)).toEqual(["poetry", "prose"]);
  });
});

describe("normalizeKb", () => {
  const node = (over: Record<string, unknown> = {}) => ({
    id: "n1",
    title: "节点",
    body: "正文",
    outlinks: [],
    backlinks: [],
    usedBy: { questions: [], words: [] },
    ...over,
  });

  it("结构不对时抛错", () => {
    expect(() => normalizeKb(null)).toThrow(/nodes/);
    expect(() => normalizeKb({})).toThrow(/nodes/);
  });

  it("丢弃缺 id 或 title 的节点", () => {
    const data = normalizeKb({ nodes: [node(), node({ id: "" }), node({ title: "" }), node({ id: "n2" })] });
    expect(data.nodes.map((n) => n.id)).toEqual(["n1", "n2"]);
  });

  it("建立 id → 下标索引，可 O(1) 查表", () => {
    const data = normalizeKb({ nodes: [node({ id: "a" }), node({ id: "b" })] });
    expect(data.indexById).toEqual({ a: 0, b: 1 });
    expect(findKbNode(data, "b")?.id).toBe("b");
    expect(findKbNode(data, "missing")).toBeUndefined();
    expect(findKbNode(null, "a")).toBeUndefined();
  });

  it("id 重复时后者覆盖前者", () => {
    const data = normalizeKb({ nodes: [node({ id: "dup", title: "旧" }), node({ id: "dup", title: "新" })] });
    expect(data.nodes.length).toBe(1);
    expect(findKbNode(data, "dup")?.title).toBe("新");
  });

  it("usedBy 缺失时补空数组，避免调用方到处判空", () => {
    const data = normalizeKb({ nodes: [node({ usedBy: undefined })] });
    expect(data.nodes[0]?.usedBy).toEqual({ questions: [], words: [] });
  });

  it("清洗 tags / aliases / outlinks 里的空项与非字符串", () => {
    const data = normalizeKb({ nodes: [node({ tags: ["a", "", 1, "b"], outlinks: [null, "x"] })] });
    expect(data.nodes[0]?.tags).toEqual(["a", "b"]);
    expect(data.nodes[0]?.outlinks).toEqual(["x"]);
  });

  it("保留 K12 教材知识点字段，供卡册按年级归档", () => {
    const data = normalizeKb({
      nodes: [node({ source: "k12", grade: "八年级", gradeBand: "初中", confidence: 0.42 })],
    });
    expect(data.nodes[0]?.source).toBe("k12");
    expect(data.nodes[0]?.grade).toBe("八年级");
    expect(data.nodes[0]?.gradeBand).toBe("初中");
    expect(data.nodes[0]?.confidence).toBe(0.42);
  });

  it("links 缺失时补空数组（渲染层据此显示「暂无知识链接」）", () => {
    const data = normalizeKb({ nodes: [node()] });
    expect(data.nodes[0]?.links).toEqual([]);
    expect(normalizeKb({ nodes: [node({ links: undefined })] }).nodes[0]?.links).toEqual([]);
    expect(normalizeKb({ nodes: [node({ links: "not-array" })] }).nodes[0]?.links).toEqual([]);
  });

  it("links 保留标题与地址，label 缺省时回落到 url", () => {
    const data = normalizeKb({
      nodes: [
        node({
          links: [
            { label: "牛津词典", url: "https://example.com/a" },
            { url: "https://example.com/b" },
          ],
        }),
      ],
    });
    expect(data.nodes[0]?.links).toEqual([
      { label: "牛津词典", url: "https://example.com/a" },
      { label: "https://example.com/b", url: "https://example.com/b" },
    ]);
  });

  it("links 丢弃 javascript: 等非 http(s) 地址与重复项", () => {
    const data = normalizeKb({
      nodes: [
        node({
          links: [
            { label: "坏", url: "javascript:alert(1)" },
            { label: "数据", url: "data:text/html,<script>" },
            { label: "好", url: "https://ok.example.com" },
            { label: "重复", url: "https://ok.example.com" },
            { label: "缺地址" },
          ],
        }),
      ],
    });
    expect(data.nodes[0]?.links).toEqual([{ label: "好", url: "https://ok.example.com" }]);
  });
});
