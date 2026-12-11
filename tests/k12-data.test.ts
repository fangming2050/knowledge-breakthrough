/** K12 教材知识点的构建产物校验：只在产物存在时运行（未跑 build:k12 的 checkout 会跳过）。 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { normalizeKb } from "../src/lib/normalize-kb.js";
import { ATLAS_SUBJECTS, ATLAS_TOPICS, buildAtlasCards } from "../src/lib/kb-taxonomy.js";

const file = resolve(process.cwd(), "k12-knowledge.json");
const describeK12 = existsSync(file) ? describe : describe.skip;

describeK12("K12 教材知识点产物", () => {
  const raw = JSON.parse(readFileSync(file, "utf8"));
  const data = normalizeKb(raw);
  const cards = buildAtlasCards(data);
  const subjectIds = new Set(ATLAS_SUBJECTS.map((s) => s.id));

  it("规模与来源正确，全部节点都标记为 k12", () => {
    expect(data.nodes.length).toBe(raw.nodes.length);
    expect(data.nodes.length).toBeGreaterThan(18000);
    expect(data.nodes.every((n) => n.source === "k12")).toBe(true);
  });

  it("学科都登记在卡册书架里，专题都落在对应清单里", () => {
    for (const n of data.nodes) expect(subjectIds.has(n.subject)).toBe(true);
    for (const c of cards) {
      const topics = ATLAS_TOPICS[c.subject] ?? [];
      expect(topics).toContain(c.topic);
    }
  });

  it("关系不指向不存在的知识点，也不自环", () => {
    const broken: string[] = [];
    for (const n of data.nodes) {
      expect(n.outlinks.includes(n.id)).toBe(false);
      for (const id of n.outlinks) if (data.indexById[id] === undefined) broken.push(`${n.id}→${id}`);
      for (const id of n.backlinks) if (data.indexById[id] === undefined) broken.push(`${id}→${n.id}`);
    }
    expect(broken).toEqual([]);
  });

  it("正文已转义，不会把外部文本当 HTML 执行", () => {
    for (const n of data.nodes) expect(n.body).not.toMatch(/<script|javascript:/i);
  });

  it("低置信度节点与教材出处都能在正文里找到", () => {
    const withWarning = data.nodes.find((n) => (n.confidence ?? 1) < 0.7 && n.body.includes("教材出处"));
    expect(withWarning).toBeDefined();
  });
});
