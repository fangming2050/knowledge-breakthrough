# 星仔答题大冒险 · knowledge-breakthrough

纯静态单页答题游戏，零外部依赖，电脑浏览器打开即可玩。
线上地址：https://fangming2050.github.io/knowledge-breakthrough/

## 英语词库：数据分层

```
words-data/                    ← 唯一真源（人工维护，按教材分册，一册一个文件）
  pep-primary-g3-s1.json         小学三年级上
  ...                            小学 3~6 年级共 8 册
  pep-junior-g7-s1.json          ← 未来加初中：丢文件即可
  pep-senior-g10-s1.json         ← 未来加高中：同上
  _themes.json                    趣味主题词（48 词，从旧 words.json 迁移）
  _overrides.json                 可选：人工修正个别词条
        │  node build-words.mjs（扫描目录 → 清洗 → 合并 → 去重）
        ▼
words.json / words.bundle.js     ← 编译产物，请勿手改
```

`words.json` 是网站所需格式（扁平 `words[]` + `stages` / `books` / `topics`）；
`words.bundle.js` 是它的同步副本：浏览器禁止 `file://` 页面 `fetch` 本地文件，
但允许 `<script src>` 加载同目录 `.js`，所以双击 `index.html` 也能玩到完整词库。
线上 http(s) 会优先 `fetch("./words.json")` 覆盖副本。

**改完词库的标准动作：**

```bash
node build-words.mjs
git add words-data/ words.json words.bundle.js
```

线上推送 `words.json` 即生效；本地双击预览也必须跑一次脚本（否则看到的是上一次的副本）。

## 加一册新单词表（初中 / 高中 / 其他教材）

只需两步，**不用改页面代码**：

1. 在 `words-data/` 新建一个 JSON，文件名按 `{版本}-{学级}-g{年级}-s{册}.json`：
   - `pep-junior-g7-s1.json` → 初中七年级上
   - `pep-senior-g10-s1.json` → 高中高一上
   - `fltrp-junior-g8-s2.json` → 外研版初中八年级下（版本前缀随意）
2. 跑 `node build-words.mjs`。

构建脚本会自动推算 `stage` / `grade` / `term` / `edition`，生成册元数据、学级页签和分组；
页面里原本置灰的「初中 / 高中」页签会自动解锁并显示新册。
`STAGE_DEFS`（脚本顶部）预置了小学 / 初中 / 高中 / 趣味主题四个学级；
出现未知学级时会自动追加，不会丢数据。

册文件结构与现有小学册一致：

```json
{
  "id": "pep-junior-g7-s1",
  "title": "人教版初中英语 · 七年级上",
  "stage": "junior",
  "edition": "PEP",
  "source": "来源说明",
  "units": [
    { "id": "u1", "title": "Unit 1", "words": [
      { "en": "textbook", "zh": "n. 教科书；课本", "phonetic": "/ˈtekstbʊk/" }
    ]}
  ]
}
```

`stage` / `grade` / `term` 可显式写在文件里覆盖文件名推算；`phonetic` 可省略。
建议**每册至少 10 个词**，否则一局 10 题会自动用同学级、再全库的词补足（优先保证不出现重复单词）。

## 词典释义怎么变成选项

原始 `zh` 是词典式长释义（`n. 袋；猎获物；（俚）一瓶啤酒；vt. …`），不适合直接当按钮文字。
构建脚本会清洗成三个字段，原文一字不丢：

| 字段 | 说明 | 例（`ruler`） |
|---|---|---|
| `meaning` | 四选一选项用的**简短中文释义**（首段干净中文，≤14 字） | `尺` |
| `gloss` | **完整词典释义**，答题后在词卡里揭示 | `n. 尺；统治者；[测] 划线板，划线的人` |
| `pos` | 从词性前缀提取 | `n.` |

清洗会剥离 `[计]` / `《…》` / `〔…〕` / 括号与引号内容、跳过纯英文义项与「的变体」等元信息。
极少数词典只给了变体说明（如 `just a minute`），用 `words-data/_overrides.json` 按单词覆盖：

```json
{ "just a minute": { "meaning": "等一下" } }
```

可覆盖 `meaning` / `pos` / `phonetic` / `gloss` / `example` / `exampleCn` / `topic` / `level`。

## 题目是怎么来的

- 每个词自动生成四选一，干扰项优先**同一册**，再同学级，再全库；选项每局随机排列，判定、反馈字母、道具、键盘全部跟着打乱后的位置走。
- 同一个英文单词跨册复现时，保留最低年级那条，其余册记在 `alsoIn`，避免一局里抽到同一个词两次。
- 教材册与趣味主题是两个独立维度：学级页签互斥筛选，所以主题词不会被教材词吃掉。
- 教材词没有例句，答完后词卡揭示「完整释义 + 教材出处（书名 · 单元）」；主题词仍揭示例句。

`words.json` 里保留了 `stage` / `grade` / `term` / `edition` / `unit` / `unitTitle` / `source` / `alsoIn`，
以及 `books`（册元数据）和 `topics`（分组，带 `stage` / `grade` / `kind`），
可直接接未来的错题库、难度分级、按年级出题等功能。`level` 已按学级/年级推导 1~3。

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
| `words-data/*.json` | **词库唯一真源**：教材册 + 趣味主题 + 人工修正 |
| `words.json` | 网站所需格式的编译产物，线上 `fetch` 它 |
| `words.bundle.js` | 同一份数据的 JS 副本，供 `file://` 双击使用 |
| `build-words.mjs` | 编译脚本（幂等，可反复运行） |
| `.gitignore` | 忽略 `.DS_Store` 与本地验证临时页 |

## 玩法

首页切换「知识闯关 / 英语词卡」→ 词卡模式先选**学级**（小学 / 初中 / 高中 / 趣味主题），
再选**册或主题** → 10 关。答对 100 分、连击递增加分、8 秒内 +30、
3 颗爱心、提示 ×2、换题 ×1，结算给星级与徽章。
词卡答题前只露单词 / 音标 / 词性，答完翻开释义与出处，点小喇叭可听原生发音。

键盘：`1-4` / `A-D` 选答案，`H` 提示，`S` 换题，`R` 听发音，`Enter` 下一题。
