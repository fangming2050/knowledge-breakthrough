/**
 * 题目工厂 —— 「源题」→「运行态题目」。
 *
 * 不变式：源题 `o[0]` 恒为正确项，`a` 恒为 0。
 * 本模块唯一职责是把选项随机排列，并算出正确答案在新顺序里的下标。
 *
 * 这里刻意只保留一份真相：`answer` 是唯一判定依据，渲染、判题、道具
 * 全部读它，绝不回头用源题的 a。这样「显示位置」与「判定索引」永远一致。
 */

import type { RunQuestion, SourceQuestion } from "./types.js";
import type { Rng } from "./utils.js";
import { shuffle } from "./utils.js";

interface TaggedOption {
  text: string;
  orig: number;
}

/**
 * 把源题洗牌成运行态题目。
 *
 * @param src       源题（o[0] 为正确项）
 * @param avoidSlot 尽量避开的答案位置（-1 表示不限制）。
 *                  用于让相邻两题的正确答案不落在同一个字母，避免孩子按位置蒙。
 * @param rng       可注入随机源，测试时用固定序列
 */
export function makeQuestion(
  src: SourceQuestion,
  avoidSlot = -1,
  rng: Rng = Math.random,
): RunQuestion {
  const tagged: TaggedOption[] = src.o.map((text, orig) => ({ text, orig }));
  const correctOrig = src.a;

  let order: TaggedOption[] = [];
  let slot = -1;
  for (let tries = 0; tries < 8; tries++) {
    order = shuffle(tagged, rng);
    slot = order.findIndex((x) => x.orig === correctOrig);
    if (slot === -1) {
      // 源题不满足「a 指向有效下标」的不变式，属于上游构造错误
      throw new Error(`makeQuestion: 源题 a=${correctOrig} 越界，题目「${src.q}」`);
    }
    if (slot !== avoidSlot) break;
  }

  return {
    q: src.q,
    s: src.s,
    tip: src.tip,
    key: src.key || src.q,
    type: src.type ?? "text",
    word: src.word ?? null,
    qmode: src.qmode ?? "",
    kb: Array.isArray(src.kb) ? src.kb.slice() : [],
    options: order.map((x) => x.text),
    answer: slot,
    // 上游没给难度就按「易」——漏标不该让题目凭空变难
    difficulty: src.difficulty ?? "easy",
  };
}
