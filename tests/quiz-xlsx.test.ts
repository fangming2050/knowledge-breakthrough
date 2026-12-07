/**
 * 表格导出与 bank.ts 往返的测试。
 *
 * 覆盖：
 *   - bank-io：bank.ts 解析出的题数与内容、字面量往返无损
 *   - quiz-xlsx-writer：生成的表能被 SheetJS 读回，表头/行数/格式对
 *   - 真实表格：raw-quiz-bank/ 下每个表的题量与 xlsx-to-quiz 的校验结果
 */
import { describe, expect, it, afterAll } from "vitest";
import { readFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import * as XLSX from "xlsx";
import { readBank, toBankLine } from "../bank-io.mjs";
import { writeSheet, HEADERS, TOPIC_HEADERS } from "../quiz-xlsx-writer.mjs";
import { readZip } from "../mini-zip.mjs";

const ROOT = resolve(import.meta.dirname, "..");
const work = mkdtempSync(join(tmpdir(), "quiz-xlsx-"));
afterAll(() => rmSync(work, { recursive: true, force: true }));

const readSheet = (file: string): unknown[][] => {
  const wb = XLSX.read(readFileSync(file), { type: "buffer" });
  const name = wb.SheetNames[0];
  if (!name) throw new Error("工作簿没有工作表：" + file);
  return XLSX.utils.sheet_to_json(wb.Sheets[name]!, { header: 1, raw: true, defval: "" }) as unknown[][];
};

describe("bank-io：src/data/bank.ts 解析", () => {
  it("四个科目题数与真实文件一致", () => {
    const by = readBank();
    expect(by.get("数学")?.length).toBe(11);
    expect(by.get("科学")?.length).toBe(14);
    expect(by.get("历史国学")?.length).toBe(11);
    expect(by.get("地理常识")?.length).toBe(267);
  });

  it("地理题带 topic 且都在三个专题内", () => {
    const geo = readBank().get("地理常识") ?? [];
    const topics = new Set(geo.map((q) => q.topic));
    expect([...topics].sort()).toEqual(["china", "overview", "world"]);
    expect(geo.filter((q) => !q.topic)).toEqual([]);
  });

  it("解析出的题满足题库不变式（4 个选项、答案下标合法）", () => {
    for (const [, qs] of readBank()) {
      for (const q of qs) {
        expect(q.o.length, q.q).toBe(4);
        expect(new Set(q.o.map((o: string) => o.toLowerCase())).size, q.q).toBe(4);
        expect(q.a).toBeGreaterThanOrEqual(0);
        expect(q.a).toBeLessThan(4);
        expect(q.tip.length, q.q).toBeGreaterThan(0);
      }
    }
  });

  it("字面量生成后能被同一解析器读回（字段无损）", () => {
    const by = readBank();
    type Q = import("../bank-io.mjs").BankQuestion & { s: string };
    const flat: Q[] = [];
    for (const [subject, qs] of by) for (const q of qs) flat.push({ ...q, s: subject });

    const block =
      "export const BANK: readonly BankQuestion[] = [\n" + flat.map(toBankLine).join("\n") + "\n];\n";
    const tmp = join(work, "bank-roundtrip.ts");
    writeFileSync(tmp, block);

    const back = readBank(tmp);
    const flat2: Q[] = [];
    for (const [subject, qs] of back) for (const q of qs) flat2.push({ ...q, s: subject });

    expect(flat2.length).toBe(flat.length);
    for (let i = 0; i < flat.length; i++) {
      const a = flat[i]!;
      const b = flat2[i]!;
      const scalarKeys = ["s", "q", "a", "tip", "topic", "src"] as const;
      for (const k of scalarKeys) expect(b[k], `题 ${i} 的 ${k}`).toBe(a[k]);
      expect(b.o, `题 ${i} 的选项`).toEqual(a.o);
      expect(b.kb, `题 ${i} 的知识点`).toEqual(a.kb);
    }
  });

  it("字符串里的特殊字符（引号、换行、反斜杠）能安全往返", () => {
    const tricky = {
      s: "测试",
      q: '带"引号"和\\反斜杠的题干',
      o: ["a", "b", "c", "d"],
      a: 0,
      tip: "第一行\n第二行",
      kb: ["x-y"],
      topic: "",
      src: "",
    };
    const tmp = join(work, "tricky.ts");
    writeFileSync(
      tmp,
      "export const BANK: readonly BankQuestion[] = [\n" + toBankLine(tricky) + "\n];\n",
    );
    const back = readBank(tmp).get("测试")![0]!;
    expect(back.q).toBe(tricky.q);
    expect(back.tip).toBe(tricky.tip);
  });
});

describe("quiz-xlsx-writer：生成的 xlsx 结构", () => {
  it("表头与行数正确，能被 SheetJS 读回（含 topic 列）", () => {
    const rows = [
      ["t_001", "SINGLE_CHOICE", "题干1", "a", "b", "c", "d", "A", "kb-a,出处", "china", "easy", "解析1"],
      ["t_002", "SINGLE_CHOICE", "题干2\n带换行", "a", "b", "c", "d", "B", "kb-a", "world", "mid", "解析2"],
    ];
    const file = join(work, "with-topic.xlsx");
    writeSheet(file, TOPIC_HEADERS, rows);
    const back = readSheet(file);
    expect(back[0]).toEqual(TOPIC_HEADERS);
    expect(back).toHaveLength(3);
    expect(back[1]).toEqual(rows[0]);
    // 换行保留为 \n
    expect(back[2]![2]).toBe("题干2\n带换行");
  });

  it("生成的文件含数据验证与冻结窗格，且可被标准 zip 读出", () => {
    const file = join(work, "fmt.xlsx");
    writeSheet(file, HEADERS, [["a_001", "SINGLE_CHOICE", "题", "a", "b", "c", "d", "A", "x", "easy", "解析"]]);
    const parts = readZip(readFileSync(file));
    const sheet = parts["xl/worksheets/sheet1.xml"]!.toString("utf8");
    expect(sheet).toContain("<dataValidations");
    expect(sheet).toContain('state="frozen"');
    expect(sheet).toContain("SINGLE_CHOICE,MULTIPLE_CHOICE,TRUE_FALSE,FILL_BLANK");
  });

  it("同样的数据生成两次，字节完全一致（可复现）", () => {
    const rows = [["a_001", "SINGLE_CHOICE", "题", "a", "b", "c", "d", "A", "x", "easy", "解析"]];
    const f1 = join(work, "r1.xlsx");
    const f2 = join(work, "r2.xlsx");
    writeSheet(f1, HEADERS, rows);
    writeSheet(f2, HEADERS, rows);
    expect(readFileSync(f1).equals(readFileSync(f2))).toBe(true);
  });
});

describe("真实表格与原始数据一致", () => {
  const run = (args: string[]) => {
    const r = spawnSync(process.execPath, [join(ROOT, "xlsx-to-quiz.mjs"), ...args], { encoding: "utf8" });
    return { code: r.status ?? 1, stdout: r.stdout ?? "", stderr: r.stderr ?? "" };
  };

  it("全部表格都能通过 xlsx-to-quiz 的校验", () => {
    const r = run(["--check"]);
    expect(r.stderr).toBe("");
    expect(r.code).toBe(0);
    // 语文 190 + 英语 201
    expect(r.stdout).toMatch(/chinese-quiz\.xlsx\s+→\s+poetry：10 题/);
    expect(r.stdout).toMatch(/chinese-quiz\.xlsx\s+→\s+idiom：110 题/);
    expect(r.stdout).toMatch(/english-quiz\.xlsx\s+→\s+english：201 题/);
    // 四个 legacy 表
    expect(r.stdout).toMatch(/geography-quiz\.xlsx\s+267 题校验通过/);
    expect(r.stdout).toMatch(/math-quiz\.xlsx\s+11 题校验通过/);
  });

  it("chinese-quiz.xlsx 的 topic 列覆盖四个专题", () => {
    const rows = readSheet(join(ROOT, "raw-quiz-bank/chinese-quiz.xlsx"));
    const topicIdx = (rows[0] as string[]).indexOf("topic");
    const counts: Record<string, number> = {};
    for (const r of rows.slice(1)) {
      const t = String(r[topicIdx]);
      counts[t] = (counts[t] ?? 0) + 1;
    }
    expect(counts).toEqual({ poetry: 10, prose: 60, people: 10, idiom: 110 });
  });

  it("geography-quiz.xlsx 的 topic 列只有三个合法值", () => {
    const rows = readSheet(join(ROOT, "raw-quiz-bank/geography-quiz.xlsx"));
    const idx = (rows[0] as string[]).indexOf("topic");
    const topics = new Set(rows.slice(1).map((r) => String(r[idx])));
    expect([...topics].sort()).toEqual(["china", "overview", "world"]);
  });
});
