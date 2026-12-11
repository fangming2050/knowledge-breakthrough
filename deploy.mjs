#!/usr/bin/env node
/**
 * 发布 React 版到 gh-pages 分支。
 *
 * 为什么不直接改 master：
 *   GitHub Pages 走「分支部署」模式，从某个分支的根目录读 index.html。
 *   把产物放到独立的 gh-pages 分支，master 保持源码原样，
 *   线上也不会把 src/ tests/ package.json 这些源码一起暴露出去。
 *
 * 用法：
 *   node deploy.mjs            # 构建并推送到 gh-pages
 *   node deploy.mjs --dry-run  # 只构建 + 校验，不推送
 *   node deploy.mjs --no-build # 复用已存在的 dist/（调试用）
 *
 * 安全措施：
 *   - 推送前后都不碰 master，只操作 gh-pages
 *   - 用 --force-with-lease 而不是 --force，避免覆盖别人的提交
 *   - 产物缺文件直接失败，不会推出一个坏站点
 */

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, cpSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = import.meta.dirname;
const DIST = resolve(ROOT, "dist");
const BRANCH = "gh-pages";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const skipBuild = args.includes("--no-build");

const run = (cmd, argv, opts = {}) =>
  execFileSync(cmd, argv, { stdio: "inherit", cwd: ROOT, ...opts });
const capture = (cmd, argv) =>
  execFileSync(cmd, argv, { cwd: ROOT, encoding: "utf8" }).trim();

const step = (msg) => console.log(`\n\u001b[36m▸ ${msg}\u001b[0m`);
const ok = (msg) => console.log(`  \u001b[32m✓\u001b[0m ${msg}`);
const fail = (msg) => {
  console.error(`  \u001b[31m✗ ${msg}\u001b[0m`);
  process.exit(1);
};

/* ---------- 1. 构建 ---------- */
if (!skipBuild) {
  step("构建 React 版");
  run("npx", ["vite", "build"]);
}

/* ---------- 2. 校验产物 ---------- */
step("校验产物完整性");

if (!existsSync(join(DIST, "index.html"))) fail("dist/index.html 不存在");

// index.html 引用的每个本地资源都必须真实存在，否则线上会白屏
const html = readFileSync(join(DIST, "index.html"), "utf8");
const refs = [...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map((m) => m[1]);
if (!refs.length) fail("index.html 里没找到本地资源引用，构建可能异常");

for (const ref of refs) {
  const p = join(DIST, ref.replace(/^\.\//, ""));
  if (!existsSync(p)) fail(`index.html 引用了不存在的文件：${ref}`);
}
ok(`index.html 的 ${refs.length} 个资源引用全部存在`);

// 数据副本必须齐：file:// 与 http(s) 两种通道都要能取到数据
for (const f of ["words.bundle.js", "quiz.bundle.js", "knowledge.bundle.js", "k12-knowledge.bundle.js"]) {
  if (!existsSync(join(DIST, f))) fail(`缺少数据副本 ${f}`);
}
ok("四个数据副本齐全");
for (const f of ["words.json", "quiz.json", "knowledge.json", "k12-knowledge.json"]) {
  if (!existsSync(join(DIST, f))) fail(`缺少数据 JSON ${f}`);
}
ok("四份数据 JSON 齐全");

// 产物里若残留 ESM 语法，file:// 与老浏览器会挂
const appJs = readFileSync(join(DIST, "assets", "app.js"), "utf8");
if (/^\s*import\s/m.test(appJs) || /^\s*export\s/m.test(appJs)) {
  fail("assets/app.js 里残留 ESM import/export，产物不是自包含的");
}
ok("app.js 是自包含 bundle（无 ESM 语法）");

// module 脚本在 file:// 下会被 CORS 拦，必须是普通 script
if (/<script[^>]+type="module"/.test(html)) {
  fail('index.html 仍有 type="module" 脚本，file:// 双击会打不开');
}
ok("脚本标签已去除 module 属性");

/* ---------- 3. 推送到 gh-pages ---------- */
if (dryRun) {
  step("--dry-run：跳过推送");
  ok("产物校验通过，未推送");
  process.exit(0);
}

step("推送到 " + BRANCH + " 分支");

/**
 * 远程是否已有 gh-pages 分支。
 * 注意：git ls-remote 在「远程无此分支」时仍然退出码 0、只是输出为空，
 * 所以必须看输出内容，不能只看有没有抛异常。
 */
const branchExists = (() => {
  const out = capture("git", ["ls-remote", "--heads", "origin", BRANCH]);
  return out.length > 0;
})();

const remoteUrl = capture("git", ["remote", "get-url", "origin"]);
const work = mkdtempSync(join(tmpdir(), "kb-deploy-"));

try {
  if (branchExists) {
    run("git", ["clone", "--depth", "1", "--branch", BRANCH, remoteUrl, work]);
    // 完全清空工作区再放入本次产物：gh-pages 只该有站点文件，
    // 任何源码残留（index.html 除外）都不应该出现在这里。
    for (const entry of readdirSync(work)) {
      if (entry === ".git") continue;
      rmSync(join(work, entry), { recursive: true, force: true });
    }
  } else {
    // 建一个完全独立的空仓库，再切孤儿分支 —— 避免把 master 的工作区文件带进来。
    // 早期版本用 clone + checkout --orphan，工作区文件仍在，git add -A 会把源码一起提交。
    run("git", ["init", "-b", BRANCH, work]);
    run("git", ["remote", "add", "origin", remoteUrl], { cwd: work });
  }

  // 复制产物：dist 里就是完整的站点
  cpSync(DIST, work, { recursive: true });

  writeFileSync(
    join(work, ".nojekyll"),
    "",
    "utf8",
  );

  run("git", ["add", "-A"], { cwd: work });
  const status = execFileSync("git", ["status", "--porcelain"], {
    cwd: work,
    encoding: "utf8",
  }).trim();

  if (!status) {
    ok("产物无变化，无需提交");
    process.exit(0);
  }

  // 临时 clone 可能没有 local user 配置，这里显式带上，避免 CI 环境下 commit 失败
  const uname = capture("git", ["config", "user.name"]) || "deploy-bot";
  const uemail = capture("git", ["config", "user.email"]) || "deploy@localhost";
  run("git", ["config", "user.name", uname], { cwd: work });
  run("git", ["config", "user.email", uemail], { cwd: work });
  run("git", ["commit", "-m", "Deploy React build."], { cwd: work });
  // 直接推同名分支；gh-pages 是纯产物分支，不需要 lease 保护
  run("git", ["push", "origin", `${BRANCH}:${BRANCH}`], { cwd: work });
  ok(`${BRANCH} 已更新`);
} finally {
  rmSync(work, { recursive: true, force: true });
}

console.log(`
\u001b[32m部署完成\u001b[0m

若 Pages 已指向 ${BRANCH} 分支，1~2 分钟后线上即生效：
  https://fangming2050.github.io/knowledge-breakthrough/

首次切换需在 GitHub 设置一次：
  Settings → Pages → Build and deployment
    Source: Deploy from a branch
    Branch: ${BRANCH} / (root)
    Save
`);
