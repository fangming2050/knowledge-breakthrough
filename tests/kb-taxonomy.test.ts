/** 知识卡册分类规则的单测：专题归属、摘要抽取、卡片派生。 */
import { describe, expect, it } from "vitest";
import {
  ATLAS_SUBJECTS,
  ATLAS_TOPICS,
  briefOf,
  buildAtlasCards,
  cardNo,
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
});
