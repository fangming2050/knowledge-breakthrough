/**
 * React 版入口。
 *
 * 样式由 index.react.html 里的 <link> 引入——Vite 只有在 HTML 中显式引用时
 * 才会把 CSS 抽成独立文件；若在 iife 输出下从 JS import，产物会丢掉 CSS。
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js";

const el = document.getElementById("root");
if (!el) throw new Error("找不到 #root 挂载点");

createRoot(el).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
