/**
 * 句子跟读表格 ⇄ sentences.ts 的往返测试。
 *
 * 覆盖：真实表格能通过校验、TS 解析出的内容与表格一致、
 * 特殊字符（引号/换行/反斜杠）无损、脏数据带行号报错、标记块外的代码不被改动。
 */
import { describe, expect, it, afterAll } from "vitest";
import { readFileSync, writeFileSync, mkdtempSync, rmSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import {
  readSentencesFromTs,
  readSentencesFromXlsx,
  writeSentencesTs,
  writeSentencesXlsx,
  SENTENCE_HEADERS,
} from "../sentences-io.mjs";
import { writeSheet } from "../quiz-xlsx-writer.mjs";

const ROOT = resolve(import.meta.dirname, "..");
const TS_PATH = join(ROOT, "src/data/sentences.ts");
const XLSX_PATH = join(ROOT, "raw-quiz-bank/english-sentences.xlsx");

const work = mkdtempSync(join(tmpdir(), "sentences-"));
afterAll(() => rmSync(work, { recursive: true, force: true }));

const run = (args: string[]) => {
  const r = spawnSync(process.execPath, [join(ROOT, "sentences-to-ts.mjs"), ...args], {
    encoding: "utf8",
  });
  return { code: r.status ?? 1, stdout: r.stdout ?? "", stderr: r.stderr ?? "" };
};

/** 造一个只有 4 列的句子表 */
function makeSheet(name: string, rows: string[][], headers = SENTENCE_HEADERS) {
  const f = join(work, name);
  writeSheet(f, headers, rows, { widths: { en: 40 }, rowHeight: 26 });
  return f;
}

describe("真实句子表", () => {
  it("raw-quiz-bank/english-sentences.xlsx 能被解析，且与 sentences.ts 一致", () => {
    const fromXlsx = readSentencesFromXlsx(XLSX_PATH);
    const fromTs = readSentencesFromTs(TS_PATH);
    expect(fromXlsx.length).toBeGreaterThan(0);
    expect(fromXlsx).toEqual(fromTs);
  });

  it("--check 通过且不写文件", () => {
    const r = run(["--check"]);
    expect(r.code).toBe(0);
    expect(r.stdout).toMatch(/\[check\] english-sentences\.xlsx → \d+ 句/);
  });
});

describe("往返无损", () => {
  it("特殊字符（引号、换行、反斜杠）与空 note 都能还原", () => {
    const rows = [
      ["t-001", 'He said "hello" to me.', '他说"你好"。', "含双引号"],
      ["t-002", "Line one.\nLine two.", "第一行\n第二行", "含换行"],
      ["t-003", "Back\\slash test.", "反斜杠", ""],
      ["t-004", "Simple.", "简单句", "普通"],
    ];
    const f = makeSheet("edge.xlsx", rows);
    const parsed = readSentencesFromXlsx(f);
    expect(parsed).toHaveLength(4);
    expect(parsed[0]!.en).toBe('He said "hello" to me.');
    expect(parsed[1]!.en).toBe("Line one.\nLine two.");
    expect(parsed[2]!.en).toBe("Back\\slash test.");
    expect(parsed[2]!.note).toBe("");

    // 写进临时 ts 再读回
    const tmpTs = join(work, "edge.ts");
    copyFileSync(TS_PATH, tmpTs);
    writeSentencesTs(parsed, tmpTs);
    expect(readSentencesFromTs(tmpTs)).toEqual(parsed);
  });

  it("只改标记块，块外的代码与注释保持不变", () => {
    const tmpTs = join(work, "keep.ts");
    copyFileSync(TS_PATH, tmpTs);
    const before = readFileSync(tmpTs, "utf8");
    const headBefore = before.slice(0, before.indexOf("// >>> 句子库 BEGIN"));
    const tailBefore = before.slice(before.indexOf("// <<< 句子库 END"));

    writeSentencesTs([{ id: "x-1", en: "One.", cn: "一。", note: "" }], tmpTs);
    const after = readFileSync(tmpTs, "utf8");
    expect(after.slice(0, after.indexOf("// >>> 句子库 BEGIN"))).toBe(headBefore);
    expect(after.slice(after.indexOf("// <<< 句子库 END"))).toBe(tailBefore);
    expect(readSentencesFromTs(tmpTs)).toHaveLength(1);
  });

  it("缺少标记块时拒绝写入（不猜结构）", () => {
    const tmpTs = join(work, "nomark.ts");
    writeFileSync(tmpTs, "export const SENTENCES = [];\n");
    expect(() => writeSentencesTs([{ id: "a", en: "A.", cn: "甲", note: "" }], tmpTs)).toThrow(
      /找不到句子库标记块/,
    );
  });
});

describe("脏数据带行号报错", () => {
  const cases: Array<[string, string[][], RegExp]> = [
    ["id 为空", [["", "A.", "甲", ""]], /第 2 行：id 为空/],
    ["en 为空", [["a-1", "", "甲", ""]], /第 2 行：id「a-1」的 en 为空/],
    ["cn 为空", [["a-1", "A.", "", ""]], /第 2 行：id「a-1」的 cn 为空/],
    ["id 重复", [["a-1", "A.", "甲", ""], ["a-1", "B.", "乙", ""]], /第 3 行：id「a-1」与第 2 行重复/],
    ["英文重复", [["a-1", "A.", "甲", ""], ["a-2", "A.", "乙", ""]], /第 3 行：英文与第 2 行重复/],
  ];
  for (const [name, rows, re] of cases) {
    it(name, () => {
      const f = makeSheet(`bad-${name.replace(/\W/g, "_")}.xlsx`, rows);
      expect(() => readSentencesFromXlsx(f)).toThrow(re);
    });
  }

  it("缺必需列时提示缺哪一列", () => {
    const f = makeSheet("missing-col.xlsx", [["a-1", "A.", "甲"]], ["id", "en", "cn"]);
    expect(() => readSentencesFromXlsx(f)).toThrow(/缺少必需的列 note/);
  });
});

describe("反向导出", () => {
  it("TS → 表格 → TS 往返一致（用临时路径，不动仓库文件）", () => {
    const original = readSentencesFromTs(TS_PATH);
    const out = join(work, "roundtrip.xlsx");
    writeSentencesXlsx(original, out);
    expect(readSentencesFromXlsx(out)).toEqual(original);
  });
});
