# 星仔答题大冒险 · knowledge-breakthrough

纯静态单页答题游戏，零外部依赖，电脑浏览器打开即可玩。
线上地址：https://fangming2050.github.io/knowledge-breakthrough/

## 知识库：Obsidian 式双向链接（知识点关联）

知识点用 **Markdown 文件**管理，可以直接拿 Obsidian 打开 `knowledge-bank/` 目录编辑、预览双链，
不需要学私有格式。答题后，题目关联的知识点会以「延伸阅读」小标签出现在反馈浮层里，
点开卡片能顺着双链一直逛下去——这就是「答完这道题，还能认识这个人/这个概念」的入口。

```
knowledge-bank/                ← 唯一真源（人工维护，一个知识点一个 .md，按科目分目录）
  chinese/cn-li-bai.md          人物 · 李白
  chinese/cn-gou-jian.md        人物 · 勾践
  chinese/wk-lun-yu.md          典籍 · 论语
  chinese/wk-jing-ye-si.md      作品 · 静夜思
  chinese/idioms/01-study/…        成语 · 学习态度与坚持（15）
  chinese/idioms/02-fable/…        成语 · 成语故事与寓言（25）
  chinese/idioms/03-scenery/…      成语 · 写景与季节自然（20）
  chinese/idioms/04-people/…       成语 · 人物神态、动作与品质（25）
  chinese/idioms/05-method/…       成语 · 时间、数量与做事方法（15）
  …                              （当前 162 个知识点，覆盖四类语文题）
        │  node build-kb.mjs（解析 frontmatter + 双链 → 校验 → 反算反链/被引用）
        ▼
knowledge.json / knowledge.bundle.js   ← 编译产物，请勿手改
```

**单条知识点文件长这样**（`knowledge-bank/chinese/cn-li-bai.md`）：

```markdown
---
id: cn-li-bai          # 全局唯一、永不改动的稳定 ID；文件名也用 id.md
title: 李白
subject: chinese
type: person           # person / work / book / idiom / concept / event / place / word
tags: [唐代, 诗人, 诗仙]
aliases: [李太白, 青莲居士]
---

李白，唐代浪漫主义诗人，被后人称为「诗仙」。

## 相关知识点
- 与 [[cn-du-fu|杜甫]] 并称「李杜」。
```

三条必须遵守的约定：

1. **链接写 `[[id|显示文字]]`，不写标题**——笔记改名后 `[[标题]]` 会全断，`[[id]]` 不会。
2. **只写正向链接**，反向链接（谁引用了我）由构建脚本自动反算，不要手写。
3. **文件名 = `id.md`**，id 全局唯一；脚本会校验双链目标存在、`kb` 引用存在，断链直接构建失败。

**外部知识链接（可选 `links`）**：想在知识点弹窗最后一行给出参考网址，在 frontmatter 加 `links` 列表。
写法是「标题 | 地址」，只写地址时自动用域名兜底；只接受 `http(s)`（`javascript:` 之类会被丢弃并报错）：

```markdown
---
id: en-modal-can
title: 情态动词 can
subject: english
type: concept
links:
  - "牛津词典 · can 释义 | https://www.oxfordlearnersdictionaries.com/definition/english/can1"
  - https://englishlive.ef.com/en/blog/language-lab/modal-verbs   # 无标题，显示 englishlive.ef.com
---
```

弹窗底部固定有「知识链接」一栏：有链接就逐条列出（新标签页打开），没有就显示「暂无知识链接」。
**加之前最好先点开确认地址有效**——曾经凭印象写过路径，结果是 404。

**让题目挂上知识点**：在 `quiz-data/*.json`（或 `words-data` 的词条）里加可选字段 `kb`：

```json
{ "q": "「床前明月光」的下一句是什么？", "o": [...], "a": 0,
  "src": "《静夜思》· 李白", "tip": "……", "kb": ["cn-li-bai"] }
```

**标注题目难度**：加可选字段 `level`，值只认 `easy` / `mid` / `hard`（也接受 `易` / `中` / `难` 和 `1` / `2` / `3`）。
题卡上的难度徽章直接读这个字段：

```json
{ "q": "「床前明月光」的下一句是什么？", "o": [...], "a": 0,
  "src": "《静夜思》· 李白", "tip": "……", "kb": ["cn-li-bai"], "level": "easy" }
```

| 位置 | 字段 | 说明 |
|---|---|---|
| `quiz-data/*.json` | `questions[].level` | 语文 / 英语语法题 |
| `quiz-data/_geo-*.json` | 每题 `level` | 由 `build-geo-bank.mjs` 转写进 `bank.ts` |
| `src/data/bank.ts` | 每题 `level` | 数学 / 科学 / 历史国学手写题 |
| `words-data/_themes.json` | 每题 `difficulty` | 趣味主题词 |
| overrides（`build-words.mjs`） | `difficulty` | 教材词按 `level` 自动推导，可在此覆盖 |

**没填就按「易」**。构建脚本会校验取值，写错（如 `"很难"`）会让 `build-quiz.mjs` 直接报错指出是哪个文件的第几题，不会静默变成一个奇怪的档位。

**标准管理流程**（三步，和题库/词库一致）：

```bash
# ① 用 Obsidian 编辑/新增知识点，或在题目里填 kb
# ② 重新构建（两个脚本都要跑：kb 需要读题库的 kb 字段来反算 usedBy）
node build-quiz.mjs
node build-kb.mjs
# ③ 提交源数据 + 两个产物
git add knowledge-bank/ quiz-data/ knowledge.json knowledge.bundle.js quiz.json quiz.bundle.js
```

当前规模：**171 个知识点（语文 162 + 英语语法 9）/ 零断链 / 零孤立节点**，五类题 **391/391 全部挂接**：
- `type: person` 人物 **30** 个：李白、杜甫等诗人，孔子、司马迁、范仲淹等学者/文人，勾践、蔺相如、诸葛亮等历史人物；新增柳宗元、李密、王禹偁；
- `type: book` 典籍 **8** 部：论语、左传、韩非子、战国策、吕氏春秋、庄子、新序、古文观止；
- `type: work` 作品 **24** 部：静夜思、春晓等诗词 5 部 + 《古文观止》20 篇文言文解析（陋室铭、爱莲说、桃花源记、五柳先生传、小石城山记、曹刿论战、烛之武退秦师、季梁谏追楚师、郑庄公戒饬守臣、齐桓下拜受胙、出师表、陈情表、捕蛇者说、种树郭橐驼传、待漏院记、滕王阁序、岳阳楼记、醉翁亭记、前赤壁赋、报任安书）。
- `type: idiom` 成语 **100** 个：按 5 大主题分目录，每篇含释义、**2 条面向小学生的原创例句**、出处或用法小知识，用双链串起同主题成语及典籍、人物。

文言文解析源文件放在 `文言文/`（20 篇归纳整理 + 整列列表 + 历史时间轴），已加入 `.gitignore` 不入库；其知识点见 `knowledge-bank/chinese/`，以 `wk-` 前缀命名，统一链到 [[wk-gu-wen-guan-zhi|古文观止]] 或对应作者。文言文题目（prose.json）共 60 题，其中 50 题由 20 篇知识点衍生（作者、名句、主旨、文体典故），每题挂接对应作品与作者 `kb`，答题后点标签即可漫游到解析。新增题目沿用「一个知识点出 2~3 题」的约定，选项正确答案位置已打散。
成语知识点放在 `knowledge-bank/chinese/idioms/` 下 5 个主题子目录，id 统一 `cy-<拼音>` 前缀、`type: idiom`，正文固定 `## 例句` / `## 小知识` / `## 相关知识点` 三节。出处只写有确切依据的（如「掩耳盗铃」原文见《吕氏春秋·自知》的「盗钟」，「卧薪尝胆」的「卧薪」为后人增饰），无把握的书名不硬写；例句是原创示范句，不是古籍引文。成语题卡（idiom.json）共 110 题：原有 10 题 + 按成语知识点衍生的 100 题（90 个成语各 1 题、10 个寓言成语再加 1 道道理题），题型覆盖释义理解、语境选词、寓意道理、出处典故、字词理解；正确答案下标已打散（28/32/25/25）。100 个成语知识点全部被题目直接挂接，答题后点标签即可进入成语卡片。前端 `KB_TYPE_LABEL` 已补齐 `book` / `idiom` 的中文显示。
若新增题目，务必给它挂 `kb`，并确认 `quizSources()` 会把 `kb` 传进抽题池（曾因漏传导致本地看不到标签）。
`knowledge.bundle.js` 是 `knowledge.json` 的同步副本，供 `file://` 双击预览；线上 http(s) 优先 `fetch` JSON。

## K12 教材知识点（卡册增量）

除人工精写卡外，知识卡册还接入了 K12 教材知识点数据集（18,123 条，覆盖语文、数学、英语、物理、化学、生物、历史、地理、思政、通用）。数据放在同级目录 `../k12-knowledge-points/`，由 `node build-k12-kb.mjs` 转成 `k12-knowledge.json` / `k12-knowledge.bundle.js`；卡册打开时才按需加载，不拖慢首屏答题。卡片按「学科册子 → 年级专题」浏览，正文含学习目标、易错提醒、教材章节出处，底部可顺着前置/相关关系继续漫游；低置信度条目会显式提示对照课本。

数据来源：云一工作室猫叔的 [k12-knowledge-points](https://github.com/mmlong818/k12-knowledge-points)，许可证 PolyForm Noncommercial 1.0.0（仅可个人使用/学习/修改与非商业分发）。
Required Notice: Copyright © 2026 猫叔 (https://github.com/mmlong818/k12-knowledge-points)

## 题库：分类管理

语文题与英语语法题都已从 `index.html` 里抽离，改为和英语词库同构的 JSON 题库，**按专题分类**：

```
quiz-data/                     ← 唯一真源（人工维护，一个专题一个文件）
  poetry.json                   古代诗词（10 题）
  prose.json                    文言文（60 题，含 20 篇古文观止解析衍生题）
  people.json                   名人事迹（10 题）
  idiom.json                    成语典故（110 题，100 个成语知识点全覆盖）
  english.json                  英语语法（201 题，四年级五大语法板块）
        │  node build-quiz.mjs（扫描目录 → 字段校验 → 去重 → 合并）
        ▼
quiz.json / quiz.bundle.js      ← 编译产物，请勿手改
```

当前规模：5 个专题 / 391 题（诗词 10 + 文言文 60 + 名人 10 + 成语 110 + 英语语法 201）。
玩法上选「知识闯关 → 语文」或「知识闯关 → 英语语法」即出现对应专题页签，
可单选一个专题，也可选「全部专题」混合；「全部混合」里语文题与英语题都会抽到。

**学科如何区分**：分类 id 以 `en-` 开头即视为英语语法，其余视为语文。前端用
`sliceQuizBySubject()`（`src/lib/sources.ts`）按前缀把题库切成两个学科，因此**新增英语专题
只要 id 用 `en-` 开头，再在 `SUBJECTS`（`src/data/bank.ts`）里加一个入口即可**。

### 英语语法专题（english，201 题）

面向人教 PEP 四年级，五大板块全部挂到 `knowledge-bank/english/` 的语法卡片上（答题后点标签即进入）：

| 板块 | 知识点 id | 题量 |
|---|---|---|
| 一般现在时 · be 动词 | `en-pres-be` | 29 |
| 一般现在时 · 实义动词与三单 | `en-pres-simple` | 28 |
| 一般将来时 · be going to | `en-future-be-going-to` | 31 |
| 一般将来时 · will | `en-future-will` | 12 |
| 情态动词 can | `en-modal-can` | 25 |
| 一般疑问句 | `en-yn-question` | 27 |
| What 特殊疑问句 | `en-wh-what` | 24 |
| Where 特殊疑问句 | `en-wh-where` | 25 |

另有 `en-grammar` 作为语法地图目录页。句型覆盖：选择填空、三选一并改错（Which is right/wrong）、
中译英、情景对话回答，全部场景取自四年级上下册教材单元（教室、书包、家、职业、课程表、天气、农场、衣服）。


**新增专题或加题**（不用改页面代码）：

1. 在 `quiz-data/` 新建 `<专题id>.json`，或往现有文件 `questions` 数组里加题；
2. 跑 `node build-quiz.mjs`；
3. 提交 `quiz-data/ quiz.json quiz.bundle.js`（三者必须同步）。

专题文件格式：

```json
{
  "id": "poetry", "label": "古代诗词", "color": "#F05436",
  "order": 1, "desc": "课本里的诗词名句、作者与情感",
  "questions": [
    { "q": "题干", "o": ["正确项", "干扰1", "干扰2", "干扰3"], "a": 0,
      "src": "《静夜思》· 李白", "tip": "答案解析" }
  ]
}
```

约定与校验：`o[0]` 恒为正确项、`a` 为其在 `o` 中的下标（页面仍会打乱显示顺序）；
每题 4 个非空且不重复的选项；题干、题目 id 全局不重复；少于 4 题的专题会被构建脚本拒绝。
`src` 与 `tip` 来自 JSON，页面渲染前一律做 HTML 转义，避免题库内容被当成代码执行。
`quiz.bundle.js` 是 `quiz.json` 的同步副本，供 `file://` 双击预览；线上 http(s) 优先 `fetch` JSON。

## 英语词库：数据分层

```
words-data/                    ← 唯一真源（人工维护，按教材分册，一册一个文件）
  pep-primary-g3-s1.json …       小学 3~6 年级共 8 册
  pep-junior-g7-s1.json …        初中 7/8 年级上下册 + 九年级全册，共 5 册
  pep-junior-g9.json             ↑ -s 可省略 = 全册
  pep-senior-g10-s1.json         ← 未来加高中：丢文件即可
  _themes.json                    趣味主题词（48 词）
  _overrides.json                 人工修正个别词条（首义项生僻 / 原数据错位）
        │  node build-words.mjs（扫描目录 → 清洗 → 合并 → 去重）
        ▼
words.json / words.bundle.js     ← 编译产物，请勿手改

当前规模：13 册 / 2858 词 / 4 学级 / 19 分组（小学 818、初中 1992、主题 48）。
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

1. 在 `words-data/` 新建一个 JSON，文件名按 `{版本}-{学级}-g{年级}[-s{册}].json`：
   - `pep-junior-g7-s1.json` → 初中七年级上
   - `pep-senior-g10-s1.json` → 高中高一上
   - `fltrp-junior-g8-s2.json` → 外研版初中八年级下（版本前缀随意）
   - `pep-junior-g9.json` → **省略 `-s` 即全册**（`term=0`，短标签「九年级」）
2. 跑 `node build-words.mjs`。

构建脚本会自动推算 `stage` / `grade` / `term` / `edition`，生成册元数据、学级页签和分组；
页面里置灰的学级页签会自动解锁并显示新册（初中已收录，高中仍待加册）。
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

`stage` / `grade` / `term` 可显式写在文件里覆盖文件名推算（`term: 0` = 全册）；`phonetic` 可省略。
建议**每册至少 10 个词**，否则一局 10 题会自动用同学级、再全库的词补足（优先保证不出现重复单词）。

## 词典释义怎么变成选项

原始 `zh` 是词典式长释义（`n. 袋；猎获物；（俚）一瓶啤酒；vt. …`），不适合直接当按钮文字。
构建脚本会清洗成三个字段，原文一字不丢：

| 字段 | 说明 | 例（`ruler`） |
|---|---|---|
| `meaning` | 四选一选项用的**简短中文释义**（首段干净中文，≤14 字） | `尺` |
| `gloss` | **完整词典释义**，答题后在词卡里揭示 | `n. 尺；统治者；[测] 划线板，划线的人` |
| `pos` | 从词性前缀提取 | `n.` |

清洗会剥离 `[计]` / `《…》` / `〔…〕` / `〈美〉` / `【食】` 等标注、括号与引号内容、
跳过纯英文义项与「的变体」等元信息；若清洗后仍残留拉丁字符，会再剥一次引文取中文。
原始数据写「无 / 暂无 / 未收录」的占位词条会被直接跳过（除非修正表给了释义），
**绝不把标注文字、占位值或乱码当选项**（如 `second floor` 曾是「美」，`maths book` 曾是「无」）。

有三类情况必须用 `words-data/_overrides.json` 人工修正：

| 情况 | 例 | 修正 |
|---|---|---|
| 词典首义项是生僻义，不是教材常用义 | `good → 好处`、`get → 生殖`、`fine → 罚款` | `{"good": {"meaning": "好的"}}` |
| 原数据错位或只写「变体说明」 | `made of → “make certain”的变体` | `{"made of": {"meaning": "由…制成"}}` |
| 原数据用「无」占位的短语 / 专有名词 | `maths book → 无`、`Maria → 母驴` | `{"maths book": {"meaning": "数学书"}}` |

修正表按英文单词（不区分大小写）精确匹配，**优先级高于自动清洗且早于跳过判断**，
所以连「清洗不出中文」的坏词条也能救回来。目前已修 120 余条基础词、常用短语与专有名词译名。
可覆盖 `meaning` / `pos` / `phonetic` / `gloss` / `example` / `exampleCn` / `topic` / `level`。
以后加新册若再遇到类似词条，照这个格式加一行即可。

## 题目是怎么来的

- 每个词自动生成四选一，干扰项优先**同一册**，再同学级，再全库；选项每局随机排列，判定、反馈字母、道具、键盘全部跟着打乱后的位置走。
- 同一个英文单词跨册复现时，保留最低年级那条，其余册记在 `alsoIn`，避免一局里抽到同一个词两次。
- 教材册与趣味主题是两个独立维度：学级页签互斥筛选，所以主题词不会被教材词吃掉。
- 教材词没有例句，答完后词卡揭示「完整释义 + 教材出处（书名 · 单元）」；主题词仍揭示例句。
- 词库上千词后，每局只随机抽 60 个词生成源题（够 10 题 + 换题 + 排除已用），
  干扰项候选只洗牌一次、各题从不同起点轮询，避免 O(n²) 拖慢开局。常量 `WORD_POOL_CAP` 可改。
- 含空格或标点的短语（604 条，如 `Good morning!`）会记 `isPhrase: true`，词卡自动缩小字号以免撑高卡片。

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
| `index.html` | 游戏页面（HTML/CSS/JS；数学/科学等学科题仍在 `BANK`，语文题与英语语法题走 `quiz.json`） |
| `knowledge-bank/**/*.md` | **知识库唯一真源**：一个知识点一个 `.md`，Obsidian 可直接编辑 |
| `knowledge.json` / `knowledge.bundle.js` | 知识库编译产物（线上 fetch / 本地双击副本） |
| `build-kb.mjs` | 知识库编译脚本：解析双链、校验断链、反算反链与 usedBy |
| `quiz-data/*.json` | **题库唯一真源**：5 个专题各一个文件（id 以 `en-` 开头归英语语法；题目可用 `kb` 挂知识点） |
| `quiz.json` / `quiz.bundle.js` | 题库编译产物（线上 fetch / 本地双击副本） |
| `build-quiz.mjs` | 题库编译脚本（幂等，可反复运行） |
| `words-data/*.json` | **词库唯一真源**：教材册 + 趣味主题 + 人工修正 |
| `words.json` | 网站所需格式的编译产物，线上 `fetch` 它 |
| `words.bundle.js` | 同一份数据的 JS 副本，供 `file://` 双击使用 |
| `build-words.mjs` | 编译脚本（幂等，可反复运行） |
| `src/lib/*.ts` | **数据层 TypeScript 源码**：normalize / 洗牌 / 判题 / 计分等纯逻辑，不碰 DOM |
| `src/components/*.tsx` | React 组件：吉祥物、选项、词卡、反馈浮层、知识点弹窗等 |
| `src/state/reducer.ts` | 一局游戏的状态机（纯函数，所有计分与连击规则只在这里） |
| `src/hooks/*.ts` | 音效（Web Audio）、英文朗读、粒子特效 |
| `src/styles/` | `tokens.css` 设计令牌 + 按区块拆分的样式 |
| `tests/*.test.ts` | Vitest 单元测试 + 真实数据集成测试 |
| `.gitignore` | 忽略 `.DS_Store`、本地验证临时页与 Node 产物 |

## 数据层（TypeScript）与开发命令

游戏的「纯计算」部分（数据校验、选项洗牌、判题下标、计分、星级徽章）抽成
TypeScript 模块放在 `src/lib/`，有 99 个 Vitest 用例覆盖。UI 层是 React，
通过正常的 `import` 直接调用数据层，不再经过 `window` 挂载。

需要 Node **24+**（见 `.nvmrc`）。

```bash
nvm use                       # 切到 Node 24
npm install
npm run dev                   # 开发服务器（热更新）
npm run check                 # 类型检查 + 全部单测
npm run build                 # 数据构建 + 打包到 dist/
```

| 命令 | 作用 |
|---|---|
| `npm run typecheck` | `tsc --noEmit`，严格模式（含 `noUncheckedIndexedAccess`） |
| `npm test` | Vitest 跑全部用例，含读取真实 `quiz.json` / `knowledge.json` 的集成测试 |
| `npm run build:data` | 依次跑 words / quiz / kb 三个构建脚本 |
| `npm run build` | 数据构建 + `vite build`，产物在 `dist/` |
| `npm run preview` | 预览 `dist/` 构建产物 |
| `npm run deploy` | 构建并推送到 `gh-pages` 分支 |

**为什么产物能在 `file://` 下双击打开**：`<script type="module">` 在 `file://`
下会被 CORS 拦截，双击预览立刻报错。构建后把脚本标签改回普通 `defer` 脚本，
产物本身是不拆包的单文件 IIFE，`file://` 与 `https://` 两条通道都能用。

数据层里带了一条**防回归测试**：`tests/make-question.test.ts` 断言
「洗牌后 `options[answer]` 必须等于源题正确项」，`tests/data-integrity.test.ts`
还会用真实题库、知识库逐题核对答案语义——之前成语题卡 50 道题答案错位
（把「临危不惧」判成「怒气冲冲」）就是靠这类断言才能拦住。

## 玩法

首页切换「知识闯关 / 英语词卡 / 句子跟读」→ 闯关模式选学科；选「语文」后多出**专题页签**（古代诗词 / 文言文 / 名人事迹 / 成语典故 / 全部专题）。词卡模式先选**学级**（小学 / 初中已收录，高中置灰待加册 / 趣味主题），
再选**册或主题** → 10 关。答对 100 分、连击递增加分、8 秒内 +30、
3 颗爱心、提示 ×2、换题 ×1，结算给星级与徽章。
词卡答题前只露单词 / 音标 / 词性；答完后反馈以半透明浮层盖在选项上方（仍能看见选项），
词卡释义与出处也收进浮层；浮层内容多行时选项区自动增高以留出卡片内边距，
不必下滑就能点「下一题」。点小喇叭可听原生发音。
答完题若带有知识点关联，浮层里会出现「延伸阅读」标签，点开弹出知识点卡片，
卡片正文里的蓝色双链和下方标签都能继续点，按 `Esc` 或点 × / 遮罩关闭。

小喇叭走浏览器原生 `SpeechSynthesis`（Web Speech API），零依赖、不耗流量。启动时从 `getVoices()` 里**显式挑一个英文语音**（优先美音、自然音色，排除中文与搞怪语音），并监听 `voiceschanged` 等语音列表异步加载完成——只写 `lang="en-US"` 而不指定 `voice` 时，中文系统的浏览器常拿默认中文引擎念英文，会逐字母拼读、怪腔怪调。若系统一个英文语音都没有，会提示换 Chrome 或到系统设置里安装英文朗读声音（macOS 选 Samantha / Alex，Windows 选 Microsoft Aria / Zira）。朗读前还会把词条里的 `...`、`sb.`、`sth.` 转成能读的英文，避免被念成 "dot dot dot" / "S B"。

「句子跟读」是英语专题的玩法：内置 107 句人教版 PEP（三年级起点）三上、三下、四上的重点句型（`src/data/sentences.ts`，由 `raw-quiz-bank/english-sentences.xlsx` 生成），共用上面那条朗读通道，但把整句语速放慢到 0.68（正常 0.92），并保留句末 `?` / `.` / `!` 让语音引擎处理语调。可点「看中文」折叠释义、`R` 重听、`←` `→` 换句；这一页不答题、不计分。

键盘：`1-4` / `A-D` 选答案，`H` 提示，`S` 换题，`R` 听发音，`Enter` 下一题；句子跟读页 `R` 重听、`←` `→` 换句。

## 技术栈与 GitHub Pages 部署

前端是 **Vite + React 19 + Tailwind CSS 4**，样式令牌集中在 `src/styles/tokens.css`，
组件在 `src/components/`，状态机在 `src/state/reducer.ts`。

### 部署方式：`gh-pages` 分支

GitHub Pages 走「分支部署」模式，从某个分支的**根目录**读 `index.html`。
构建产物放在独立的 `gh-pages` 分支，`master` 保持源码原样——
这样线上不会把 `src/`、`tests/`、`knowledge-bank/` 这些源码一起暴露出去。

```
master          源码（React 源码 + 数据源）
  │
  ├─ npm run deploy    构建 + 推送产物
  ▼
gh-pages        只有站点文件（index.html / assets/ / *.json / *.bundle.js）
  │
  ▼
GitHub Pages    从 gh-pages 分支根目录提供静态文件
```

**首次切换**（只需做一次）：

1. `npm run deploy` 构建并推送 `gh-pages` 分支
2. GitHub → Settings → Pages → Build and deployment
   - Source 选 **Deploy from a branch**
   - Branch 选 **`gh-pages` / (root)**
   - Save
3. 等 1~2 分钟，访问 https://fangming2050.github.io/knowledge-breakthrough/

**日常发布**：改完源码后

```bash
npm run build:data     # 若改过 knowledge-bank / quiz-data / words-data
npm run deploy         # 构建并推送 gh-pages
```

### 部署脚本做了什么

`deploy.mjs` 在推送前会逐项校验产物，任一项不通过就拒绝发布：

- `index.html` 里引用的每个 `./xxx` 资源都真实存在（不会推出白屏站点）
- 三个数据副本（`words` / `quiz` / `knowledge`）齐全
- `assets/app.js` 不含 ESM `import`/`export`（产物必须自包含）
- `index.html` 不含 `<script type="module">`——module 脚本在 `file://`
  下会被 CORS 拦，去掉后双击 `dist/index.html` 也能玩

`gh-pages` 分支每次都被**完全重建**（清空工作区再放入产物），
不会残留上一版的 hash 文件，也不会混入源码。

调试用法：

```bash
node deploy.mjs --dry-run    # 只构建 + 校验，不推送
node deploy.mjs --no-build   # 复用已有 dist/，跳过构建
```

### 本地预览

```bash
npm run dev            # 开发服务器（热更新）
npm run build          # 构建到 dist/
npm run preview        # 预览构建产物
```

`dist/index.html` 是自包含的，直接双击也能玩（相对路径 + 无 module 脚本）。
