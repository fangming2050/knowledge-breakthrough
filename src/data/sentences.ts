/**
 * 句子跟读实验句库。
 *
 * 现在只放两条，专门用来验证「读整句」的语音效果：
 * 语速、语调、连通读，和词卡读单个单词不是一回事。
 * 后续要扩量时把数组换成 JSON / 表格数据源即可，组件不用改。
 */
import type { Sentence } from "../lib/types.js";

export const SENTENCE_TOPIC_LABEL = "句子跟读";

export const SENTENCES: readonly Sentence[] = [
  {
    id: "en-s001",
    en: "What would you like to eat?",
    cn: "你想吃什么？",
    note: "点餐时常用的问句，句尾上扬",
  },
  {
    id: "en-s002",
    en: "I'd like a sandwich, please.",
    cn: "我想要一个三明治，谢谢。",
    note: "礼貌回答，逗号处稍作停顿",
  },
];
