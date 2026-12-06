import { describe, expect, it } from "vitest";
import { renderKbBody } from "../src/lib/render-kb.js";

describe("renderKbBody · 行内语法", () => {
  it("**加粗** 渲染成 <b>，不再残留星号（曾显示为「**经常做的事**」）", () => {
    const html = renderKbBody("一般现在时用来讲三件事：**经常做的事**（习惯）。");
    expect(html).toContain("<b>经常做的事</b>");
    expect(html).not.toContain("**");
  });

  it("一行里多处加粗全部生效", () => {
    const html = renderKbBody("- **am、is、are** 三个样子，**跟着主语走**。");
    expect(html).toContain("<b>am、is、are</b>");
    expect(html).toContain("<b>跟着主语走</b>");
    expect(html).not.toContain("**");
  });

  it("未闭合的 ** 保持原样，不吞掉后面的文字", () => {
    const html = renderKbBody("This **is broken");
    expect(html).toContain("**is broken");
    expect(html).not.toContain("<b>");
  });

  it("标题与小标题里的加粗也生效", () => {
    expect(renderKbBody("## 结构 **公式**")).toContain('<h4 class="kb-h4">结构 <b>公式</b></h4>');
  });
});

describe("renderKbBody · 双链", () => {
  it("[[id|文字]] 变成带 data-kb 的按钮", () => {
    const html = renderKbBody("- 见 [[en-pres-be|be 动词]]。");
    expect(html).toContain('<button class="kb-link" data-kb="en-pres-be">be 动词</button>');
  });

  it("[[id]] 没有别名时用 id 当文字", () => {
    expect(renderKbBody("[[en-grammar]]")).toContain('data-kb="en-grammar">en-grammar</button>');
  });

  it("链接文字里的星号保留加粗效果，且不弄坏双链", () => {
    const html = renderKbBody("[[en-modal-can|**can**]]");
    // 两个语法叠加：按钮里套加粗，星号本身不能残留
    expect(html).toContain('<button class="kb-link" data-kb="en-modal-can"><b>can</b></button>');
    expect(html).not.toContain("**");
  });

  it("加粗与双链混在一句里互不干扰", () => {
    const html = renderKbBody("**记住**：can 后面接 [[en-pres-simple|动词原形]]。");
    expect(html).toContain("<b>记住</b>");
    expect(html).toContain('data-kb="en-pres-simple"');
  });
});

describe("renderKbBody · 表格", () => {
  const md = ["| 主语 | be 动词 | 例子 |", "|---|---|---|", "| I | am | I am happy. |", "| they | are | **They** are here. |"].join("\n");

  it("连续 | 行合并成一个 table，分隔行不单独成段", () => {
    const html = renderKbBody(md);
    expect(html.match(/<table class="kb-table">/g)?.length).toBe(1);
    expect(html).not.toContain("|---|");
    expect(html).not.toContain('class="kb-p"');
  });

  it("第一行作表头，其余作表体", () => {
    const html = renderKbBody(md);
    expect(html).toContain("<th>主语</th><th>be 动词</th><th>例子</th>");
    expect(html).toContain("<td>I</td><td>am</td><td>I am happy.</td>");
    expect(html).toContain("<td><b>They</b> are here.</td>");
  });

  it("表格里的双链仍是可点击按钮", () => {
    const html = renderKbBody("| 看 |\n|---|\n| [[en-wh-where|Where]] |");
    expect(html).toContain('data-kb="en-wh-where"');
  });

  it("表格结束后，后面的普通行恢复成段落", () => {
    const html = renderKbBody(md + "\n\n## 易错点\n- 第一条");
    expect(html).toContain('<h4 class="kb-h4">易错点</h4>');
    expect(html).toContain('<div class="kb-li">第一条</div>');
  });
});

describe("renderKbBody · 结构与安全", () => {
  it("标题、列表、引用各归各位", () => {
    const html = renderKbBody("## 结构公式\n- 肯定句：主语 + am\n> 我用 am，你用 are");
    expect(html).toContain('<h4 class="kb-h4">结构公式</h4>');
    expect(html).toContain('<div class="kb-li">肯定句：主语 + am</div>');
    expect(html).toContain('<div class="kb-quote">我用 am，你用 are</div>');
  });

  it("空行被跳过", () => {
    expect(renderKbBody("\n\n\n")).toBe("");
  });

  it("CRLF 换行同样能解析", () => {
    expect(renderKbBody("## 标题\r\n- 项")).toContain('<h4 class="kb-h4">标题</h4>');
  });

  it("不产出调用方之外的标签，文本原样保留（调用方负责 esc）", () => {
    const html = renderKbBody("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });
});
