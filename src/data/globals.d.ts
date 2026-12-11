/**
 * 数据副本（window 上的三个 bundle）的类型声明。
 *
 * index.html 里用普通 <script> 加载，是为了让 file:// 双击也能拿到数据
 * （fetch 在 file:// 下会被 CORS 拦）。这里只声明形状，不改变运行时行为。
 */
import type { KbData, QuizData, WordData } from "../lib/types.js";

declare global {
  interface Window {
    WORD_BUNDLE?: unknown;
    QUIZ_BUNDLE?: unknown;
    KB_BUNDLE?: unknown;
    /** K12 教材知识点副本，卡册打开时才按需注入（file:// 下没有 fetch） */
    K12_BUNDLE?: unknown;
  }
}

export type AnyData = WordData | QuizData | KbData;
