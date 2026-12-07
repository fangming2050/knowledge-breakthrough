/** 题库 → xlsx 写入器的类型声明（实现见 quiz-xlsx-writer.mjs） */

export declare const RAW_DIR: string;
export declare const HEADERS: string[];
export declare const TOPIC_HEADERS: string[];

export interface WriteSheetOptions {
  /** 按列名覆盖列宽；未给的列走内置默认表 */
  widths?: Record<string, number>;
  /** 数据行行高，默认 30 */
  rowHeight?: number;
}

export declare function writeSheet(
  file: string,
  headers: string[],
  rows: Array<Array<string | number>>,
  opts?: WriteSheetOptions,
): { file: string; rows: number };
