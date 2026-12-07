/**
 * 按用户隔离的答题明细存储（IndexedDB）。
 *
 * 一条记录 = 一道题的作答结果，字段严格对应需求：
 *   答题id / 科目 / 专题 / 结果 / 耗时(ms) / 得分 / 时间戳
 * 另加 userId 用于在同一浏览器里区分不同用户。
 *
 * 设计约束：
 *   1. userId 没有就生成 uuid，存 localStorage 复用（key: star-quiz-user-id）。
 *   2. 项目要支持 file:// 双击打开，localStorage / indexedDB 都可能不可用或被禁，
 *      因此所有浏览器 API 访问都放在函数内部并 try 包住，不可用时静默降级：
 *      - 写入变成 no-op
 *      - 读取返回空数组
 *      这样存储坏了也不影响答题本身。
 *   3. 不引第三方依赖，纯原生 API，便于打包成单文件。
 */

/** 答题结果：对 / 错 */
export type AnswerResult = "correct" | "wrong";

/** 一条答题明细 */
export interface AnswerRecord {
  /** 答题 id（每题唯一，uuid） */
  answerId: string;
  /** 用户 id（uuid），用于隔离不同用户的数据 */
  userId: string;
  /** 科目，如「语文」「数学」；词卡模式存 stage/topic */
  subject: string;
  /** 专题，如 quiz category / 教材册 id；没有则 "all" */
  topic: string;
  /** 作答结果 */
  result: AnswerResult;
  /** 本题耗时（毫秒） */
  durationMs: number;
  /** 本题得分（答错为 0） */
  score: number;
  /** 答题完成的时间戳（毫秒，Date.now()） */
  timestamp: number;
  /**
   * 所属局 id（开局时生成，同一局所有题共用）。
   * 可选：早于该字段的记录没有此值，聚合时按时间邻近兜底分组。
   */
  roundId?: string;
}

/** 写入一条记录时的输入（userId / answerId / timestamp 由本模块补全） */
export type NewAnswerInput = Pick<
  AnswerRecord,
  "subject" | "topic" | "result" | "durationMs" | "score"
> & { timestamp?: number; roundId?: string };

const DB_NAME = "star-quiz-db";
const DB_VERSION = 1;
const STORE = "answers";
const USER_KEY = "star-quiz-user-id";
/** 复合索引 [userId, timestamp] 的时间边界；Date.now() 不会超过这个量级 */
const TS_MIN = 0;
const TS_MAX = Number.MAX_SAFE_INTEGER;

/* ---------- uuid ---------- */

/** 生成 uuid v4；优先用 crypto.randomUUID，缺失时回退到 Math.random 实现 */
export function uuid(): string {
  const c: Crypto | undefined = typeof globalThis !== "undefined" ? globalThis.crypto : undefined;
  if (c && typeof c.randomUUID === "function") return c.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ch) => {
    const r = (Math.random() * 16) | 0;
    const v = ch === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/* ---------- userId ---------- */

/**
 * 读取当前用户 id；没有就生成一个 uuid 并写入 localStorage。
 * localStorage 不可用时退化为「本次会话内固定、刷新后重生成」的内存 id。
 */
let memoryUserId: string | null = null;

export function getUserId(): string {
  try {
    if (typeof localStorage !== "undefined") {
      const existing = localStorage.getItem(USER_KEY);
      if (existing) return existing;
      const id = uuid();
      localStorage.setItem(USER_KEY, id);
      return id;
    }
  } catch {
    /* localStorage 不可用（file:// / 隐私模式），走内存兜底 */
  }
  if (!memoryUserId) memoryUserId = uuid();
  return memoryUserId;
}

/* ---------- IndexedDB ---------- */

let dbPromise: Promise<IDBDatabase | null> | null = null;

/** 打开（并在首次使用时建立）数据库；不可用时返回 null */
function openDb(): Promise<IDBDatabase | null> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    try {
      if (typeof indexedDB === "undefined") {
        resolve(null);
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) {
          const store = db.createObjectStore(STORE, { keyPath: "answerId" });
          // 复合索引：按用户 + 时间查询；今日/近 7 天都靠它
          store.createIndex("by_user_time", ["userId", "timestamp"], { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

/** 写入一条答题明细。存储不可用时静默 no-op，永远不 reject。 */
export async function saveAnswer(input: NewAnswerInput): Promise<void> {
  const db = await openDb();
  if (!db) return;
  const record: AnswerRecord = {
    answerId: uuid(),
    userId: getUserId(),
    subject: input.subject,
    topic: input.topic,
    result: input.result,
    durationMs: Math.max(0, Math.round(input.durationMs)),
    score: Math.max(0, Math.round(input.score)),
    timestamp: input.timestamp ?? Date.now(),
    roundId: input.roundId,
  };
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    });
  } catch {
    /* 写失败不影响答题 */
  }
}

/** 读取指定用户的全部答题明细（按时间升序）；存储不可用时返回空数组。 */
export async function getAnswers(userId: string = getUserId()): Promise<AnswerRecord[]> {
  const db = await openDb();
  if (!db) return [];
  try {
    return await new Promise<AnswerRecord[]>((resolve) => {
      const tx = db.transaction(STORE, "readonly");
      const store = tx.objectStore(STORE);
      const req = store.index("by_user_time").getAll(IDBKeyRange.bound([userId, TS_MIN], [userId, TS_MAX]));
      req.onsuccess = () => {
        const rows = (req.result ?? []) as AnswerRecord[];
        resolve(rows.sort((a, b) => a.timestamp - b.timestamp));
      };
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

/** 清空指定用户的答题明细（供设置/测试使用）；不可用时静默 no-op。 */
export async function clearAnswers(userId: string = getUserId()): Promise<void> {
  const db = await openDb();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE, "readwrite");
      const store = tx.objectStore(STORE);
      const req = store.index("by_user_time").getAllKeys(IDBKeyRange.bound([userId, TS_MIN], [userId, TS_MAX]));
      req.onsuccess = () => {
        for (const key of req.result ?? []) store.delete(key);
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    });
  } catch {
    /* ignore */
  }
}
