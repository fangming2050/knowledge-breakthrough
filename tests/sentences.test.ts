import { describe, expect, it } from "vitest";
import { SENTENCES, SENTENCE_TOPIC_LABEL } from "../src/data/sentences.js";
import { initialState } from "../src/state/game-state.js";
import { reducer } from "../src/state/reducer.js";

describe("句子跟读实验句库", () => {
  it("暂时只放 1~2 条，且每条都有英文、中文和提示", () => {
    expect(SENTENCES.length).toBeGreaterThanOrEqual(1);
    expect(SENTENCES.length).toBeLessThanOrEqual(2);
    for (const s of SENTENCES) {
      expect(s.id).toBeTruthy();
      expect(s.en.trim()).toBeTruthy();
      expect(s.cn.trim()).toBeTruthy();
      expect(s.note.trim()).toBeTruthy();
    }
  });

  it("id 不重复，英文保留句末标点供语音引擎处理语调", () => {
    expect(new Set(SENTENCES.map((s) => s.id)).size).toBe(SENTENCES.length);
    for (const s of SENTENCES) {
      expect(s.en).toMatch(/[?.!]$/);
    }
  });

  it("专题名是句子跟读", () => {
    expect(SENTENCE_TOPIC_LABEL).toBe("句子跟读");
  });
});

describe("切到句子跟读", () => {
  it("不依赖词库加载，也不误进答题页", () => {
    const s = initialState();
    expect(s.wordsReady).toBe(false);
    const next = reducer(s, { type: "SET_MODE", mode: "sentences" });
    expect(next.mode).toBe("sentences");
    expect(next.view).toBe("home");
    expect(next.deck).toHaveLength(0);
  });

  it("切回闯关时科目归位", () => {
    const s = { ...initialState(), mode: "sentences" as const, subject: "英语", category: "grammar" };
    const next = reducer(s, { type: "SET_MODE", mode: "quiz" });
    expect(next.mode).toBe("quiz");
    expect(next.subject).toBe("all");
  });
});
