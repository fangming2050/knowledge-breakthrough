/**
 * 真实数据集成测试。
 *
 * 直接读取仓库里的 quiz.json / knowledge.json / words.json 产物，
 * 校验「数据本身」和「数据层代码」是否自洽。
 *
 * 这里最关键的一条是「答案语义正确性」：判定答案（options[answer]）必须
 * 与该题挂载的知识点标题一致。上一版成语题卡因为选项洗牌后答案下标写错，
 * 导致 50 道题的判定答案是错的，而旧的探针只校验了自洽性所以没发现。
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { normalizeQuiz } from "../src/lib/normalize-quiz.js";
import { normalizeKb, findKbNode } from "../src/lib/normalize-kb.js";
import { normalizeWords } from "../src/lib/normalize-words.js";
import { quizSources } from "../src/lib/sources.js";
import { makeQuestion } from "../src/lib/make-question.js";
import type { Rng } from "../src/lib/utils.js";

const ROOT = resolve(import.meta.dirname, "..");
const readJson = (name: string): unknown => JSON.parse(readFileSync(resolve(ROOT, name), "utf8"));

function seeded(seed: number): Rng {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

const quiz = normalizeQuiz(readJson("quiz.json"));
const kb = normalizeKb(readJson("knowledge.json"));
const words = normalizeWords(readJson("words.json"));

describe("真实数据规模", () => {
  it("题库四个专题共 190 题（诗词 10 + 文言文 60 + 名人 10 + 成语 110）", () => {
    const byCat: Record<string, number> = {};
    for (const q of quiz.questions) byCat[q.category] = (byCat[q.category] ?? 0) + 1;
    expect(quiz.questions.length).toBe(190);
    expect(byCat["idiom"]).toBe(110);
    expect(byCat["prose"]).toBe(60);
  });

  it("知识库 162 个节点，含 100 个成语", () => {
    expect(kb.nodes.length).toBe(162);
    expect(kb.nodes.filter((n) => n.type === "idiom").length).toBe(100);
  });

  it("词库有词、学级与分册", () => {
    expect(words.words.length).toBeGreaterThan(2000);
    expect(words.stages.length).toBeGreaterThanOrEqual(2);
    expect(words.books.length).toBeGreaterThan(0);
  });
});

describe("题库完整性", () => {
  it("每题恰好 4 个不重复选项，答案下标合法", () => {
    for (const q of quiz.questions) {
      expect(q.o.length).toBe(4);
      expect(new Set(q.o.map((o) => o.toLowerCase())).size).toBe(4);
      expect(q.a).toBeGreaterThanOrEqual(0);
      expect(q.a).toBeLessThan(4);
    }
  });

  it("题干不重复", () => {
    const questions = quiz.questions.map((q) => q.q);
    expect(new Set(questions).size).toBe(questions.length);
  });

  it("所有 kb 引用都能在知识库中找到", () => {
    const missing: string[] = [];
    for (const q of quiz.questions) {
      for (const id of q.kb) if (!findKbNode(kb, id)) missing.push(`${q.id} -> ${id}`);
    }
    expect(missing).toEqual([]);
  });

  it("每道题都挂了至少一个知识点", () => {
    const naked = quiz.questions.filter((q) => q.kb.length === 0).map((q) => q.id);
    expect(naked).toEqual([]);
  });
});

describe("答案语义正确性（防回归）", () => {
  /**
   * 成语题的判定答案必须等于它挂载的成语节点的标题。
   * 这条断言能直接抓住「洗牌后 a 写错」这一类 bug。
   */
  it("成语题：判定答案与挂载的成语节点一致", () => {
    const idiomQs = quiz.questions.filter((q) => q.category === "idiom");
    const mismatched: string[] = [];
    let checked = 0;

    for (const q of idiomQs) {
      const idiomId = q.kb.find((id) => id.startsWith("cy-"));
      if (!idiomId) continue;
      const node = findKbNode(kb, idiomId);
      if (!node) continue;
      const marked = q.o[q.a] as string;
      const stem = q.q;
      checked++;
      // 释义/字词/出处这类题的答案文本不等于成语本身，只校验「语境选词」题型：
      // 题干里带「（　　）」填空的，判定答案必须是该成语。
      if (stem.includes("（")) {
        if (marked !== node.title) mismatched.push(`${stem.slice(0, 24)} 判定=${marked} 应为=${node.title}`);
      }
    }
    expect(checked).toBeGreaterThan(90);
    expect(mismatched).toEqual([]);
  });

  it("填空题：原句判定答案必须是上下文通顺的成语（逐题抽查）", () => {
    const cases = [
      { stem: "火警演练里班长（", expected: "临危不惧" },
      { stem: "湖边（", expected: "桃红柳绿" },
      { stem: "把孙悟空讲得（", expected: "活灵活现" },
      { stem: "魔术师三秒就复原了魔方，大家全都（", expected: "目瞪口呆" },
      { stem: "比赛输了，他（", expected: "垂头丧气" },
    ];
    for (const c of cases) {
      const q = quiz.questions.find((x) => x.q.includes(c.stem));
      expect(q, `找不到题干含「${c.stem}」的题`).toBeDefined();
      expect(q!.o[q!.a]).toBe(c.expected);
    }
  });
});

describe("quizSources 与浏览器抽题路径一致", () => {
  it("qb 通过 quizSources 后，运行态题目的判定答案与题库一致（随机 200 次）", () => {
    const sources = quizSources(quiz);
    const rng = seeded(2026);
    for (let i = 0; i < 200; i++) {
      const idx = Math.floor(rng() * sources.length);
      const s = sources[idx]!;
      const original = quiz.questions.find((q) => "quiz:" + q.id === s.key);
      expect(original).toBeDefined();
      const run = makeQuestion(s, -1, rng);
      expect(run.options[run.answer]).toBe(original!.o[original!.a]);
    }
  });

  it("运行态题目仍带着知识点（曾经的线上 bug）", () => {
    const sources = quizSources(quiz);
    const rng = seeded(7);
    const withKb = sources.filter((s) => (s.kb?.length ?? 0) > 0).length;
    expect(withKb).toBe(190);
    const run = makeQuestion(sources[0]!, -1, rng);
    expect(run.kb.length).toBeGreaterThan(0);
  });
});

describe("知识库链接健康度", () => {
  it("零断链：所有 outlinks 都能解析", () => {
    const dangling: string[] = [];
    for (const n of kb.nodes) {
      for (const t of n.outlinks) if (!findKbNode(kb, t)) dangling.push(`${n.id} -> ${t}`);
    }
    expect(dangling).toEqual([]);
  });

  it("零孤立节点：每个节点都有出链或反链", () => {
    const isolated = kb.nodes.filter((n) => n.outlinks.length === 0 && n.backlinks.length === 0).map((n) => n.id);
    expect(isolated).toEqual([]);
  });

  it("反链是正链的准确镜像", () => {
    const broken: string[] = [];
    for (const n of kb.nodes) {
      for (const target of n.outlinks) {
        const t = findKbNode(kb, target);
        if (t && !t.backlinks.includes(n.id)) broken.push(`${n.id} -> ${target} 缺少反链`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("100 个成语节点全部被题目引用", () => {
    const idioms = kb.nodes.filter((n) => n.type === "idiom");
    const unreferenced = idioms.filter((n) => n.usedBy.questions.length === 0).map((n) => n.id);
    expect(unreferenced).toEqual([]);
  });
});
