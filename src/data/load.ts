/**
 * 数据加载：词库 / 语文题库 / 知识库。
 *
 * 逻辑与原版 index.html 的 initWords() / initQuiz() / initKnowledge() 一一对应：
 *   1. 先读 window.*_BUNDLE（同步，file:// 可用）
 *   2. http(s) 下再 fetch ./xxx.json 覆盖，线上改 JSON 立即生效
 *   3. 都拿不到就返回 null，由 UI 停用对应入口
 *
 * normalize 函数负责 schema 校验与去重，脏数据不会流进组件。
 */
import {
  normalizeKb,
  normalizeQuiz,
  normalizeWords,
} from "../lib/index.js";
import type { KbData, QuizData, WordData } from "../lib/types.js";

export interface Loaded<T> {
  data: T | null;
  source: string;
}

const isFileProtocol = (): boolean => location.protocol === "file:";

async function fetchJson(name: string): Promise<unknown> {
  const res = await fetch("./" + name, { cache: "no-store" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

export async function loadWords(): Promise<Loaded<WordData>> {
  let data: WordData | null = null;
  let source = "";
  try {
    if (window.WORD_BUNDLE) data = normalizeWords(window.WORD_BUNDLE);
  } catch (e) {
    console.warn("[词库] 内嵌副本无效：", (e as Error).message);
  }
  if (data) source = "words.bundle.js";

  if (!isFileProtocol()) {
    try {
      data = normalizeWords(await fetchJson("words.json"));
      source = "words.json";
    } catch (e) {
      console.warn("[词库] words.json 加载失败，改用内嵌副本：", (e as Error).message);
    }
  }
  if (!data) console.warn("[词库] 没有可用词库，英语词卡入口已停用");
  else console.info(`[词库] 来源 ${source}，${data.words.length} 个单词`);
  return { data, source };
}

export async function loadQuiz(): Promise<Loaded<QuizData>> {
  let data: QuizData | null = null;
  let source = "";
  try {
    if (window.QUIZ_BUNDLE) data = normalizeQuiz(window.QUIZ_BUNDLE);
  } catch (e) {
    console.warn("[语文题库] 内嵌副本无效：", (e as Error).message);
  }
  if (data) source = "quiz.bundle.js";

  if (!isFileProtocol()) {
    try {
      data = normalizeQuiz(await fetchJson("quiz.json"));
      source = "quiz.json";
    } catch (e) {
      console.warn("[语文题库] quiz.json 加载失败，改用内嵌副本：", (e as Error).message);
    }
  }
  if (!data) console.warn("[语文题库] 没有可用题库，语文专题入口已停用");
  else console.info(`[语文题库] 来源 ${source}，${data.questions.length} 道题`);
  return { data, source };
}

export async function loadKnowledge(): Promise<Loaded<KbData>> {
  let data: KbData | null = null;
  let source = "";
  try {
    if (window.KB_BUNDLE) data = normalizeKb(window.KB_BUNDLE);
  } catch (e) {
    console.warn("[知识库] 内嵌副本无效：", (e as Error).message);
  }
  if (data) source = "knowledge.bundle.js";

  if (!isFileProtocol()) {
    try {
      data = normalizeKb(await fetchJson("knowledge.json"));
      source = "knowledge.json";
    } catch (e) {
      console.warn("[知识库] knowledge.json 加载失败，改用内嵌副本：", (e as Error).message);
    }
  }
  if (!data) console.warn("[知识库] 没有可用知识库，延伸阅读入口已停用");
  else console.info(`[知识库] 来源 ${source}，${data.nodes.length} 个知识点`);
  return { data, source };
}
