/**
 * 知识卡册的「学科 + 专题」分类。
 *
 * 为什么单独抽一个模块：
 *   - 分类依据来自数据本身（语文按 type、地理按 tags+标题、英语按 tags），
 *     这种启发式规则必须可单测，不能埋在组件里靠肉眼验收。
 *   - 设计稿（design/knowledge-atlas.html）与真实页面共用同一套专题清单，
 *     抽出来后两边不会各写一份、慢慢漂移。
 *
 * 专题顺序即界面顺序：语文把 100 张的「成语」放第一，
 * 地理把 29 张的「中国地理」放第一，符合数据量直觉。
 */
import type { KbData, KbNode } from "./types.js";

/** 卡册里的三本「册子」。颜色沿用题库学科色，不引入新色相。 */
export interface AtlasSubject {
  id: string;
  label: string;
  /** CSS 变量引用，如 "var(--coral)" */
  color: string;
  /** 选中态/书脊底色 */
  soft: string;
  /** 书脊上的一个字 */
  glyph: string;
  desc: string;
}

export const ATLAS_SUBJECTS: readonly AtlasSubject[] = [
  { id: "chinese", label: "语文", color: "var(--coral)", soft: "var(--coral-soft)", glyph: "文", desc: "成语 · 人物 · 典籍 · 教材知识点" },
  { id: "math", label: "数学", color: "var(--sky)", soft: "var(--sky-soft)", glyph: "数", desc: "小学 · 初中教材知识点" },
  { id: "english", label: "英语", color: "var(--grape)", soft: "#e7defb", glyph: "A", desc: "语法 · 句型 · 教材知识点" },
  { id: "geography", label: "地理", color: "var(--sun-dot, #e0a018)", soft: "var(--sun-soft)", glyph: "地", desc: "中国地理 · 自然 · 人文 · 教材知识点" },
  { id: "history", label: "历史", color: "var(--coral-deep)", soft: "var(--coral-soft)", glyph: "史", desc: "七年级 · 八年级 · 九年级" },
  { id: "physics", label: "物理", color: "var(--sky)", soft: "var(--sky-soft)", glyph: "理", desc: "八年级 · 九年级教材知识点" },
  { id: "chemistry", label: "化学", color: "var(--mint)", soft: "var(--mint-soft)", glyph: "化", desc: "九年级教材知识点" },
  { id: "biology", label: "生物", color: "#e0a018", soft: "var(--sun-soft)", glyph: "生", desc: "七年级 · 八年级教材知识点" },
  { id: "civics", label: "思政", color: "var(--grape)", soft: "#e7defb", glyph: "思", desc: "道德与法治 · 七至九年级" },
  { id: "general", label: "通用", color: "var(--ink-3)", soft: "var(--paper-2)", glyph: "通", desc: "跨教材的通用知识点" },
];

const PRIMARY_GRADES = ["一年级", "二年级", "三年级", "四年级", "五年级", "六年级"];
const JUNIOR_GRADES = ["七年级", "八年级", "九年级"];
const ENGLISH_GRADES = PRIMARY_GRADES.slice(2).concat(JUNIOR_GRADES);
const GENERAL_GRADES = ["四年级", "五年级", "六年级", "九年级"];

/** 每个学科下的专题（顺序 = 界面顺序）。K12 卡按年级分页，精写卡沿用原专题。 */
export const ATLAS_TOPICS: Record<string, readonly string[]> = {
  chinese: ["成语", "人物", "作品", "典籍", ...PRIMARY_GRADES, ...JUNIOR_GRADES],
  math: [...PRIMARY_GRADES, ...JUNIOR_GRADES],
  english: ["时态", "疑问句", "情态动词", "语法总览", ...ENGLISH_GRADES],
  geography: ["中国地理", "自然地理", "人文地理", "地理技术", "地理总论", ...JUNIOR_GRADES],
  history: JUNIOR_GRADES,
  physics: ["八年级", "九年级"],
  chemistry: ["九年级"],
  biology: ["七年级", "八年级"],
  civics: JUNIOR_GRADES,
  general: GENERAL_GRADES,
};

/** 知识点类型 → 中文标签（与 KbModal 的 KB_TYPE_LABEL 保持一致）。 */
export const KB_TYPE_LABEL: Record<string, string> = {
  person: "人物",
  work: "作品",
  book: "典籍",
  idiom: "成语",
  concept: "概念",
  event: "事件",
  place: "地点",
  word: "词语",
  fact: "常识",
  method: "方法",
  thinking: "思维",
};

/** 类型徽章配色：fill + ink 双通道，复用难度徽章的三件套约定。 */
export const KB_TYPE_STYLE: Record<string, { bg: string; fg: string }> = {
  person: { bg: "var(--sky-soft)", fg: "#165e7d" },
  work: { bg: "var(--sun-soft)", fg: "#8a5c07" },
  idiom: { bg: "var(--coral-soft)", fg: "#a32e18" },
  book: { bg: "#e7defb", fg: "#5b3d9b" },
  concept: { bg: "var(--mint-soft)", fg: "#1b6b46" },
  fact: { bg: "var(--paper-2)", fg: "#795a45" },
  method: { bg: "var(--sky-soft)", fg: "#165e7d" },
  thinking: { bg: "#e7defb", fg: "#5b3d9b" },
};

/** 归一化后的知识点，带卡册所需的派生字段。 */
export interface AtlasCard {
  id: string;
  title: string;
  subject: string;
  type: string;
  topic: string;
  tags: string[];
  /** 一句话摘要，用于卡片正面 */
  brief: string;
  /** 关联知识点数量（outlinks + backlinks） */
  links: number;
  /** 出现在多少道题/词卡里 */
  used: number;
  /** K12 教材卡带年级标签，精写卡没有 */
  source: "manual" | "k12";
  grade?: string;
  gradeBand?: string;
  node: KbNode;
}

/** 把精写知识库与 K12 教材知识库合成一份，id 冲突时以后者为准。 */
export function mergeKbData(...sets: (KbData | null | undefined)[]): KbData {
  const nodes: KbNode[] = [];
  const indexById: Record<string, number> = {};
  for (const set of sets) {
    if (!set) continue;
    for (const node of set.nodes) {
      const prev = indexById[node.id];
      if (typeof prev === "number") nodes[prev] = node;
      else {
        indexById[node.id] = nodes.length;
        nodes.push(node);
      }
    }
  }
  return { version: 1, nodes, indexById };
}

/**
 * 判定一个知识点属于哪个专题。
 *
 * 语文：直接用 type 字段（idiom/person/work/book），最可靠。
 * 地理：先看 tags，再看标题里的地名/地貌关键词。
 * 英语：按 tags 里的语法点，顺序保证「疑问句」不被「时态」抢走。
 */
export function topicOf(node: KbNode): string {
  // K12 教材知识点按年级分页；年级专题在 ATLAS_TOPICS 里按学科登记
  if (node.source === "k12") return node.grade || node.gradeBand || "教材知识点";
  if (node.subject === "chinese") {
    const label = KB_TYPE_LABEL[node.type];
    return label && ATLAS_TOPICS.chinese?.includes(label) ? label : "作品";
  }

  if (node.subject === "geography") {
    const tags = node.tags;
    const title = node.title;
    if (
      tags.includes("中国地理") ||
      /中国|省|市|高原|平原|盆地|山脉|黄河|长江|珠江|青藏|黄土|云贵|内蒙古|塔里木|四川|台湾|海南/.test(title)
    )
      return "中国地理";
    if (tags.includes("人文地理学") || tags.includes("人口") || tags.includes("城市地理")) return "人文地理";
    if (
      tags.includes("地理信息技术") ||
      tags.includes("3S") ||
      tags.includes("GIS") ||
      tags.includes("地图学") ||
      tags.includes("遥感")
    )
      return "地理技术";
    if (
      tags.includes("自然地理学") ||
      tags.includes("地貌学") ||
      tags.includes("气候") ||
      tags.includes("河流") ||
      tags.includes("湖泊") ||
      tags.includes("水文") ||
      tags.includes("地形")
    )
      return "自然地理";
    return "地理总论";
  }

  if (node.subject === "english") {
    const tags = node.tags;
    if (tags.includes("情态动词") || tags.includes("can")) return "情态动词";
    if (tags.includes("时态") || tags.includes("将来时") || tags.includes("一般现在时") || tags.includes("be动词"))
      return "时态";
    if (tags.includes("疑问句") || tags.includes("疑问词") || tags.includes("what") || tags.includes("where"))
      return "疑问句";
    return "语法总览";
  }

  return "其他";
}

/** 正文里「英语/地理/语法/索引」这类标签没有区分度，卡片上不显示。 */
const NOISE_TAGS = new Set(["英语", "地理", "语文", "语法", "索引", "四年级", "七年级", "八年级", "九年级"]);

/** 从正文抽一句人话做卡片摘要；去掉双链语法与 Markdown 记号。 */
export function briefOf(body: string): string {
  const plain = body
    .replace(/\[\[([^\]|]*\|)?([^\]]*)\]\]/g, "$2")
    // 整行 Markdown 标题（## / ###）直接丢掉，不能只吃行首 # 号，
    // 否则「## 读文要点」会把「读文要点」混进卡片摘要。
    .replace(/^\s*#{1,6}[^\n]*/gm, "")
    .replace(/^\s*[-*>]\s?/gm, "")
    .replace(/\n+/g, " ")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const first = plain.match(/^.{0,52}?[。！？]/);
  return (first ? first[0] : plain.slice(0, 52)).slice(0, 60);
}

/** 把原始 KbData 转成卡片墙要用的数据（只做一次，组件里直接用）。 */
export function buildAtlasCards(data: KbData): AtlasCard[] {
  return data.nodes.map((node) => ({
    id: node.id,
    title: node.title,
    subject: node.subject,
    type: node.type,
    topic: topicOf(node),
    tags: node.tags
      .filter((t) => (node.source === "k12" ? t !== "教材" && t !== node.gradeBand : !NOISE_TAGS.has(t)))
      .slice(0, 5),
    brief: briefOf(node.body),
    links: node.outlinks.length + node.backlinks.length,
    used: node.usedBy.questions.length + node.usedBy.words.length,
    source: node.source === "k12" ? "k12" : "manual",
    grade: node.grade,
    gradeBand: node.gradeBand,
    node,
  }));
}

/** 卡片编号，用于「No.001」贴纸；传入卡片在数据里的下标。 */
export function cardNo(index: number): string {
  return "No." + String(index + 1).padStart(3, "0");
}
