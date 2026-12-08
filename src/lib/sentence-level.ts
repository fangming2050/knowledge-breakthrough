/**
 * 英语句子跟读的「年级 + 册别」筛选规则。
 *
 * 单独抽成纯函数是为了：① SentenceView 与单测共用同一套真相来源；
 * ② 通用句（grade=null，如点餐对话）的归属规则只在这里定义一次。
 *
 * 语义：年级与册别都是句子的教材属性，null 表示不属于任何教材，
 * 因此只在对应维度选「全部」时才出现。选了具体年级/册别就是精确匹配。
 */
import type { Sentence } from "./types.js";

export type GradeFilter = number | "all";
export type TermFilter = "上" | "下" | "all";

const GRADE_NAMES: Record<number, string> = {
  1: "一年级",
  2: "二年级",
  3: "三年级",
  4: "四年级",
  5: "五年级",
  6: "六年级",
};

/** 年级胶囊的显示文字，未收录的年级直接写「N年级」 */
export function gradeLabel(grade: number): string {
  return GRADE_NAMES[grade] ?? `${grade}年级`;
}

/** 数据里实际出现过的年级，升序去重 */
export function gradeOptions(sentences: readonly Sentence[]): number[] {
  return [...new Set(sentences.map((s) => s.grade).filter((g): g is number => g !== null))].sort(
    (a, b) => a - b,
  );
}

/** 指定年级下每个册别各有多少句；grade="all" 时统计所有年级 */
export function termCounts(
  sentences: readonly Sentence[],
  grade: GradeFilter,
): Record<"上" | "下", number> {
  const counts = { 上: 0, 下: 0 };
  for (const s of sentences) {
    if (grade !== "all" && s.grade !== grade) continue;
    if (s.term === "上" || s.term === "下") counts[s.term]++;
  }
  return counts;
}

/** 按年级 + 册别筛选，保留原顺序 */
export function filterSentences(
  sentences: readonly Sentence[],
  grade: GradeFilter,
  term: TermFilter,
): readonly Sentence[] {
  return sentences.filter(
    (s) => (grade === "all" || s.grade === grade) && (term === "all" || s.term === term),
  );
}

/** 某个年级 + 册别组合是否有句子（用于把空选项置灰） */
export function hasSentences(
  sentences: readonly Sentence[],
  grade: GradeFilter,
  term: TermFilter,
): boolean {
  return sentences.some(
    (s) => (grade === "all" || s.grade === grade) && (term === "all" || s.term === term),
  );
}
