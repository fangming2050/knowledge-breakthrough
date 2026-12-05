/**
 * 浏览器入口：把 TypeScript 数据层挂到 window.KB_LIB。
 *
 * index.html 里的游戏逻辑保持原样（仍用全局函数），只是把「纯计算」部分
 * 委托给这里，避免同一套 normalize / 洗牌 / 计分逻辑存在两份实现。
 *
 * 加载顺序：本文件以 <script type="module"> 先于页面主脚本执行，
 * 挂载后派发 kb-lib-ready 事件；页面用 `window.KB_LIB` 直接取。
 */
import * as lib from "./lib/index.js";

declare global {
  interface Window {
    KB_LIB?: typeof lib;
  }
}

window.KB_LIB = lib;
document.dispatchEvent(new CustomEvent("kb-lib-ready"));
