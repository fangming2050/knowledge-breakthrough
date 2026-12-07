/**
 * 句子跟读句库。
 *
 * 数据源是 raw-quiz-bank/english-sentences.xlsx，由 sentences-to-ts.mjs 生成到
 * 下方标记块内。**要增删句子请改表格**，再跑 `npm run sentences`，不要手改标记块
 * （下次生成会被覆盖）。
 *
 * 为什么用 .ts 而不是 JSON：句子在首屏就要用到，走 fetch 会多一次往返；
 * 而且句子数量少，打进 bundle 的体积可以忽略。
 */
import type { Sentence } from "../lib/types.js";

export const SENTENCE_TOPIC_LABEL = "句子跟读";

export const SENTENCES: readonly Sentence[] = [
  // >>> 句子库 BEGIN（由 sentences-to-ts.mjs 生成，请勿手改）
  { id: "en-s001", en: "What would you like to eat?", cn: "你想吃什么？", note: "点餐时常用的问句，句尾上扬" },
  { id: "en-s002", en: "I'd like a sandwich, please.", cn: "我想要一个三明治，谢谢。", note: "礼貌回答，逗号处稍作停顿" },
  // <<< 句子库 END
];
