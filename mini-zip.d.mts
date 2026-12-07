/** 最小 ZIP 读写器的类型声明（实现见 mini-zip.mjs） */

export declare function makeZip(entries: Array<{ name: string; data: Buffer | Uint8Array }>): Buffer;

export declare function readZip(buf: Buffer | Uint8Array): Record<string, Buffer>;
