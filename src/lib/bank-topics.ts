/**
 * 内建学科题库的「专题」定义与筛选。
 *
 * 背景：语文、英语的专题来自 quiz-data/ 的分类文件，而数学、科学、历史国学、
 * 地理常识这些内建科目本来没有专题概念——科目就是最细的粒度。
 * 地理常识题量涨到 200+ 之后需要按区域再分（地理总览 / 中国地理 / 世界地理），
 * 于是给 BankQuestion 加了可选的 `topic` 字段，本模块负责：
 *   - 声明哪些科目有专题、专题怎么叫、什么顺序
 *   - 按专题过滤题库
 *   - 给界面生成专题页签（含题数）
 *
 * 为什么不复用 quiz-data 的 categories：内建题写死在 bank.ts 里、没有 id/文件，
 * 硬塞进 quiz 的分类体系会让「题库来源」和「数据来源」两套真相打架。
 */

import type { BankQuestion } from "./types.js";

/** 一个内建科目下的专题。 */
export interface BankTopic {
  id: string;
  label: string;
}

/**
 * 内建科目的专题表。只有登记在这里的科目，界面上才会出现专题页签；
 * 其余科目保持「科目即全部题目」的老行为，不额外增加点击负担。
 */
export const BANK_TOPICS: Record<string, readonly BankTopic[]> = {
  地理常识: [
    { id: "overview", label: "地理总览" },
    { id: "china", label: "中国地理" },
    { id: "world", label: "世界地理" },
  ],
};

/** 该科目是否分了专题。 */
export function hasTopics(subject: string): boolean {
  return (BANK_TOPICS[subject]?.length ?? 0) > 0;
}

/** 取该科目的专题列表；没有专题时返回空数组。 */
export function topicsOf(subject: string): readonly BankTopic[] {
  return BANK_TOPICS[subject] ?? [];
}

/**
 * 按专题过滤内建题。
 *
 * - `topic === "all"` 返回该科目全部题目（包括没标 topic 的题）
 * - 其他值只返回 topic 完全匹配的题目
 * - 科目不分专题时，忽略 topic 直接返回全部，避免误筛成空池
 */
export function filterBankByTopic(
  questions: readonly BankQuestion[],
  subject: string,
  topic: string,
): BankQuestion[] {
  const scoped = questions.filter((q) => q.s === subject);
  if (topic === "all" || !hasTopics(subject)) return scoped;
  return scoped.filter((q) => q.topic === topic);
}

/** 生成专题页签（含题数），第一项恒为「全部专题」。 */
export function bankTopicTabs(
  questions: readonly BankQuestion[],
  subject: string,
): { id: string; label: string; count: number }[] {
  const topics = topicsOf(subject);
  if (!topics.length) return [];
  const scoped = questions.filter((q) => q.s === subject);
  const count = (id: string) =>
    id === "all" ? scoped.length : scoped.filter((q) => q.topic === id).length;
  return [
    { id: "all", label: "全部专题", count: scoped.length },
    ...topics.map((t) => ({ id: t.id, label: t.label, count: count(t.id) })),
  ];
}
