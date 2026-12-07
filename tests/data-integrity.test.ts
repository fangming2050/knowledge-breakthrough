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
import { renderKbBody } from "../src/lib/render-kb.js";
import { normalizeKb, findKbNode } from "../src/lib/normalize-kb.js";
import { normalizeWords } from "../src/lib/normalize-words.js";
import { quizSources } from "../src/lib/sources.js";
import { bankTopicTabs, filterBankByTopic } from "../src/lib/bank-topics.js";
import { BANK } from "../src/data/bank.js";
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
  it("题库五个专题共 391 题（诗词 10 + 文言文 60 + 名人 10 + 成语 110 + 英语语法 201）", () => {
    const byCat: Record<string, number> = {};
    for (const q of quiz.questions) byCat[q.category] = (byCat[q.category] ?? 0) + 1;
    expect(quiz.questions.length).toBe(391);
    expect(byCat["idiom"]).toBe(110);
    expect(byCat["prose"]).toBe(60);
    expect(byCat["english"]).toBe(201);
  });

  it("英语语法专题每题都挂在英语语法知识点上", () => {
    const enQuestions = quiz.questions.filter((q) => q.category === "english");
    expect(enQuestions.length).toBe(201);
    const bad = enQuestions.filter((q) => !q.kb.some((id) => id.startsWith("en-")));
    expect(bad.map((q) => q.q)).toEqual([]);
  });

  it("地理常识题库 267 题（总览 108 + 中国 78 + 世界 81），每题 4 个不重复选项", () => {
    const geoQs = BANK.filter((q) => q.s === "地理常识");
    expect(geoQs.length).toBe(267);
    for (const q of geoQs) {
      expect(q.o.length).toBe(4);
      expect(new Set(q.o.map((o) => o.toLowerCase())).size).toBe(4);
      expect(q.a).toBeGreaterThanOrEqual(0);
      expect(q.a).toBeLessThan(4);
      expect(q.tip.length).toBeGreaterThan(0);
    }
    // 题干不重复（内建题用题干作 key，重复会互相覆盖）
    expect(new Set(geoQs.map((q) => q.q)).size).toBe(geoQs.length);
  });

  it("地理三专题题量与页签一致，且每题都有合法的 topic", () => {
    const tabs = bankTopicTabs(BANK, "地理常识");
    expect(tabs.map((t) => [t.id, t.label, t.count])).toEqual([
      ["all", "全部专题", 267],
      ["overview", "地理总览", 108],
      ["china", "中国地理", 78],
      ["world", "世界地理", 81],
    ]);
    // 没有题落在三个专题之外，也不能漏标 topic（否则「全部专题」会多于三份之和）
    const geoQs = BANK.filter((q) => q.s === "地理常识");
    const stray = geoQs.filter((q) => !q.topic || !["overview", "china", "world"].includes(q.topic));
    expect(stray.map((q) => q.q)).toEqual([]);
    // 每个专题单独特抽时都能凑够一局（10 题）且有余量
    for (const t of ["overview", "china", "world"]) {
      expect(filterBankByTopic(BANK, "地理常识", t).length).toBeGreaterThan(40);
    }
    // 不分专题的科目不受影响：filterBankByTopic 的 all 语义仍返回整个科目
    expect(filterBankByTopic(BANK, "数学", "china").length).toBe(
      BANK.filter((q) => q.s === "数学").length,
    );
  });

  it("地理题的知识点关联全部有效，且答案下标分布不单一", () => {
    const branchQs = BANK.filter((q) => q.s === "地理常识" && Array.isArray(q.kb) && q.kb.length > 0);
    // 267 道地理题全部挂了知识点
    expect(branchQs.length).toBe(267);
    const missing = branchQs.flatMap((q) => (q.kb ?? []).filter((id) => !(id in kb.indexById)));
    expect(missing).toEqual([]);
    // 每个地理知识点都至少有一道题挂在上面
    const covered = new Set(branchQs.flatMap((q) => q.kb ?? []));
    const geoIds = kb.nodes.filter((n) => n.subject === "geography").map((n) => n.id);
    expect(geoIds.filter((id) => !covered.has(id))).toEqual([]);
    // 正确答案不能挤在同一个下标上（否则会被猜规律）
    const dist = [0, 0, 0, 0];
    for (const q of branchQs) dist[q.a] = (dist[q.a] ?? 0) + 1;
    expect(Math.min(...dist)).toBeGreaterThan(branchQs.length * 0.1);
  });

  it("知识库 228 个节点（162 语文 + 9 英语 + 57 地理，含 2 个目录页），含 100 个成语", () => {
    expect(kb.nodes.length).toBe(228);
    expect(kb.nodes.filter((n) => n.type === "idiom").length).toBe(100);
    expect(kb.nodes.filter((n) => n.subject === "english").length).toBe(9);
    expect(kb.nodes.filter((n) => n.subject === "geography").length).toBe(57);
  });

  it("地理知识库覆盖五大分支，且无孤立节点、无断链", () => {
    const geo = kb.nodes.filter((n) => n.subject === "geography");
    const ids = geo.map((n) => n.id);
    // 目录页 + 五个章节页
    for (const id of ["geo-index", "geo-natural", "geo-human", "geo-region", "geo-gisci", "geo-cross"]) {
      expect(ids).toContain(id);
    }
    // 非目录页节点都必须有入链（不存在写了却没人引用的孤岛）
    const orphan = geo.filter((n) => n.id !== "geo-index" && n.backlinks.length === 0);
    expect(orphan.map((n) => n.id)).toEqual([]);
    // 每个节点都必须有出链（不存在只进不出的死胡同）
    const deadEnd = geo.filter((n) => n.outlinks.length === 0);
    expect(deadEnd.map((n) => n.id)).toEqual([]);
    // 所有双链目标都必须真实存在
    const broken: string[] = [];
    for (const n of geo) for (const t of n.outlinks) if (!(t in kb.indexById)) broken.push(`${n.id}→${t}`);
    expect(broken).toEqual([]);
  });

  it("中国地理 29 个节点齐全，且每个都有题可练", () => {
    const ids = kb.nodes.filter((n) => n.subject === "geography").map((n) => n.id);
    const chinaGeo = [
      "geo-china", "geo-china-relief", "geo-china-plateaus", "geo-qinghai-tibet",
      "geo-inner-mongolia", "geo-loess", "geo-yunnan-guizhou", "geo-china-basins",
      "geo-tarim-basin", "geo-junggar-basin", "geo-qaidam-basin", "geo-sichuan-basin",
      "geo-china-plains", "geo-northeast-plain", "geo-north-plain", "geo-yangtze-plain",
      "geo-china-rivers", "geo-yangtze", "geo-yellow-river", "geo-pearl-river",
      "geo-tarim-river", "geo-china-lakes", "geo-qinghai-lake", "geo-poyang-lake",
      "geo-china-admin", "geo-china-provinces", "geo-china-municipalities",
      "geo-china-autonomous-regions", "geo-china-sar",
    ];
    expect(chinaGeo).toHaveLength(29);
    expect(chinaGeo.filter((id) => !ids.includes(id))).toEqual([]);
    const noQuiz = chinaGeo.filter((id) => {
      const node = kb.nodes.find((n) => n.id === id);
      return node === undefined || node.usedBy.questions.length === 0;
    });
    expect(noQuiz).toEqual([]);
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

  it("难度字段完整合法：每道题都有 difficulty，且只可能是三档之一", () => {
    const bad = quiz.questions
      .filter((q) => !["easy", "mid", "hard"].includes(q.difficulty))
      .map((q) => q.id);
    expect(bad).toEqual([]);
  });
});

describe("难度数据完整性", () => {
  it("每个单词都有合法的 difficulty（缺省按易处理，构建脚本必须写出该字段）", () => {
    const bad = words.words
      .filter((w) => !["easy", "mid", "hard"].includes(w.difficulty))
      .map((w) => w.id);
    expect(bad).toEqual([]);
  });

  it("内建学科题的 level 只能是三档或未填", () => {
    const bad = BANK.filter((q) => q.level != null && !["easy", "mid", "hard"].includes(q.level));
    expect(bad.map((q) => q.q)).toEqual([]);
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
    expect(withKb).toBe(quiz.questions.length);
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

describe("知识点正文渲染（真实数据）", () => {
  it("所有节点的正文渲染后都不残留 ** 星号", () => {
    const dirty: string[] = [];
    for (const n of kb.nodes) {
      const html = renderKbBody(n.body);
      if (html.includes("**")) dirty.push(n.id);
    }
    expect(dirty).toEqual([]);
  });

  it("每行表格都被解析成 table，不留下裸竖线段落", () => {
    const stray: string[] = [];
    for (const n of kb.nodes) {
      const html = renderKbBody(n.body);
      // 段落/列表里出现 | 开头，说明表格没被接住
      for (const m of html.matchAll(/<(?:p|div) class="kb-(?:p|li)">(\|[^<]*)/g)) {
        stray.push(`${n.id}: ${m[1]?.slice(0, 20)}`);
      }
    }
    expect(stray).toEqual([]);
  });

  it("含表格的知识点确实生成了 table 元素", () => {
    const withTable = kb.nodes.filter((n) => /^\s*\|/m.test(n.body)).map((n) => n.id);
    expect(withTable.length).toBeGreaterThan(0);
    const missing = withTable.filter((id) => {
      const n = kb.nodes.find((x) => x.id === id)!;
      return !renderKbBody(n.body).includes('<table class="kb-table">');
    });
    expect(missing).toEqual([]);
  });
});

describe("知识点外部链接", () => {
  it("所有 links 都是 http(s)，且 label/url 非空", () => {
    const bad: string[] = [];
    for (const n of kb.nodes) {
      for (const l of n.links) {
        if (!/^https?:\/\//i.test(l.url)) bad.push(`${n.id}: 非 http(s) ${l.url}`);
        if (!l.label.trim()) bad.push(`${n.id}: 空标题 ${l.url}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("同一节点的链接不重复", () => {
    const dup: string[] = [];
    for (const n of kb.nodes) {
      const urls = n.links.map((l) => l.url);
      if (new Set(urls).size !== urls.length) dup.push(n.id);
    }
    expect(dup).toEqual([]);
  });
});
