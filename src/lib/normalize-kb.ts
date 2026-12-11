/**
 * 知识点网络的校验与归一化。
 *
 * 节点之间靠稳定 id 互链：
 * - outlinks  正向链接（Markdown 里写的 [[id|文字]]）
 * - backlinks 反向链接（构建脚本反算）
 * - usedBy    哪些题目/单词挂了这个知识点（构建脚本反算）
 */

import type { KbData, KbLink, KbNode } from "./types.js";
import { isPlainObject, num, toStringArray } from "./utils.js";

/** 外部链接：只收 http(s)，其余协议（javascript:、data: …）一律丢弃 */
function normalizeLinks(v: unknown): KbLink[] {
  if (!Array.isArray(v)) return [];
  const out: KbLink[] = [];
  const seen = new Set<string>();
  for (const item of v) {
    if (!isPlainObject(item)) continue;
    const url = typeof item["url"] === "string" ? item["url"].trim() : "";
    if (!/^https?:\/\//i.test(url)) continue;
    if (seen.has(url)) continue;
    seen.add(url);
    const label = typeof item["label"] === "string" ? item["label"].trim() : "";
    out.push({ label: label || url, url });
  }
  return out;
}

function normalizeLinkLabels(v: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!isPlainObject(v)) return out;
  for (const [k, val] of Object.entries(v)) {
    if (typeof val === "string" && val.trim()) out[k] = val.trim();
  }
  return out;
}

function normalizeUsedBy(v: unknown): { questions: string[]; words: string[] } {
  if (!isPlainObject(v)) return { questions: [], words: [] };
  return {
    questions: toStringArray(v["questions"]),
    words: toStringArray(v["words"]),
  };
}

function normalizeNode(raw: unknown): KbNode | null {
  if (!isPlainObject(raw)) return null;
  const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
  const title = typeof raw["title"] === "string" ? raw["title"].trim() : "";
  if (!id || !title) return null;
  return {
    id,
    title,
    subject: String(raw["subject"] ?? ""),
    type: String(raw["type"] ?? ""),
    tags: toStringArray(raw["tags"]),
    aliases: toStringArray(raw["aliases"]),
    links: normalizeLinks(raw["links"]),
    body: String(raw["body"] ?? ""),
    outlinks: toStringArray(raw["outlinks"]),
    backlinks: toStringArray(raw["backlinks"]),
    linkLabels: normalizeLinkLabels(raw["linkLabels"]),
    usedBy: normalizeUsedBy(raw["usedBy"]),
    ...(raw["source"] === "k12" ? { source: "k12" as const } : {}),
    ...(typeof raw["gradeBand"] === "string" && raw["gradeBand"].trim()
      ? { gradeBand: raw["gradeBand"].trim() }
      : {}),
    ...(typeof raw["grade"] === "string" && raw["grade"].trim() ? { grade: raw["grade"].trim() } : {}),
    ...(typeof raw["confidence"] === "number" ? { confidence: raw["confidence"] } : {}),
  };
}

/**
 * 校验并归一化知识库。
 * @throws 当结构不对时抛错（调用方负责回退）。
 */
export function normalizeKb(raw: unknown): KbData {
  if (!isPlainObject(raw) || !Array.isArray(raw["nodes"])) {
    throw new Error("缺少 nodes 数组");
  }

  const nodes: KbNode[] = [];
  const indexById: Record<string, number> = {};
  for (const item of raw["nodes"]) {
    const node = normalizeNode(item);
    if (!node) continue;
    // id 必须唯一，重复的以后出现的为准（覆盖重建索引），保证 kbNode() 可查
    if (indexById[node.id] !== undefined) {
      const prev = indexById[node.id] as number;
      nodes[prev] = node;
      continue;
    }
    indexById[node.id] = nodes.length;
    nodes.push(node);
  }

  return { version: num(raw, "version") || 1, nodes, indexById };
}

/** 按 id 取节点，找不到返回 undefined。 */
export function findKbNode(data: KbData | null | undefined, id: string): KbNode | undefined {
  if (!data) return undefined;
  const idx = data.indexById[id];
  if (idx === undefined) return undefined;
  return data.nodes[idx];
}
