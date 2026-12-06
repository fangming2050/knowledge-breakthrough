/**
 * 知识点正文 → HTML 片段（Obsidian 风格的轻量 Markdown）。
 *
 * 支持的语法只有知识库里实际会用到的几种，刻意不做完整 Markdown：
 *   - `## 标题`       → <h4 class="kb-h4">
 *   - `- 列表项`      → <div class="kb-li">
 *   - `| a | b |`     → <table class="kb-table">（含 `|---|` 分隔行）
 *   - `> 引用`        → <div class="kb-quote">
 *   - `**加粗**`      → <b>
 *   - `[[id|文字]]`   → 可点击的知识点按钮
 *
 * 安全约定：**输入必须是已经过 esc() 的文本**。本模块只插入自己产出的标签，
 * 不把任何原始文本直接拼进 HTML，因此不会引入 XSS。
 *
 * 为什么单独抽成纯函数：以前这段逻辑埋在大组件里，`**加粗**` 没被识别，
 * 卡片里到处显示星号却一直没人测到。抽出来后可以逐条写断言。
 */

/** 行内语法：**加粗** → <b>；[[id|文字]] → 知识点按钮 */
function inline(escaped: string): string {
  return escaped
    // 先处理双链，避免链接文字里的星号被当成加粗
    .replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (_m, id: string, label?: string) => {
      const tid = id.trim();
      const text = label && label.trim() ? label.trim() : tid;
      return `<button class="kb-link" data-kb="${tid}">${text}</button>`;
    })
    // 非贪婪匹配，支持一行里出现多处加粗；未闭合的 ** 保持原样
    .replace(/\*\*([^*]+?)\*\*/g, "<b>$1</b>");
}

/**
 * 把 `| a | b |` 拆成单元格；首尾的空竖线不产生空单元格。
 *
 * 注意：双链 `[[id|文字]]` 里也有竖线，必须整体保护起来再切分，
 * 否则 `| [[en-wh-where|Where]] |` 会被切成两格。
 */
function cells(line: string): string[] {
  const links: string[] = [];
  const guarded = line.replace(/\[\[[^\]]*?\]\]/g, (m) => {
    links.push(m);
    return `\u0000${links.length - 1}\u0000`;
  });
  return guarded
    .replace(/^\s*\|/, "")
    .replace(/\|\s*$/, "")
    .split("|")
    .map((c) => c.trim().replace(/\u0000(\d+)\u0000/g, (_m, i: string) => links[Number(i)] ?? ""));
}

/** 分隔行，如 `|---|---|` 或 `|:--|--:|` */
function isDivider(line: string): boolean {
  return /^\s*\|?[\s:|-]+\|?\s*$/.test(line) && line.includes("-") && line.includes("|");
}

function renderTable(rows: string[]): string {
  const body = rows.filter((r) => !isDivider(r)).map(cells);
  if (!body.length) return "";
  const [head, ...rest] = body;
  const th = (head ?? []).map((c) => `<th>${inline(c)}</th>`).join("");
  const trs = rest
    .map((r) => "<tr>" + r.map((c) => `<td>${inline(c)}</td>`).join("") + "</tr>")
    .join("");
  return `<table class="kb-table"><thead><tr>${th}</tr></thead><tbody>${trs}</tbody></table>`;
}

/**
 * 正文 → HTML。
 * @param bodyEscaped 已转义的正文（调用方负责 esc()）
 */
export function renderKbBody(bodyEscaped: string): string {
  const out: string[] = [];
  const lines = bodyEscaped.replace(/\r\n?/g, "\n").split("\n");

  for (let i = 0; i < lines.length; i++) {
    const t = (lines[i] ?? "").trim();
    if (!t) continue;

    // 表格：连续的 | 开头行合并成一个表格
    if (t.startsWith("|")) {
      const rows: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("|")) {
        rows.push((lines[i] ?? "").trim());
        i++;
      }
      i--; // 外层循环会再 +1
      out.push(renderTable(rows));
      continue;
    }

    if (t.startsWith("## ")) out.push(`<h4 class="kb-h4">${inline(t.slice(3))}</h4>`);
    else if (t.startsWith("### ")) out.push(`<h4 class="kb-h4 kb-h5">${inline(t.slice(4))}</h4>`);
    else if (t.startsWith("- ")) out.push(`<div class="kb-li">${inline(t.slice(2))}</div>`);
    else if (t.startsWith("> ")) out.push(`<div class="kb-quote">${inline(t.slice(2))}</div>`);
    else if (t === ">") continue;
    else out.push(`<p class="kb-p">${inline(t)}</p>`);
  }
  return out.join("");
}
