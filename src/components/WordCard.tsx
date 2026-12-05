/**
 * 英语词卡。
 *
 * 答题前只露单词 / 音标 / 词性（看中文选英文时连发音按钮都要藏起来，避免剧透）；
 * 答完后由父组件把 revealed 置真，释义与出处才出现。
 */
import { Icon } from "./Icon.js";
import type { Word } from "../lib/types.js";
import type { WordQMode } from "../lib/types.js";

interface WordCardProps {
  word: Word | null;
  qmode: WordQMode | "";
  revealed: boolean;
  onSpeak: () => void;
  speaking: boolean;
  /** 答题后揭示的补充信息（例句 / 完整释义 / 出处），由父组件拼好 */
  detail: string;
  en2cn: boolean;
}

export function WordCard({
  word,
  qmode,
  revealed,
  onSpeak,
  speaking,
  detail,
  en2cn,
}: WordCardProps) {
  if (!word) return null;

  const main = en2cn ? word.word : word.meaning;
  const mainCls = [
    "word-main",
    !en2cn ? "is-cn" : "",
    en2cn && (word.isPhrase || word.word.length > 12) ? "is-long" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={"word-card" + (revealed ? " revealed" : "")}
      id="wordCard"
      data-qmode={qmode}
    >
      <div className="word-top">
        <span className={mainCls} id="wordMain">
          {main}
        </span>
        {en2cn && word.phonetic ? (
          <span className="word-phonetic" id="wordPhonetic">
            {word.phonetic}
          </span>
        ) : null}
        {word.pos ? (
          <span className="word-pos" id="wordPos">
            {word.pos}
          </span>
        ) : null}
        <button
          className={"word-speak" + (speaking ? " speaking" : "")}
          id="wordSpeak"
          type="button"
          onClick={onSpeak}
          aria-label={en2cn ? `朗读单词 ${word.word}` : `听一听 ${word.word} 的发音`}
        >
          <Icon id="i-volume" size={16} />
          听发音
        </button>
      </div>
      <div className="word-reveal" id="wordReveal">
        <p className="word-meaning" id="wordMeaning">
          {[word.word, word.phonetic, word.pos, word.meaning].filter(Boolean).join("  ")}
        </p>
        <p className="word-example" id="wordExample">
          {detail}
        </p>
      </div>
    </div>
  );
}
