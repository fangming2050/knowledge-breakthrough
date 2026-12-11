/** 知识卡册分类规则的单测：专题归属、摘要抽取、卡片派生。 */
import { describe, expect, it } from "vitest";
import {
  ATLAS_SUBJECTS,
  ATLAS_TOPICS,
  briefOf,
  buildAtlasCards,
  cardNo,
  mergeKbData,
  topicOf,
} from "../src/lib/kb-taxonomy.js";
import type { KbData, KbNode } from "../src/lib/types.js";

function node(patch: Partial<KbNode> & Pick<KbNode, "id" | "title" | "subject" | "type">): KbNode {
  return {
    tags: [],
    aliases: [],
    links: [],
    body: "",
    outlinks: [],
    backlinks: [],
    linkLabels: {},
    usedBy: { questions: [], words: [] },
    ...patch,
  };
}

describe("topicOf", () => {
  it("语文按作品类型归档", () => {
    expect(topicOf(node({ id: "1", title: "百折不回", subject: "chinese", type: "idiom" }))).toBe("成语");
    expect(topicOf(node({ id: "2", title: "白居易", subject: "chinese", type: "person" }))).toBe("人物");
    expect(topicOf(node({ id: "3", title: "爱莲说", subject: "chinese", type: "work" }))).toBe("作品");
    expect(topicOf(node({ id: "4", title: "左传", subject: "chinese", type: "book" }))).toBe("典籍");
  });

  it("未知类型兜到作品，不会漏出没登记的专题", () => {
    expect(topicOf(node({ id: "5", title: "?", subject: "chinese", type: "event" }))).toBe("作品");
  });

  it("地理：中国地理优先于自然地理", () => {
    expect(
      topicOf(node({ id: "g1", title: "黄河", subject: "geography", type: "concept", tags: ["地理", "河流", "中国地理"] })),
    ).toBe("中国地理");
    expect(topicOf(node({ id: "g2", title: "东北平原", subject: "geography", type: "concept" }))).toBe("中国地理");
  });

  it("地理：按标签分到人文 / 技术 / 自然 / 总论", () => {
    expect(topicOf(node({ id: "g3", title: "人口", subject: "geography", type: "concept", tags: ["人文地理学"] }))).toBe("人文地理");
    expect(topicOf(node({ id: "g4", title: "GIS", subject: "geography", type: "concept", tags: ["地理信息技术"] }))).toBe("地理技术");
    expect(topicOf(node({ id: "g5", title: "地貌学", subject: "geography", type: "concept", tags: ["地貌学"] }))).toBe("自然地理");
    expect(topicOf(node({ id: "g6", title: "地理学", subject: "geography", type: "concept" }))).toBe("地理总论");
  });

  it("英语：疑问句不会被时态抢走，顺序稳定", () => {
    expect(topicOf(node({ id: "e1", title: "What 特殊疑问句", subject: "english", type: "concept", tags: ["句型", "疑问词"] }))).toBe("疑问句");
    expect(topicOf(node({ id: "e2", title: "一般将来时 will", subject: "english", type: "concept", tags: ["时态", "将来时"] }))).toBe("时态");
    expect(topicOf(node({ id: "e3", title: "情态动词 can", subject: "english", type: "concept", tags: ["情态动词"] }))).toBe("情态动词");
    expect(topicOf(node({ id: "e4", title: "语法地图", subject: "english", type: "concept", tags: ["语法"] }))).toBe("语法总览");
  });

  it("K12 教材卡按年级归档，不受精写卡的学科规则干扰", () => {
    expect(
      topicOf(node({ id: "k12-1", title: "勾股定理", subject: "math", type: "concept", source: "k12", grade: "八年级" })),
    ).toBe("八年级");
    expect(
      topicOf(node({ id: "k12-2", title: "李白", subject: "chinese", type: "fact", source: "k12", gradeBand: "小学" })),
    ).toBe("小学");
  });

  it("每个专题都落在登记过的清单里", () => {
    for (const s of ATLAS_SUBJECTS) {
      const topics = ATLAS_TOPICS[s.id] ?? [];
      expect(topics.length).toBeGreaterThan(0);
      expect(topics.includes("all")).toBe(false);
    }
  });
});

describe("briefOf", () => {
  it("去掉双链语法与 Markdown 记号，抽第一句", () => {
    const body = "## 标题\n「出淤泥而不染」是千古名句。[[cn-zhou-dun-yi|周敦颐]]是北宋理学家。";
    expect(briefOf(body)).toBe("「出淤泥而不染」是千古名句。");
  });

  it("没有句号时截断到 60 字以内", () => {
    expect(briefOf("无".repeat(200)).length).toBeLessThanOrEqual(60);
  });
});

describe("buildAtlasCards", () => {
  it("派生字段正确：标签去噪、数量统计", () => {
    const n = node({
      id: "x",
      title: "黄河",
      subject: "geography",
      type: "concept",
      tags: ["地理", "河流", "中国地理"],
      body: "黄河全长约 5464 千米。",
      outlinks: ["a", "b"],
      backlinks: ["c"],
      usedBy: { questions: ["q1"], words: [] },
    });
    const data: KbData = { version: 1, nodes: [n], indexById: { x: 0 } };
    const [card] = buildAtlasCards(data);
    expect(card?.topic).toBe("中国地理");
    expect(card?.tags).toEqual(["河流", "中国地理"]);
    expect(card?.links).toBe(3);
    expect(card?.used).toBe(1);
    expect(card?.brief).toBe("黄河全长约 5464 千米。");
    expect(card?.node).toBe(n);
  });

  it("卡片编号补零到三位", () => {
    expect(cardNo(0)).toBe("No.001");
    expect(cardNo(99)).toBe("No.100");
    expect(cardNo(227)).toBe("No.228");
  });

  it("K12 卡保留年级标签，但去掉「教材」这类噪声标签", () => {
    const n = node({
      id: "k12-3",
      title: "分数的加减法",
      subject: "math",
      type: "method",
      source: "k12",
      grade: "五年级",
      gradeBand: "小学",
      tags: ["五年级", "小学", "教材"],
      body: "## 学习目标\n- 掌握同分母分数加减法",
    });
    const [card] = buildAtlasCards({ version: 1, nodes: [n], indexById: { "k12-3": 0 } });
    expect(card?.topic).toBe("五年级");
    expect(card?.grade).toBe("五年级");
    expect(card?.tags).toEqual(["五年级"]);
    expect(card?.brief).toContain("掌握同分母分数加减法");
  });
});

describe("mergeKbData", () => {
  it("先精写卡后教材卡，同 id 后者覆盖且索引仍正确", () => {
    const a: KbData = {
      version: 1,
      nodes: [node({ id: "a", title: "精写", subject: "chinese", type: "work" })],
      indexById: { a: 0 },
    };
    const b: KbData = {
      version: 1,
      nodes: [
        node({ id: "b", title: "教材", subject: "math", type: "concept", source: "k12", grade: "一年级" }),
        node({ id: "a", title: "覆盖", subject: "math", type: "concept", source: "k12", grade: "一年级" }),
      ],
      indexById: { b: 0, a: 1 },
    };
    const merged = mergeKbData(a, b);
    expect(merged.nodes.map((n) => n.id)).toEqual(["a", "b"]);
    expect(merged.nodes[0]?.title).toBe("覆盖");
    expect(findIndex(merged, "b")).toBe(1);
  });
});

function findIndex(data: KbData, id: string): number | undefined {
  return data.indexById[id];
}
