/**
 * 英语词库的校验与归一化。
 *
 * 输入是原始 JSON（`unknown`），输出保证结构完整的 `WordData`。
 * 任何一条脏数据都只会被丢弃或降级，不会抛出到调用方——最坏情况是抛错，
 * 由调用方回退到内嵌副本或停用入口。
 */

import type { Book, Stage, Topic, Word, WordData } from "./types.js";
import { isPlainObject, num, str, toDifficulty, toStringArray } from "./utils.js";

/** 四选一至少需要 4 个词，否则组不出题。 */
const MIN_WORDS = 4;

const TOPIC_PALETTE = ["#F05436", "#FFC53D", "#2E96C4", "#279A64", "#7B5BC4", "#FFDBD0"];

/**
 * 去重键：主题词与教材词分别计数。
 * 同一个词既在教材里又在主题里时，两张卡都保留（用途不同）。
 */
function dedupeKey(w: Word): string {
  return (w.stage === "theme" ? "T:" : "B:") + w.word.toLowerCase();
}

function normalizeWord(raw: unknown): Word | null {
  if (!isPlainObject(raw)) return null;
  const word = typeof raw["word"] === "string" ? raw["word"].trim() : "";
  const meaning = typeof raw["meaning"] === "string" ? raw["meaning"].trim() : "";
  if (!word || !meaning) return null;

  return {
    id: str(raw, "id") || word.toLowerCase().replace(/\s+/g, "_"),
    word,
    meaning,
    phonetic: str(raw, "phonetic"),
    pos: str(raw, "pos"),
    gloss: str(raw, "gloss") || meaning,
    example: str(raw, "example"),
    exampleCn: str(raw, "exampleCn"),
    topic: str(raw, "topic"),
    level: num(raw, "level") || 1,
    // 词条也能手填难度（词库 JSON 的 level 是「册内序号」，不是难度，别混用）
    difficulty: toDifficulty(raw["difficulty"]),
    isPhrase: raw["isPhrase"] === true,
    book: str(raw, "book"),
    stage: str(raw, "stage") || "all",
    grade: num(raw, "grade"),
    term: num(raw, "term"),
    edition: str(raw, "edition"),
    unit: str(raw, "unit"),
    unitTitle: str(raw, "unitTitle"),
    source: str(raw, "source"),
    alsoIn: toStringArray(raw["alsoIn"]),
  };
}

function normalizeTopic(raw: unknown): Topic | null {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
  if (!id || !label) return null;
  return {
    id,
    label,
    color: str(raw, "color") || "#2E96C4",
    fullLabel: str(raw, "fullLabel") || label,
    stage: str(raw, "stage") || "all",
    kind: str(raw, "kind") || "theme",
    grade: num(raw, "grade"),
    term: num(raw, "term"),
    order: num(raw, "order"),
    wordCount: num(raw, "wordCount"),
  };
}

function normalizeStage(raw: unknown): Stage | null {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
  if (!id || !label) return null;
  return { id, label, color: str(raw, "color") || "#2E96C4", order: num(raw, "order") };
}

function normalizeBook(raw: unknown): Book | null {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  if (!id) return null;
  return {
    id,
    title: str(raw, "title") || id,
    shortLabel: str(raw, "shortLabel"),
    stage: str(raw, "stage"),
    grade: num(raw, "grade"),
    term: num(raw, "term"),
    edition: str(raw, "edition"),
  };
}

/** 从单词列表反推主题（老版本词库没有 topics 字段时的兜底）。 */
function topicsFromWords(words: Word[]): Topic[] {
  const ids: string[] = [];
  for (const w of words) {
    if (w.topic && !ids.includes(w.topic)) ids.push(w.topic);
  }
  return ids.map((id, i) => ({
    id,
    label: id,
    color: TOPIC_PALETTE[i % TOPIC_PALETTE.length] as string,
    fullLabel: id,
    stage: "all",
    kind: "theme",
    grade: 0,
    term: 0,
    order: i,
    wordCount: 0,
  }));
}

/**
 * 校验并归一化词库。
 * @throws 当词库为空、结构不对、或有效单词不足 4 个时抛错（调用方负责回退）。
 */
export function normalizeWords(raw: unknown): WordData {
  if (!isPlainObject(raw) || !Array.isArray(raw["words"])) {
    throw new Error("缺少 words 数组");
  }

  const seen = new Set<string>();
  const words: Word[] = [];
  for (const item of raw["words"]) {
    const w = normalizeWord(item);
    if (!w) continue;
    const key = dedupeKey(w);
    if (seen.has(key)) continue;
    seen.add(key);
    words.push(w);
  }
  if (words.length < MIN_WORDS) {
    throw new Error(`有效单词不足 ${MIN_WORDS} 个，无法组成四选一`);
  }

  let topics: Topic[] = [];
  if (Array.isArray(raw["topics"])) {
    topics = raw["topics"]
      .map(normalizeTopic)
      .filter((t): t is Topic => t !== null);
  }
  if (topics.length === 0) topics = topicsFromWords(words);

  let stages: Stage[] = [];
  if (Array.isArray(raw["stages"])) {
    stages = raw["stages"]
      .map(normalizeStage)
      .filter((s): s is Stage => s !== null)
      .sort((a, b) => a.order - b.order);
  }
  if (stages.length === 0) stages = [{ id: "all", label: "全部", color: "#2E96C4", order: 0 }];

  const books: Book[] = Array.isArray(raw["books"])
    ? raw["books"].map(normalizeBook).filter((b): b is Book => b !== null)
    : [];

  return { topics, words, stages, books };
}
