/* 由 src/lib/*.ts 编译打包生成，请勿手改；运行 npm run build:lib 重建 */
"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/lib/index.ts
  var lib_exports = {};
  __export(lib_exports, {
    BASE_SCORE: () => BASE_SCORE,
    COMBO_BONUS_MAX: () => COMBO_BONUS_MAX,
    COMBO_BONUS_STEP: () => COMBO_BONUS_STEP,
    COMBO_DISPLAY_MIN: () => COMBO_DISPLAY_MIN,
    FAST_BONUS: () => FAST_BONUS,
    FAST_WINDOW_SEC: () => FAST_WINDOW_SEC,
    INITIAL_HINTS: () => INITIAL_HINTS,
    INITIAL_LIVES: () => INITIAL_LIVES,
    INITIAL_SKIPS: () => INITIAL_SKIPS,
    TOTAL_QUESTIONS: () => TOTAL_QUESTIONS,
    accuracy: () => accuracy,
    badgesFor: () => badgesFor,
    bankSources: () => bankSources,
    esc: () => esc,
    filterQuizPool: () => filterQuizPool,
    findKbNode: () => findKbNode,
    isFast: () => isFast,
    isPlainObject: () => isPlainObject,
    makeDeck: () => makeDeck,
    makeQuestion: () => makeQuestion,
    normalizeKb: () => normalizeKb,
    normalizeQuiz: () => normalizeQuiz,
    normalizeWords: () => normalizeWords,
    num: () => num,
    pick: () => pick,
    pickReplacement: () => pickReplacement,
    quizSources: () => quizSources,
    rand: () => rand,
    scoreForAnswer: () => scoreForAnswer,
    shuffle: () => shuffle,
    stageWords: () => stageWords,
    starsFor: () => starsFor,
    str: () => str,
    toStringArray: () => toStringArray,
    wordSources: () => wordSources
  });

  // src/lib/utils.ts
  function rand(max, rng = Math.random) {
    return Math.floor(rng() * max);
  }
  function pick(arr, rng = Math.random) {
    if (arr.length === 0) return void 0;
    return arr[rand(arr.length, rng)];
  }
  function shuffle(arr, rng = Math.random) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = rand(i + 1, rng);
      const a = out[i];
      const b = out[j];
      out[i] = b;
      out[j] = a;
    }
    return out;
  }
  var ESC_MAP = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  function esc(input) {
    const s = input == null ? "" : String(input);
    return s.replace(/[&<>"']/g, (c) => ESC_MAP[c]);
  }
  function str(obj, key, fallback = "") {
    const v = obj[key];
    return typeof v === "string" ? v.trim() : fallback;
  }
  function num(obj, key) {
    const v = Number(obj[key]);
    return Number.isFinite(v) ? v : 0;
  }
  function isPlainObject(v) {
    return typeof v === "object" && v !== null && !Array.isArray(v);
  }
  function toStringArray(v) {
    if (!Array.isArray(v)) return [];
    return v.filter((x) => typeof x === "string" && x.trim() !== "").map((x) => x.trim());
  }

  // src/lib/normalize-words.ts
  var MIN_WORDS = 4;
  var TOPIC_PALETTE = ["#F05436", "#FFC53D", "#2E96C4", "#279A64", "#7B5BC4", "#FFDBD0"];
  function dedupeKey(w) {
    return (w.stage === "theme" ? "T:" : "B:") + w.word.toLowerCase();
  }
  function normalizeWord(raw) {
    if (!isPlainObject(raw)) return null;
    const word = typeof raw["word"] === "string" ? raw["word"].trim() : "";
    const meaning = typeof raw["meaning"] === "string" ? raw["meaning"].trim() : "";
    if (!word || !meaning) return null;
    return {
      id: str(raw, "id") || word.toLowerCase().replace(/\s+/g, "_"),
      word,
      meaning,
      phonetic: str(raw, "phonetic"),
      pos: str(raw, "pos"),
      gloss: str(raw, "gloss") || meaning,
      example: str(raw, "example"),
      exampleCn: str(raw, "exampleCn"),
      topic: str(raw, "topic"),
      level: num(raw, "level") || 1,
      isPhrase: raw["isPhrase"] === true,
      book: str(raw, "book"),
      stage: str(raw, "stage") || "all",
      grade: num(raw, "grade"),
      term: num(raw, "term"),
      edition: str(raw, "edition"),
      unit: str(raw, "unit"),
      unitTitle: str(raw, "unitTitle"),
      source: str(raw, "source"),
      alsoIn: toStringArray(raw["alsoIn"])
    };
  }
  function normalizeTopic(raw) {
    if (!isPlainObject(raw)) return null;
    const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
    const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
    if (!id || !label) return null;
    return {
      id,
      label,
      color: str(raw, "color") || "#2E96C4",
      fullLabel: str(raw, "fullLabel") || label,
      stage: str(raw, "stage") || "all",
      kind: str(raw, "kind") || "theme",
      grade: num(raw, "grade"),
      term: num(raw, "term"),
      order: num(raw, "order"),
      wordCount: num(raw, "wordCount")
    };
  }
  function normalizeStage(raw) {
    if (!isPlainObject(raw)) return null;
    const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
    const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
    if (!id || !label) return null;
    return { id, label, color: str(raw, "color") || "#2E96C4", order: num(raw, "order") };
  }
  function normalizeBook(raw) {
    if (!isPlainObject(raw)) return null;
    const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
    if (!id) return null;
    return {
      id,
      title: str(raw, "title") || id,
      shortLabel: str(raw, "shortLabel"),
      stage: str(raw, "stage"),
      grade: num(raw, "grade"),
      term: num(raw, "term"),
      edition: str(raw, "edition")
    };
  }
  function topicsFromWords(words) {
    const ids = [];
    for (const w of words) {
      if (w.topic && !ids.includes(w.topic)) ids.push(w.topic);
    }
    return ids.map((id, i) => ({
      id,
      label: id,
      color: TOPIC_PALETTE[i % TOPIC_PALETTE.length],
      fullLabel: id,
      stage: "all",
      kind: "theme",
      grade: 0,
      term: 0,
      order: i,
      wordCount: 0
    }));
  }
  function normalizeWords(raw) {
    if (!isPlainObject(raw) || !Array.isArray(raw["words"])) {
      throw new Error("\u7F3A\u5C11 words \u6570\u7EC4");
    }
    const seen = /* @__PURE__ */ new Set();
    const words = [];
    for (const item of raw["words"]) {
      const w = normalizeWord(item);
      if (!w) continue;
      const key = dedupeKey(w);
      if (seen.has(key)) continue;
      seen.add(key);
      words.push(w);
    }
    if (words.length < MIN_WORDS) {
      throw new Error(`\u6709\u6548\u5355\u8BCD\u4E0D\u8DB3 ${MIN_WORDS} \u4E2A\uFF0C\u65E0\u6CD5\u7EC4\u6210\u56DB\u9009\u4E00`);
    }
    let topics = [];
    if (Array.isArray(raw["topics"])) {
      topics = raw["topics"].map(normalizeTopic).filter((t) => t !== null);
    }
    if (topics.length === 0) topics = topicsFromWords(words);
    let stages = [];
    if (Array.isArray(raw["stages"])) {
      stages = raw["stages"].map(normalizeStage).filter((s) => s !== null).sort((a, b) => a.order - b.order);
    }
    if (stages.length === 0) stages = [{ id: "all", label: "\u5168\u90E8", color: "#2E96C4", order: 0 }];
    const books = Array.isArray(raw["books"]) ? raw["books"].map(normalizeBook).filter((b) => b !== null) : [];
    return { topics, words, stages, books };
  }

  // src/lib/normalize-quiz.ts
  var MIN_QUESTIONS = 4;
  var OPTION_COUNT = 4;
  function normalizeCategory(raw) {
    if (!isPlainObject(raw)) return null;
    const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
    const label = typeof raw["label"] === "string" ? raw["label"].trim() : "";
    if (!id || !label) return null;
    return {
      id,
      label,
      color: str(raw, "color") || "#2E96C4",
      desc: str(raw, "desc"),
      order: num(raw, "order")
    };
  }
  function normalizeQuestion(raw) {
    if (!isPlainObject(raw)) return null;
    const q = typeof raw["q"] === "string" ? raw["q"].trim() : "";
    if (!q) return null;
    const rawOptions = raw["o"];
    if (!Array.isArray(rawOptions) || rawOptions.length !== OPTION_COUNT) return null;
    const options = [];
    for (const opt of rawOptions) {
      if (typeof opt !== "string" || !opt.trim()) return null;
      options.push(opt.trim());
    }
    const unique = new Set(options.map((o) => o.toLowerCase()));
    if (unique.size !== OPTION_COUNT) return null;
    const a = Number(raw["a"]);
    if (!Number.isInteger(a) || a < 0 || a >= OPTION_COUNT) return null;
    return {
      id: str(raw, "id"),
      category: str(raw, "category") || "poetry",
      q,
      o: options,
      a,
      tip: str(raw, "tip"),
      src: str(raw, "src"),
      kb: toStringArray(raw["kb"])
    };
  }
  function normalizeQuiz(raw) {
    if (!isPlainObject(raw) || !Array.isArray(raw["questions"])) {
      throw new Error("\u7F3A\u5C11 questions \u6570\u7EC4");
    }
    const categories = Array.isArray(raw["categories"]) ? raw["categories"].map(normalizeCategory).filter((c) => c !== null).sort((a, b) => a.order - b.order) : [];
    const seen = /* @__PURE__ */ new Set();
    const questions = [];
    for (const item of raw["questions"]) {
      const parsed = normalizeQuestion(item);
      if (!parsed) continue;
      let id = parsed.id;
      if (!id) {
        let n = seen.size;
        while (seen.has(`q${n}`)) n++;
        id = `q${n}`;
      }
      if (seen.has(id)) continue;
      seen.add(id);
      questions.push({ ...parsed, id });
    }
    if (questions.length < MIN_QUESTIONS) {
      throw new Error(`\u6709\u6548\u8BED\u6587\u9898\u4E0D\u8DB3 ${MIN_QUESTIONS} \u9053\uFF0C\u65E0\u6CD5\u7EC4\u6210\u56DB\u9009\u4E00`);
    }
    return { version: num(raw, "version") || 1, categories, questions };
  }

  // src/lib/normalize-kb.ts
  function normalizeLinkLabels(v) {
    const out = {};
    if (!isPlainObject(v)) return out;
    for (const [k, val] of Object.entries(v)) {
      if (typeof val === "string" && val.trim()) out[k] = val.trim();
    }
    return out;
  }
  function normalizeUsedBy(v) {
    if (!isPlainObject(v)) return { questions: [], words: [] };
    return {
      questions: toStringArray(v["questions"]),
      words: toStringArray(v["words"])
    };
  }
  function normalizeNode(raw) {
    if (!isPlainObject(raw)) return null;
    const id = typeof raw["id"] === "string" ? raw["id"].trim() : "";
    const title = typeof raw["title"] === "string" ? raw["title"].trim() : "";
    if (!id || !title) return null;
    return {
      id,
      title,
      subject: String(raw["subject"] ?? ""),
      type: String(raw["type"] ?? ""),
      tags: toStringArray(raw["tags"]),
      aliases: toStringArray(raw["aliases"]),
      body: String(raw["body"] ?? ""),
      outlinks: toStringArray(raw["outlinks"]),
      backlinks: toStringArray(raw["backlinks"]),
      linkLabels: normalizeLinkLabels(raw["linkLabels"]),
      usedBy: normalizeUsedBy(raw["usedBy"])
    };
  }
  function normalizeKb(raw) {
    if (!isPlainObject(raw) || !Array.isArray(raw["nodes"])) {
      throw new Error("\u7F3A\u5C11 nodes \u6570\u7EC4");
    }
    const nodes = [];
    const indexById = {};
    for (const item of raw["nodes"]) {
      const node = normalizeNode(item);
      if (!node) continue;
      if (indexById[node.id] !== void 0) {
        const prev = indexById[node.id];
        nodes[prev] = node;
        continue;
      }
      indexById[node.id] = nodes.length;
      nodes.push(node);
    }
    return { version: num(raw, "version") || 1, nodes, indexById };
  }
  function findKbNode(data, id) {
    if (!data) return void 0;
    const idx = data.indexById[id];
    if (idx === void 0) return void 0;
    return data.nodes[idx];
  }

  // src/lib/make-question.ts
  function makeQuestion(src, avoidSlot = -1, rng = Math.random) {
    const tagged = src.o.map((text, orig) => ({ text, orig }));
    const correctOrig = src.a;
    let order = [];
    let slot = -1;
    for (let tries = 0; tries < 8; tries++) {
      order = shuffle(tagged, rng);
      slot = order.findIndex((x) => x.orig === correctOrig);
      if (slot === -1) {
        throw new Error(`makeQuestion: \u6E90\u9898 a=${correctOrig} \u8D8A\u754C\uFF0C\u9898\u76EE\u300C${src.q}\u300D`);
      }
      if (slot !== avoidSlot) break;
    }
    return {
      q: src.q,
      s: src.s,
      tip: src.tip,
      key: src.key || src.q,
      type: src.type ?? "text",
      word: src.word ?? null,
      qmode: src.qmode ?? "",
      kb: Array.isArray(src.kb) ? src.kb.slice() : [],
      options: order.map((x) => x.text),
      answer: slot
    };
  }

  // src/lib/sources.ts
  var TOTAL_QUESTIONS = 10;
  var WORD_POOL_CAP = 60;
  function filterQuizPool(data, category) {
    if (category === "all") return data.questions.slice();
    const filtered = data.questions.filter((q) => q.category === category);
    return filtered.length ? filtered : data.questions.slice();
  }
  function quizSources(data, category = "all") {
    if (!data) return [];
    const labelOf = (id) => data.categories.find((c) => c.id === id)?.label ?? "\u8BED\u6587";
    return filterQuizPool(data, category).map((q) => {
      const label = labelOf(q.category);
      return {
        key: "quiz:" + q.id,
        s: "\u8BED\u6587\xB7" + label,
        q: q.q,
        o: q.o.slice(),
        a: q.a,
        kb: Array.isArray(q.kb) ? q.kb.slice() : [],
        // tip 是可信 HTML 片段：src 与 tip 文本都必须先转义
        tip: "<b>" + esc(q.src || label) + "</b><br>" + esc(q.tip)
      };
    });
  }
  function stageWords(data, stage) {
    return stage === "all" ? data.words.slice() : data.words.filter((w) => w.stage === stage);
  }
  function wordSources(data, options = {}) {
    if (!data) return [];
    const { stage = "all", topic = "all", qmode = "en2cn", total = TOTAL_QUESTIONS, rng = Math.random } = options;
    const all = data.words;
    const scoped = stageWords(data, stage);
    let pool = topic === "all" ? scoped.slice() : scoped.filter((w) => w.topic === topic);
    if (pool.length < 4) pool = scoped.slice();
    const taken = new Set(pool.map((w) => w.id));
    for (const source of [scoped, all]) {
      if (pool.length >= total) break;
      for (const w of shuffle(source, rng)) {
        if (pool.length >= total) break;
        if (taken.has(w.id)) continue;
        taken.add(w.id);
        pool.push(w);
      }
    }
    pool = shuffle(pool, rng).slice(0, WORD_POOL_CAP);
    const ids = new Set(pool.map((x) => x.id));
    const nearby = shuffle(scoped.filter((x) => !ids.has(x.id)), rng);
    nearby.forEach((x) => ids.add(x.id));
    const far = shuffle(all.filter((x) => !ids.has(x.id)), rng);
    const candidates = [...shuffle(pool, rng), ...nearby, ...far];
    const labelOf = (id) => data.topics.find((t) => t.id === id)?.label ?? "\u82F1\u8BED\u8BCD\u5361";
    const bookOf = (w) => data.books.find((b) => b.id === w.book);
    const out = [];
    for (const w of pool) {
      const mode = qmode === "mix" ? rand(2, rng) === 0 ? "en2cn" : "cn2en" : qmode;
      const field = mode === "en2cn" ? "meaning" : "word";
      const correct = w[field];
      const seen = /* @__PURE__ */ new Set([correct.toLowerCase()]);
      const wrong = [];
      const start = candidates.length ? rand(candidates.length, rng) : 0;
      for (let j = 0; j < candidates.length && wrong.length < 3; j++) {
        const cand = candidates[(start + j) % candidates.length];
        const text = cand[field];
        const k = text.toLowerCase();
        if (seen.has(k)) continue;
        seen.add(k);
        wrong.push(text);
      }
      if (wrong.length < 3) continue;
      const book = bookOf(w);
      const src = book ? book.title + (w.unitTitle ? " \xB7 " + w.unitTitle : "") : "\u8DA3\u5473\u4E3B\u9898 \xB7 " + labelOf(w.topic);
      const tip = "<b>" + esc(w.word) + "</b> " + esc(w.phonetic) + " " + esc(w.pos) + " " + esc(w.meaning) + (w.example ? "<br>\u4F8B\u53E5\uFF1A" + esc(w.example) + (w.exampleCn ? "\uFF08" + esc(w.exampleCn) + "\uFF09" : "") : "") + '<br><span class="tip-src">\u51FA\u5904\uFF1A' + esc(src) + "</span>";
      out.push({
        key: "word:" + w.id,
        q: mode === "en2cn" ? "\u8FD9\u4E2A\u5355\u8BCD\u662F\u4EC0\u4E48\u610F\u601D\uFF1F" : "\u4E0B\u9762\u54EA\u4E2A\u5355\u8BCD\u662F\u5B83\uFF1F",
        s: "\u8BCD\u5361\xB7" + labelOf(w.topic),
        o: [correct, ...wrong],
        a: 0,
        tip,
        type: "word",
        word: w,
        qmode: mode
      });
    }
    return out;
  }
  function bankSources(bank) {
    return bank.map((q) => ({
      key: q.q,
      s: q.s,
      q: q.q,
      o: q.o.slice(),
      a: q.a,
      tip: q.tip
    }));
  }
  function makeDeck(buildPool, options = {}) {
    const { total = TOTAL_QUESTIONS, rng = Math.random } = options;
    let pool = shuffle(buildPool(), rng);
    if (!pool.length) return [];
    const deck = [];
    let prevSlot = -1;
    while (deck.length < total) {
      if (!pool.length) pool = shuffle(buildPool(), rng);
      const src = pool.shift();
      const item = makeQuestion(src, prevSlot, rng);
      prevSlot = item.answer;
      deck.push(item);
    }
    return deck;
  }
  function pickReplacement(pool, usedKeys, currentKey, rng = Math.random) {
    const fresh = pool.filter((q) => !usedKeys.has(q.key || q.q));
    if (fresh.length) return pick(fresh, rng) ?? null;
    const others = pool.filter((q) => (q.key || q.q) !== currentKey);
    if (others.length) return pick(others, rng) ?? null;
    return null;
  }

  // src/lib/scoring.ts
  var BASE_SCORE = 100;
  var COMBO_BONUS_MAX = 100;
  var COMBO_BONUS_STEP = 20;
  var FAST_BONUS = 30;
  var FAST_WINDOW_SEC = 8;
  var INITIAL_LIVES = 3;
  var INITIAL_HINTS = 2;
  var INITIAL_SKIPS = 1;
  var COMBO_DISPLAY_MIN = 2;
  function isFast(seconds) {
    return seconds <= FAST_WINDOW_SEC;
  }
  function scoreForAnswer(comboAfterThis, fast) {
    const comboBonus = Math.min((Math.max(comboAfterThis, 1) - 1) * COMBO_BONUS_STEP, COMBO_BONUS_MAX);
    return BASE_SCORE + comboBonus + (fast ? FAST_BONUS : 0);
  }
  function accuracy(stats) {
    return stats.answered ? Math.round(stats.correct / stats.answered * 100) : 0;
  }
  function starsFor(stats) {
    const rate = accuracy(stats);
    let stars = rate >= 90 ? 3 : rate >= 70 ? 2 : 1;
    if (stats.lives <= 0) stars = Math.min(stars, 2);
    return stars;
  }
  function badgesFor(stats, total) {
    const out = [];
    if (stats.correct === stats.answered && stats.answered >= total) out.push({ icon: "i-trophy", label: "\u6EE1\u5206\u5B66\u9738" });
    if (stats.maxCombo >= 5) out.push({ icon: "i-bolt", label: "\u8FDE\u51FB\u8FBE\u4EBA" });
    if (stats.fastCount >= 4) out.push({ icon: "i-clock", label: "\u95EA\u7535\u5FEB\u624B" });
    if (stats.lives === INITIAL_LIVES) out.push({ icon: "i-heart", label: "\u6BEB\u53D1\u65E0\u4F24" });
    out.push({ icon: "i-flag", label: "\u52C7\u6562\u63A2\u9669\u5BB6" });
    return out;
  }

  // src/browser-entry.ts
  window.KB_LIB = lib_exports;
  document.dispatchEvent(new CustomEvent("kb-lib-ready"));
})();
