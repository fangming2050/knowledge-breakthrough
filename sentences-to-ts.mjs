/**
 * 句子跟读库的表格 ⇄ TS 转换入口。
 *
 * 用法：
 *   node sentences-to-ts.mjs                # 表格 → src/data/sentences.ts
 *   node sentences-to-ts.mjs --check        # 只校验表格，不写文件
 *   node sentences-to-ts.mjs --to-xlsx      # 反向：TS → 表格（已存在需 --force）
 *
 * 只改 sentences.ts 里 BEGIN/END 标记块的内容，标记块外的代码与注释一字不动。
 * 校验同样是「全有或全无」：任一行不合格就带行号列出全部问题并退出，不写文件。
 */

import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  readSentencesFromXlsx,
  readSentencesFromTs,
  writeSentencesTs,
  writeSentencesXlsx,
  TS_PATH,
} from "./sentences-io.mjs";
import { RAW_DIR } from "./quiz-xlsx-writer.mjs";

const XLSX_PATH = join(RAW_DIR, "english-sentences.xlsx");

const argv = process.argv.slice(2);
const checkOnly = argv.includes("--check");
const toXlsx = argv.includes("--to-xlsx");
const force = argv.includes("--force");

if (toXlsx) {
  // 反向：把 TS 里的句子导出成表格
  const sentences = readSentencesFromTs();
  if (!sentences.length) {
    console.error("src/data/sentences.ts 里没读到任何句子");
    process.exit(1);
  }
  if (existsSync(XLSX_PATH) && !force) {
    console.log(
      `  跳过 english-sentences.xlsx（已存在，${statSync(XLSX_PATH).size} 字节）；加 --force 才覆盖`,
    );
    process.exit(0);
  }
  const r = writeSentencesXlsx(sentences);
  console.log(`  写入 ${r.file.replace(process.cwd() + "/", "")}：${r.rows} 句`);
  process.exit(0);
}

// 正向：表格 → TS
let sentences;
try {
  sentences = readSentencesFromXlsx(XLSX_PATH);
} catch (e) {
  console.error("读取句子表失败：");
  const lines = String(e.message).split("\n");
  for (const l of lines) console.error("  - " + l);
  console.error("\n未写入任何文件。");
  process.exit(1);
}

if (checkOnly) {
  console.log(`  [check] english-sentences.xlsx → ${sentences.length} 句（未写文件）`);
  process.exit(0);
}

// 写之前先确认 TS 里确实有标记块，避免生成到一半才失败
const before = readSentencesFromTs();
const n = writeSentencesTs(sentences);
const after = readSentencesFromTs();
if (after.length !== sentences.length) {
  console.error(
    `写入后读回 ${after.length} 句，与表格的 ${sentences.length} 句不一致，请检查标记块格式`,
  );
  process.exit(1);
}

console.log(`  english-sentences.xlsx → ${TS_PATH.replace(process.cwd() + "/", "")}：${n} 句`);
console.log(`  （此前 ${before.length} 句）`);
