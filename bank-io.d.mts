/** bank.ts ⇄ 表格 往返工具的类型声明（实现见 bank-io.mjs） */

export interface BankQuestion {
  s?: string;
  q: string;
  o: string[];
  a: number;
  tip: string;
  kb: string[];
  topic: string;
  src: string;
  level?: string;
  /** 该题在 bank.ts 里的行号（1 基） */
  line: number;
}

export declare const LEGACY_SUBJECTS: Record<string, { file: string; idPrefix: string }>;

export declare function readBank(file?: string): Map<string, BankQuestion[]>;

export declare function toBankLine(q: Omit<BankQuestion, "line"> & { s: string }): string;
