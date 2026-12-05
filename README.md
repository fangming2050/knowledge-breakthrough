# 星仔答题大冒险 · knowledge-breakthrough

纯静态单页答题游戏，零外部依赖，电脑浏览器打开即可玩。
线上地址：https://fangming2050.github.io/knowledge-breakthrough/

## 怎么维护英语词库

**唯一数据源是 `words.json`**，只改这个文件：

- 在 `words` 数组里加一条，至少填 `word`（英文）和 `meaning`（中文释义）；
  可选 `id` / `phonetic` / `pos` / `example` / `exampleCn` / `topic` / `level`。
- `topic` 对应 `topics` 里的 `id`；想加新分组就往 `topics` 里加一条（带 `label` 和 `color`）。
- 每个词会自动生成四选一题目，干扰项优先取同组其他词，选项每局随机排列。
- 有效单词至少 4 个；单组不足 10 个词时会自动用其他组的词补足，避免一局出现重复单词。

**线上（GitHub Pages）**：改完 `words.json` 推送即生效，页面会 `fetch` 最新 JSON。

**本地双击预览**：浏览器禁止 `file://` 页面 fetch 本地文件，所以需要同步一份副本：

```bash
node build-words.mjs
```

它生成 `words.bundle.js`（由 JSON 自动生成，请勿手改），记得一起提交。
也可以起本地服务走和线上一样的通道：`python3 -m http.server`，再访问 `http://localhost:8000/`。

> 忘记跑脚本不影响线上，只是本地双击看到的是上一次生成的词库。

## 切换词卡题型

改 `index.html` 里的 `WORD_QMODE`：

| 值 | 题型 |
|---|---|
| `en2cn`（默认） | 看英文单词，选中文释义 |
| `cn2en` | 看中文释义，选英文单词（答题前隐藏发音，避免剧透） |
| `mix` | 每题随机 |

## 文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 游戏页面（全部 HTML/CSS/JS，含学科题库 `BANK`） |
| `words.json` | **英语词库唯一数据源**，人工维护 |
| `words.bundle.js` | `words.json` 的自动生成副本，供 `file://` 双击使用 |
| `build-words.mjs` | 由 `words.json` 生成 `words.bundle.js` |

## 玩法

首页切换「知识闯关 / 英语词卡」→ 选科目或单词分组 → 10 关。
答对 100 分、连击递增加分、8 秒内 +30、3 颗爱心、提示 ×2、换题 ×1，结算给星级与徽章。
英语词卡答题前只露出单词/音标，答完翻开释义、词性与例句，点小喇叭可听原生发音。

键盘：`1-4` / `A-D` 选答案，`H` 提示，`S` 换题，`R` 听发音，`Enter` 下一题。
