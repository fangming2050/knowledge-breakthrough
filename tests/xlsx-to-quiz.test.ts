/**
 * xlsx-to-quiz.mjs 的端到端测试。
 *
 * 做法：用 SheetJS 在临时目录里现造表格 → 以子进程跑脚本 → 读回 JSON 断言。
 * 覆盖四种题型各自的答案写法，以及每一类必须报错的脏数据。
 */
import { afterAll, describe, expect, it } from "vitest";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import * as XLSX from "xlsx";

const ROOT = resolve(import.meta.dirname, "..");
const SCRIPT = join(ROOT, "xlsx-to-quiz.mjs");
const work = mkdtempSync(join(tmpdir(), "xlsx-to-quiz-"));
afterAll(() => rmSync(work, { recursive: true, force: true }));

type Row = Record<string, string | number | boolean>;

const HEADER = ["id", "type", "stem", "option_A", "option_B", "option_C", "option_D", "answer", "tags", "difficulty", "analysis"];

/** 造一张表；rows 用短键，缺省补空串 */
function makeXlsx(name: string, rows: Row[]): string {
  const aoa = [HEADER, ...rows.map((r: Row) => HEADER.map((h: string) => r[h] ?? ""))];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), "Sheet1");
  const file = join(work, name);
  writeFileSync(file, XLSX.write(wb, { bookType: "xlsx", type: "buffer" }));
  return file;
}

/**
 * 跑脚本；返回 { code, stdout, stderr }。
 *
 * 用 spawnSync 而不是 execFileSync：后者成功时只返回 stdout，stderr 会丢，
 * 而本脚本的警告（跳过空行、未识别列）正是走 stderr 的——成功路径也要能断言。
 */
function run(args: string[]): { code: number; stdout: string; stderr: string } {
  const r = spawnSync(process.execPath, [SCRIPT, ...args], { encoding: "utf8" });
  return { code: r.status ?? 1, stdout: r.stdout ?? "", stderr: r.stderr ?? "" };
}

const single = (id: string, answer = "B"): Row => ({
  id, type: "SINGLE_CHOICE", stem: `题干${id}`, option_A: "甲", option_B: "乙", option_C: "丙", option_D: "丁",
  answer, tags: "en-pres-be,一般现在时", analysis: "解析",
});

describe("四种题型都能转成正确结构", () => {
  it("单选 / 多选 / 判断 / 填空 各转成对应形态", () => {
    const file = makeXlsx("all-types.xlsx", [
      single("en_001", "C"),
      { id: "en_002", type: "MULTIPLE_CHOICE", stem: "多选", option_A: "甲", option_B: "乙", option_C: "丙", option_D: "丁", answer: "A,C", tags: "en-yn-question" },
      { id: "en_003", type: "TRUE_FALSE", stem: "判断", answer: "对", tags: "en-pres-be" },
      { id: "en_004", type: "FILL_BLANK", stem: "这个 ___ 填 ___", answer: "JavaScript|JS;1995", tags: "en-pres-be" },
    ]);
    const out = join(work, "all-types.json");
    const r = run([file, "--out", out]);
    expect(r.stderr).toBe("");
    const data = JSON.parse(readFileSync(out, "utf8"));
    expect(data.questions).toHaveLength(4);

    expect(data.questions[0]).toMatchObject({ id: "en_001", a: 2, o: ["甲", "乙", "丙", "丁"], level: "easy" });
    expect(data.questions[1]).toMatchObject({ id: "en_002", answers: ["A", "C"] });
    expect(data.questions[2]).toMatchObject({ id: "en_003", answer: true });
    expect(data.questions[3]).toMatchObject({ id: "en_004", blanks: [["JavaScript", "JS"], ["1995"]] });
    // tags 里的 en- 开头项进 kb，其余第一项当 src
    expect(data.questions[0].kb).toEqual(["en-pres-be"]);
    expect(data.questions[0].src).toBe("一般现在时");
  });

  it("判断题的 false / 错 都识别为 false", () => {
    const file = makeXlsx("tf.xlsx", [
      { id: "en_001", type: "TRUE_FALSE", stem: "A", answer: "false" },
      { id: "en_002", type: "TRUE_FALSE", stem: "B", answer: "错" },
      { id: "en_003", type: "TRUE_FALSE", stem: "C", answer: "true" },
      { id: "en_004", type: "TRUE_FALSE", stem: "D", answer: "对" },
    ]);
    const out = join(work, "tf.json");
    expect(run([file, "--out", out]).stderr).toBe("");
    const qs = JSON.parse(readFileSync(out, "utf8")).questions;
    expect(qs.map((q: { answer: boolean }) => q.answer)).toEqual([false, false, true, true]);
  });

  it("单元格内的换行保留为 \\n", () => {
    const file = makeXlsx("nl.xlsx", [single("en_001"), single("en_002")].map((r, i) => ({ ...r, stem: `第一行${i}\n第二行` })));
    const out = join(work, "nl.json");
    expect(run([file, "--out", out]).stderr).toBe("");
    const qs = JSON.parse(readFileSync(out, "utf8")).questions;
    expect(qs[0].q).toBe("第一行0\n第二行");
  });

  it("空白行被跳过，不算错", () => {
    const file = makeXlsx("blank.xlsx", [single("en_001"), {}, single("en_002"), { id: "", type: "", stem: "" }, single("en_003"), single("en_004")]);
    const out = join(work, "blank.json");
    const r = run([file, "--out", out]);
    expect(r.stderr).toMatch(/跳过 2 个空行/); // 警告走 stderr，成功时也是
    expect(JSON.parse(readFileSync(out, "utf8")).questions).toHaveLength(4);
  });
});

describe("脏数据必须带行号报错，且不写文件", () => {
  const cases: Array<[string, Row, RegExp]> = [
    ["id 为空", { ...single("en_001"), id: "" }, /id 为空/],
    // 前 3 行是 en_010/011/012，这一行重复 en_010；题干刻意不同，确保报的是 id 重复而非题干重复
    ["id 重复", { ...single("en_010"), stem: "与 en_010 那题完全不同的题干" }, /id「en_010」与第 2 行重复/],
    ["题型拼错", { ...single("en_001"), type: "SINGLE_CHOISE" }, /type「SINGLE_CHOISE」非法/],
    ["题干为空", { ...single("en_001"), stem: "" }, /stem 为空/],
    ["单选答案小写", single("en_001", "b"), /应是大写字母 A–D/],
    ["单选答案越界", single("en_001", "E"), /应是大写字母 A–D/],
    ["单选选项缺失", { ...single("en_001"), option_D: "" }, /四个选项必须都填/],
    ["多选写成 A, C（带空格）", { ...single("en_001"), type: "MULTIPLE_CHOICE", answer: "A, C" }, /应写成 A,C/],
    ["判断填了选项", { ...single("en_001"), type: "TRUE_FALSE", answer: "true" }, /选项列应留空/],
    ["判断答案非法", { id: "en_001", type: "TRUE_FALSE", stem: "判断题", answer: "yes" }, /应填 true \/ false/],
    ["填空无占位符", { id: "en_001", type: "FILL_BLANK", stem: "没有空位的题干", answer: "x" }, /没有 ___ 占位符/],
    ["填空答案组数不符", { id: "en_001", type: "FILL_BLANK", stem: "___ 和 ___", answer: "a;b;c" }, /有 2 个空.*给了 3 组/],
    ["填空答案有空缺", { id: "en_001", type: "FILL_BLANK", stem: "___", answer: "a;;b" }, /有空缺/],
    ["选项重复", { ...single("en_001"), option_C: "甲" }, /选项有重复/],
    ["难度写错", { ...single("en_001"), difficulty: "very-hard" }, /difficulty「very-hard」非法/],
    ["题干重复", { ...single("en_999"), stem: "题干en_010" }, /题干与第 2 行重复/],
  ];

  for (const [name, bad, re] of cases) {
    it(name, () => {
      // 补足 3 道正常题，避免「题目太少」掩盖真正的问题
      const rows = [single("en_010"), single("en_011"), single("en_012"), bad];
      const file = makeXlsx(`bad-${name.replace(/[^\w\u4e00-\u9fa5]/g, "_")}.xlsx`, rows);
      const out = join(work, "never-written.json");
      const r = run([file, "--out", out]);
      expect(r.code).toBe(1);
      expect(r.stderr).toMatch(re);
      expect(r.stderr).toMatch(/第 \d+ 行/); // 必须能定位到行
    });
  }

  it("报错时不产生输出文件（即使是 --out 指定的路径）", () => {
    const file = makeXlsx("nofile.xlsx", [single("en_001"), single("en_002"), single("en_003"), { ...single("en_004"), type: "BAD" }]);
    const out = join(work, "should-not-exist.json");
    const r = run([file, "--out", out]);
    expect(r.code).toBe(1);
    let exists = true;
    try {
      readFileSync(out);
    } catch {
      exists = false;
    }
    expect(exists).toBe(false);
  });

  it("缺必需列时提示缺哪一列", () => {
    const wb = XLSX.utils.book_new();
    // 少了 tags 与 answer 两列
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["id", "type", "stem", "option_A", "option_B", "option_C", "option_D"], ["en_001", "SINGLE_CHOICE", "题", "a", "b", "c", "d"]]), "Sheet1");
    const file = join(work, "missing-col.xlsx");
    writeFileSync(file, XLSX.write(wb, { bookType: "xlsx", type: "buffer" }));
    const r = run([file, "--check"]);
    expect(r.code).toBe(1);
    expect(r.stderr).toMatch(/缺少必需的列 answer、tags/);
  });
});

describe("真实表格", () => {
  it("raw-quiz-bank/english-quiz.xlsx 能通过校验（--check 不写文件）", () => {
    const r = run(["--check"]);
    expect(r.code).toBe(0);
    expect(r.stdout).toMatch(/english-quiz\.xlsx\s+→\s+english：201 题/);
    expect(r.stdout).toMatch(/未写文件/);
  });
});
