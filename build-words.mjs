/**
 * words.json → words.bundle.js
 *
 * 为什么需要它：浏览器不允许 file:// 页面用 fetch 读取本地文件（CORS），
 * 但允许 <script src="..."> 同步加载同目录的 .js。因此保留一份由 JSON 自动
 * 生成的 JS 副本，让「双击 index.html」也能玩到完整词库。
 *
 * 线上（GitHub Pages / 任意 http(s)）会优先 fetch words.json 覆盖它，
 * 所以改完 JSON 线上立即生效；只有本地双击预览才需要重跑本脚本。
 *
 * 用法：node build-words.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = dirname(fileURLToPath(import.meta.url));
const src = join(dir, "words.json");
const out = join(dir, "words.bundle.js");

let data;
try {
  data = JSON.parse(readFileSync(src, "utf8"));
} catch (err) {
  console.error("✗ words.json 解析失败：" + err.message);
  process.exit(1);
}

if (!data || !Array.isArray(data.words) || data.words.length === 0) {
  console.error("✗ words.json 中 words 必须是非空数组");
  process.exit(1);
}

const banner =
  "/* 本文件由 build-words.mjs 自动生成，请勿直接编辑。\n" +
  "   请修改 words.json 后运行：node build-words.mjs */\n";

const payload = JSON.stringify(data);
writeFileSync(out, banner + "window.WORD_BUNDLE = " + payload + ";\n", "utf8");
console.log(`✓ 已生成 words.bundle.js（${data.words.length} 个单词，${(Buffer.byteLength(payload) / 1024).toFixed(1)} KB）`);
