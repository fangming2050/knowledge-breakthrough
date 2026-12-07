/**
 * 数据层公共入口。
 *
 * index.html 通过 `<script type="module" src="./js/lib/index.js">` 引入本模块，
 * 把纯逻辑挂到 `window.KB_LIB` 上，页面内的 DOM 代码继续照旧调用。
 *
 * 设计原则：本模块 **不碰 DOM、不碰 window**（除了入口的挂载），
 * 因此可以在 Node / Vitest 里直接测，也能在未来 React/Vue 版本里原样复用。
 */

export * from "./types.js";
export * from "./utils.js";
export * from "./normalize-words.js";
export * from "./normalize-quiz.js";
export * from "./normalize-kb.js";
export * from "./make-question.js";
export * from "./sources.js";
export * from "./bank-topics.js";
export * from "./scoring.js";
export * from "./answer-db.js";
export * from "./answer-stats.js";
