import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";

/**
 * 构建收尾：
 * 1. 去掉 <script> / <link> 上的 crossorigin 与 module 属性 ——
 *    产物已是 IIFE，而 module 脚本和带 crossorigin 的样式表在 file:// 下都会被拦，
 *    双击 dist/index.html 就打不开了。曾经只处理了 script，漏掉 stylesheet，
 *    导致 file:// 打开时完全没有样式。
 * 2. 把数据副本（*.bundle.js）与 JSON 复制到 dist 根目录，
 *    bundle 供 file:// 双击读取，JSON 供 http(s) 下 fetch
 */
function postBuild() {
  return {
    name: "post-build",
    apply: "build",
    closeBundle() {
      const dist = resolve(__dirname, "dist");
      const built = resolve(dist, "index.html");
      if (!existsSync(built)) return;

      const html = readFileSync(built, "utf8");
      // IIFE 产物不需要 module 语义；去掉后 file:// 与 http(s) 都能跑
      const patched = html
        .replace(/<script type="module" crossorigin src=/g, "<script defer src=")
        // file:// 下相对路径 + crossorigin 会被当成跨域请求而失败
        .replace(/<link rel="stylesheet" crossorigin href=/g, '<link rel="stylesheet" href=');
      if (patched !== html) writeFileSync(built, patched, "utf8");

      for (const f of [
        "words.bundle.js",
        "quiz.bundle.js",
        "knowledge.bundle.js",
        "k12-knowledge.bundle.js",
        "words.json",
        "quiz.json",
        "knowledge.json",
        "k12-knowledge.json",
      ]) {
        const src = resolve(__dirname, f);
        if (existsSync(src)) copyFileSync(src, resolve(dist, f));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), postBuild()],
  appType: "spa",
  // 相对路径，dist/index.html 在 file:// 下也能正确找到资源
  base: "./",
  build: {
    outDir: "dist",
    rollupOptions: {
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
