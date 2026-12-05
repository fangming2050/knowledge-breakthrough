import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

/**
 * 构建收尾：
 * 1. 把 index.react.html 的产物另存一份为 index.html（部署路径与原版一致）
 * 2. 去掉 <script type="module"> 的 module 属性 —— 产物已是 IIFE，
 *    而 module 脚本在 file:// 下会被 CORS 拦，双击 dist/index.html 就打不开了
 * 3. 把数据副本与 JSON 放到 dist 根目录，让 file:// 双击也能直接玩
 */
function postBuild() {
  return {
    name: "post-build",
    apply: "build",
    closeBundle() {
      const dist = resolve(__dirname, "dist");
      const built = resolve(dist, "index.react.html");
      if (!existsSync(built)) return;

      let html = readFileSync(built, "utf8");
      // IIFE 产物不需要 module 语义；去掉后 file:// 与 http(s) 都能跑
      html = html.replace(/<script type="module" crossorigin src=/g, "<script defer src=");
      writeFileSync(resolve(dist, "index.html"), html);

      mkdirSync(dist, { recursive: true });
      for (const f of [
        "words.bundle.js",
        "quiz.bundle.js",
        "knowledge.bundle.js",
        "words.json",
        "quiz.json",
        "knowledge.json",
      ]) {
        const src = resolve(__dirname, f);
        if (existsSync(src)) copyFileSync(src, resolve(dist, f));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), postBuild()],
  // 原版 index.html 仍在仓库里（线上 GitHub Pages 用它），React 版从 index.react.html 起步
  appType: "spa",
  // 相对路径，dist/index.html 在 file:// 下也能正确找到资源
  base: "./",
  build: {
    outDir: "dist",
    // 入口用 index.react.html，产物另存为 index.html，部署路径不变
    rollupOptions: {
      input: resolve(__dirname, "index.react.html"),
      output: {
        // 单文件 JS：file:// 下不会有跨 chunk 的加载问题
        inlineDynamicImports: true,
        entryFileNames: "assets/app.js",
        assetFileNames: "assets/[name][extname]",
      },
    },
    target: "es2020",
    minify: false,
    sourcemap: true,
  },
  server: { port: 5173, open: false },
  preview: { port: 4173 },
});
