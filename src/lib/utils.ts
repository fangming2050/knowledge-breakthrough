/**
 * 通用小工具：随机数、洗牌、HTML 转义。
 *
 * 所有随机函数都接受可注入的 `rng`，测试时可以传固定序列做确定性验证。
 */

export type Rng = () => number;

/** `[0, max)` 的整数。 */
export function rand(max: number, rng: Rng = Math.random): number {
  return Math.floor(rng() * max);
}

/** 从数组随机取一个（空数组返回 undefined，调用方需自行保证非空）。 */
export function pick<T>(arr: readonly T[], rng: Rng = Math.random): T | undefined {
  if (arr.length === 0) return undefined;
  return arr[rand(arr.length, rng)];
}

/**
 * Fisher–Yates 洗牌，返回新数组，不改动入参。
 * 洗牌质量直接影响「正确答案位置是否均匀」，所以固定用这个实现。
 */
export function shuffle<T>(arr: readonly T[], rng: Rng = Math.random): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = rand(i + 1, rng);
    const a = out[i] as T;
    const b = out[j] as T;
    out[i] = b;
    out[j] = a;
  }
  return out;
}

const ESC_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

/**
 * HTML 转义。来自 JSON / Markdown 的文本渲染前必须经过它，
 * 避免词库、题库内容被当成 HTML 执行。
 */
export function esc(input: unknown): string {
  const s = input == null ? "" : String(input);
  return s.replace(/[&<>"']/g, (c) => ESC_MAP[c] as string);
}

/** 把未知值收窄成「去空白的字符串」，否则给默认值。 */
export function str(obj: Record<string, unknown>, key: string, fallback = ""): string {
  const v = obj[key];
  return typeof v === "string" ? v.trim() : fallback;
}

/** 把未知值收窄成有限数字，否则给默认值 0。 */
export function num(obj: Record<string, unknown>, key: string): number {
  const v = Number(obj[key]);
  return Number.isFinite(v) ? v : 0;
}

/** 时长统一收窄成非负整数毫秒：脏数据不进证书。 */
function elapsedMs(ms: number): number {
  return Number.isFinite(ms) ? Math.max(0, Math.round(ms)) : 0;
}

/**
 * 证书上的闯关用时，保留到毫秒："12.345s"。
 * 用 round 而不是截断：performance.now() 给出 999.6ms 时截断会显示成 0.999s。
 */
export function formatElapsed(ms: number): string {
  const total = elapsedMs(ms);
  return `${Math.floor(total / 1000)}.${String(total % 1000).padStart(3, "0")}s`;
}

/** 读屏用的读法："12 秒 345 毫秒"，避免把 "12.345s" 念成小数。 */
export function spokenElapsed(ms: number): string {
  const total = elapsedMs(ms);
  return `${Math.floor(total / 1000)} 秒 ${total % 1000} 毫秒`;
}

/** 是否普通对象（排除 null 与数组）。 */
export function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** 把未知值收窄成字符串数组（过滤空项）。 */
export function toStringArray(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is string => typeof x === "string" && x.trim() !== "").map((x) => x.trim());
}

/**
 * 把数据源里手填的 `level` 收窄成难度三档。
 *
 * 数据源由作者手填，可能写 `"mid"`、`"中"`、`"medium"`、`"2"`，也可能根本不写。
 * 这里统一兜底成 `"easy"`：漏标不该让题目凭空变难，家长看一局全是「难」会以为
 * 题目出了问题。写错的值也不会报错打断加载，只是安静地退化到 easy。
 */
export function toDifficulty(v: unknown): "easy" | "mid" | "hard" {
  const s = typeof v === "string" ? v.trim().toLowerCase() : typeof v === "number" ? String(v) : "";
  if (s === "hard" || s === "难" || s === "3") return "hard";
  if (s === "mid" || s === "medium" || s === "中" || s === "2") return "mid";
  return "easy";
}
