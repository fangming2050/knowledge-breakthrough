# 题库表格填写说明

本目录的 `*.xlsx` 是题库与句库的**编辑入口**，`quiz-data/*.json` 与 `src/data/bank.ts` 是编译用的真源。
两者的衔接方式因科目而异：

```
语文（4 专题合并 1 表）   chinese-quiz.xlsx   ─┐
英语（1 表）              english-quiz.xlsx   ─┤ node xlsx-to-quiz.mjs ─→ quiz-data/*.json ─→ node build-quiz.mjs ─→ quiz.json + quiz.bundle.js
                                             │
数学 / 科学 / 历史国学     math- / science- / history-quiz.xlsx  ─→ 只校验，真源仍是 src/data/bank.ts
地理常识（只读快照）        geography-quiz.xlsx  ─→ 只校验，真源是 quiz-data/_geo-*.json → build-geo-bank.mjs → bank.ts
英语句子跟读              english-sentences.xlsx ─→ node sentences-to-ts.mjs ─→ src/data/sentences.ts（编译期静态导入）
```

## 〇、当前收录

| 表格 | 科目 | 题数 | 专题 | 回写 |
| --- | --- | --- | --- | --- |
| `chinese-quiz.xlsx` | 语文（合并） | 190 | `topic` 列区分 poetry 10 / prose 60 / people 10 / idiom 110 | ✅ 转回 `quiz-data/*.json` |
| `english-quiz.xlsx` | 英语语法 | 201 | 无 | ✅ 转回 `quiz-data/english.json` |
| `math-quiz.xlsx` | 数学 | 11 | 无 | ⚠️ 真源在 `src/data/bank.ts` |
| `science-quiz.xlsx` | 科学 | 14 | 无 | ⚠️ 同上 |
| `history-quiz.xlsx` | 历史国学 | 11 | 无 | ⚠️ 同上 |
| `geography-quiz.xlsx` | 地理常识 | 267 | `topic` 列区分 overview 108 / china 78 / world 81 | ⚠️ **只读快照**，见下 |
| `english-sentences.xlsx` | 英语句子跟读 | 107 | 无 | ✅ 生成到 `src/data/sentences.ts` |

**关于「只读快照」与 `bank.ts` 科目**：这些表用于阅读、校对、批量查找，改动后需手动同步回源文件。
其中地理常识尤其要注意——它的 260/267 题由 `build-geo-bank.mjs` 从 `quiz-data/_geo-*.json`
自动生成到 `bank.ts` 的标记块里（文件内已注明「请勿手改」）。**要改地理题，请改 `_geo-*.json`
再重跑 `node build-geo-bank.mjs`**，不要改表格或直接改 `bank.ts`，否则下次构建会被覆盖。

## 〇·一、常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run xlsx` | 表格 → `quiz-data/*.json`（语文/英语会写文件，其余只校验） |
| `npm run xlsx:check` | 只校验不写文件，出错时列出具体行号（改表后先跑这个） |
| `npm run sentences` | 句子表 → `src/data/sentences.ts`（只改文件里的标记块） |
| `npm run sentences:check` | 只校验句子表，不写文件 |
| `npm run quiz:xlsx` | 题库 → 表格（**已存在的表默认不覆盖**） |
| `npm run quiz:xlsx:dry` | 只报告会写哪些表 |
| `node quiz-to-xlsx.mjs --force --only chinese,math` | 强制重写指定的表 |
| `node xlsx-to-quiz.mjs <某个.xlsx> --out /tmp/x.json` | 只转一个表，结果落别处 |
| `npm run build:data` | 表格 → JSON → 编译产物一条龙 |

转换是**全有或全无**的：只要有一行不合格，脚本会带行号列出所有问题并退出，不写任何文件，
也不会产生半成品 JSON。

⚠️ `quiz-to-xlsx.mjs` 会**覆盖**已有表格，只在该表确实要按 JSON/bank.ts 重建时用 `--force`；
日常编辑请直接改表格，别反向导出一遍把手工修改冲掉。

### 句子跟读表（`english-sentences.xlsx`）

这个表和题库不同，只有 4 列：

| 列 | 名称 | 说明 |
| --- | --- | --- |
| A | `id` | 唯一编号，现有 `en-s001` ～ `en-s107`，新增顺延为 `en-s108` |
| B | `en` | 要朗读的英文，**保留句末标点**（问号/句号/感叹号），语音引擎靠它判断语调 |
| C | `cn` | 中文意思，界面上默认折叠 |
| D | `note` | 用法提示，显示在句子卡片底部；可以为空 |

它不参与题库编译，而是生成到 `src/data/sentences.ts` 的标记块内：

```
// >>> 句子库 BEGIN（由 sentences-to-ts.mjs 生成，请勿手改）
// <<< 句子库 END
```

标记块**外面**的代码和注释不会被改动，可以放心在文件其他地方加逻辑。
改完表格跑 `npm run sentences`（或 `npm run build:data`）即可生效。

## 一、列说明

| 列 | 名称 | 说明 |
| --- | --- | --- |
| A | `id` | 唯一编号，格式 `前缀_三位数字`，如 `en_001`。**新增题一律追加到表格最末尾**，编号顺延（下一条是 `en_202`），绝不要重排已有编号 |
| B | `type` | 题型代码，已设下拉，只能四选一，见下表 |
| C | `stem` | 题干 |
| D–G | `option_A` ~ `option_D` | 四个选项，**只写内容，不要手写「A. 」前缀**，前端会打乱顺序并重新编号 |
| H | `answer` | 标准答案，格式按题型见下表 |
| I | `tags` | 知识点 id（英文 slug）+ 出处，英文逗号分隔，见第三节 |
| J | `topic` | **只有 `chinese-quiz.xlsx` 与 `geography-quiz.xlsx` 有这一列**，填专题代码，见下表 |
| K | `difficulty` | 难度，已设下拉：`easy` / `mid` / `hard` |
| L | `analysis` | 答案解析，答题后展示给孩子看 |

`topic` 允许的取值（**只填代码，不填中文名**）：

| 表格 | topic 取值 | 含义 |
| --- | --- | --- |
| `chinese-quiz.xlsx` | `poetry` | 古代诗词（10 题） |
| | `prose` | 文言文（60 题） |
| | `people` | 名人事迹（10 题） |
| | `idiom` | 成语典故（110 题） |
| `geography-quiz.xlsx` | `overview` | 地理总览（108 题） |
| | `china` | 中国地理（78 题） |
| | `world` | 世界地理（81 题） |

语文表的 `topic` 就是**该题所属的分类**：换一个 topic 就等于把题换到另一个专题下，
分类的标题/颜色/排序仍从 `quiz-data/<分类>.json` 读取，不写在表格里。
topic 填错或留空会直接报错（地理表还会校验是否在三个合法值内）。

## 二、题型与答案格式

| `type` | 题型 | `answer` 写法 | 选项列 |
| --- | --- | --- | --- |
| `SINGLE_CHOICE` | 单选 | 单个大写字母，如 `C` | 四个都要填 |
| `MULTIPLE_CHOICE` | 多选 | 英文逗号分隔无空格，如 `A,C` | 四个都要填 |
| `TRUE_FALSE` | 判断 | `true` / `false`（也认 `对` / `错`） | 留空 |
| `FILL_BLANK` | 填空 | 见下 | 留空 |

填空题 `answer` 规则：
- 多个空用英文分号 `;` 分隔；
- 同一个空有多种等价写法用竖线 `|` 分隔；
- 例：`JavaScript|JS;1995` 表示第一空填 `JavaScript` 或 `JS` 都算对，第二空必须是 `1995`。
- 题干里用三个下划线 `___` 占一个空，前端会替换成输入框。

## 三、`tags` 的写法（重要）

`tags` 一列同时承载两件事，**用英文逗号分隔**，顺序有讲究：

1. **知识点 id**（英文 slug，如 `en-pres-be`、`cn-li-bai`、`wk-jing-ye-si`、`cy-shou-zhu-dai-tu`）
   → 转成 JSON 的 `kb` 数组，决定答题后「延伸阅读」挂哪个知识点。
   **漏写或写错 id，这道题答题后就看不到对应知识点了。**
2. **出处**（第一个非 slug 项，如 `一般现在时 · be 动词`、`《静夜思》· 李白`）
   → 转成 JSON 的 `src`，显示在解析文字前面。

示例：

| 科目 | tags 写法 |
| --- | --- |
| 英语 | `en-pres-be,一般现在时 · be 动词` |
| 诗词 | `cn-li-bai,wk-jing-ye-si,《静夜思》· 李白` |
| 成语 | `wk-han-fei-zi,cy-shou-zhu-dai-tu,《韩非子·五蠹》` |
| 地理 | `geo-hydrology,世界地理 · 海洋` |
| 数学 / 科学 / 历史国学 | 留空（这几科原本就没有知识点与出处） |

判定规则：**全小写、含连接符、不含中文与空格**的项按知识点 id 处理；其余项里第一个当出处。
所以出处不要写成 `《xxx》` 之外的纯英文小写连字符串，否则会被误认成知识点 id。

英语可用知识点 id（共 9 个，来自 `knowledge-bank/english/`）：

| id | 内容 |
| --- | --- |
| `en-pres-be` | be 动词 am / is / are |
| `en-pres-simple` | 一般现在时 |
| `en-yn-question` | 一般疑问句 |
| `en-wh-what` | What 疑问句 |
| `en-wh-where` | Where 疑问句 |
| `en-modal-can` | 情态动词 can |
| `en-future-will` | 一般将来时 will |
| `en-future-be-going-to` | be going to 结构 |
| `en-grammar` | 语法总览 |

语文与地理的知识点 id 见 `knowledge-bank/<学科>/` 下各文件的 `id:` 一行。

## 四、编辑时容易踩的坑

- **单元格内换行**：Mac 按 `Control + Option + Return`（Windows 是 `Alt + Enter`），转 JSON 时保留为 `\n`。
- **不要在选项里写序号前缀**，否则会出现「A. C. 选项内容」。
- **不要把答案写成小写字母**（`c`），单选答案只认大写 `A`–`D`。
- **不要删除或改动已有行的 `id`**，程序靠 id 做去重和历史兼容。
- 新增行缺 `id`、`stem`、四种选择题型的选项或答案不合法时，编译会直接报错并指出是哪一行，不会静默生成错题。
- 表格开头的 1 行表头不要删，列顺序也不要调整（脚本按表头名读列，改顺序不影响，但改名字会报「缺少必需的列」）。
- 不要在表格里用公式：公式单元格在读取时拿不到值，会被当成空。请把结果粘贴成纯文本。
- 同一题的题干不能与别的题完全重复（会报错），因为前端按题干做本局去重。
- 判断题、填空题的 `option_A`~`option_D` 必须留空，填了会报错。

## 五、字段对应关系（导出时）

| 表格列 | JSON 字段 | 说明 |
| --- | --- | --- |
| `id` | `id` | 稳定编号 |
| `type` | 决定题目形态 | 四种题型之一 |
| `stem` | `q` | 题干 |
| `option_A`~`option_D` | `o` | 数组，顺序即 A/B/C/D |
| `answer` | `a`（选择题）或填空答案 | 选择题转成 0–3 下标 |
| `tags` | `kb` + `src` | `en-` 开头等英文 slug 进 `kb`；第一个中文标签进 `src`（出处） |
| `difficulty` | `level` | `easy` / `mid` / `hard` |
| `analysis` | `tip` | 解析 |

补充说明：

- 表格里没有单独的「出处」列，出处写在 `tags` 的第二个位置（见第三节）。
- `type` 不直接映射成 JSON 字段，而是决定 JSON 里用哪套字段表示答案：
  - `SINGLE_CHOICE` → `a: 0~3`（选项下标）+ `o`
  - `MULTIPLE_CHOICE` → `answers: ["A","C"]` + `o`
  - `TRUE_FALSE` → `answer: true | false`
  - `FILL_BLANK` → `blanks: [["JavaScript","JS"],["1995"]]`（外层是空位，内层是同义写法）
- `quiz-data/english.json` 目前 201 题全部是单选，前端也按四选一渲染；多选题/判断题/填空题
  的数据结构已就绪，但渲染层尚未接入，新增这几种题型前需要先确认前端展示。
