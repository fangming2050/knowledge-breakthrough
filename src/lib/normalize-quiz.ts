/**
 * 语文题库的校验与归一化。
 *
 * 与词库同构：原始 JSON 进、结构完整的 `QuizData` 出。
 * 校验要点：每题必须恰好 4 个非空不重复选项、`a` 必须是 0~3 的整数、id 去重。
 */

import type { QuizCategory, QuizData, QuizQuestion } from "./types.js";
import { isPlainObject, num, str, toDifficulty, toStringArray } from "./utils.js";

const MIN_QUESTIONS = 4;
const OPTION_COUNT = 4;

function normalizeCategory(raw: unknown): QuizCategory | null {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
  if (!id || !label) return null;
  return {
    id,
    label,
    color: str(raw, "color") || "#2E96C4",
    desc: str(raw, "desc"),
    order: num(raw, "order"),
  };
}

function normalizeQuestion(raw: unknown): QuizQuestion | null {
  if (!isPlainObject(raw)) return null;

  const q = typeof raw["q"] === "string" ? raw["q"].trim() : "";
  if (!q) return null;

  const rawOptions = raw["o"];
  if (!Array.isArray(rawOptions) || rawOptions.length !== OPTION_COUNT) return null;
  const options: string[] = [];
  for (const opt of rawOptions) {
    if (typeof opt !== "string" || !opt.trim()) return null;
    options.push(opt.trim());
  }
  // 选项重复会让「唯一正确答案」失效，直接丢弃整题
  const unique = new Set(options.map((o) => o.toLowerCase()));
  if (unique.size !== OPTION_COUNT) return null;

  const a = Number(raw["a"]);
  if (!Number.isInteger(a) || a < 0 || a >= OPTION_COUNT) return null;

  return {
    id: str(raw, "id"),
    category: str(raw, "category") || "poetry",
    q,
    o: options,
    a,
    tip: str(raw, "tip"),
    src: str(raw, "src"),
    kb: toStringArray(raw["kb"]),
    // 数据源里手填的 level；没填就是 "easy"
    difficulty: toDifficulty(raw["level"]),
  };
}

/**
 * 校验并归一化题库。
 * @throws 当结构不对或有效题目不足 4 道时抛错（调用方负责回退）。
 */
export function normalizeQuiz(raw: unknown): QuizData {
  if (!isPlainObject(raw) || !Array.isArray(raw["questions"])) {
    throw new Error("缺少 questions 数组");
  }

  const categories: QuizCategory[] = Array.isArray(raw["categories"])
    ? raw["categories"]
        .map(normalizeCategory)
        .filter((c): c is QuizCategory => c !== null)
        .sort((a, b) => a.order - b.order)
    : [];

  const seen = new Set<string>();
  const questions: QuizQuestion[] = [];
  for (const item of raw["questions"]) {
    // 缺 id 时用序号补，但不能与已有 id 撞车（沿用本文件的历史行为）
    const missingId = !(isPlainObject(item) && str(item, "id"));
    const parsed = normalizeQuestion(item);
    if (!parsed) continue;
    let id = parsed.id;
    if (!id) {
      let n = seen.size;
      while (seen.has(`q${n}`)) n++;
      id = `q${n}`;
    }
    if (seen.has(id)) continue;
    seen.add(id);
    // xlsx 工作流（raw-quiz-bank/）要求 id 稳定，经 Excel 编辑的题库一律显式带 id，
    // 静默补号会让缺 id 的题悄悄混进题库，这里直接报错。
    if (missingId) {
      throw new Error(`题库存在缺 id 的题目：「${parsed.q.slice(0, 24)}」`);
    }
    questions.push({ ...parsed, id });
  }

  if (questions.length < MIN_QUESTIONS) {
    throw new Error(`有效语文题不足 ${MIN_QUESTIONS} 道，无法组成四选一`);
  }

  return { version: num(raw, "version") || 1, categories, questions };
}
