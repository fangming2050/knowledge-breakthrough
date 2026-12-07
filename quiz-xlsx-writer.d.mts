/** 题库 → xlsx 写入器的类型声明（实现见 quiz-xlsx-writer.mjs） */

export declare const RAW_DIR: string;
export declare const HEADERS: string[];
export declare const TOPIC_HEADERS: string[];

export declare function writeSheet(
  file: string,
  headers: string[],
  rows: Array<Array<string | number>>,
): { file: string; rows: number };
