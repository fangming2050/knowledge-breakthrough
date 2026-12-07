/** 句子跟读库表格 ⇄ TS 的类型声明（实现见 sentences-io.mjs） */

export interface SentenceRow {
  id: string;
  en: string;
  cn: string;
  note: string;
}

export declare const SENTENCE_HEADERS: string[];
export declare const BEGIN: string;
export declare const END: string;
export declare const TS_PATH: string;

export declare function readSentencesFromTs(file?: string): SentenceRow[];

export declare function readSentencesFromXlsx(file: string): SentenceRow[];

export declare function writeSentencesTs(sentences: SentenceRow[], file?: string): number;

export declare function writeSentencesXlsx(
  sentences: SentenceRow[],
  file?: string,
): { file: string; rows: number };
