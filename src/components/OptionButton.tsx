/**
 * 选项按钮。
 *
 * 四态由父组件算好直接传入，组件本身不懂规则：
 *   idle       未作答
 *   correct    正确答案（作答后揭示）
 *   wrong      用户选错的项
 *   dim        其余未选中的项
 *   eliminated 被「提示」道具划掉的项
 */

export type OptionState = "idle" | "correct" | "wrong" | "dim" | "eliminated";

interface OptionButtonProps {
  index: number;
  text: string;
  state: OptionState;
  reveal: boolean;
  onClick: () => void;
}

const LETTERS = ["A", "B", "C", "D"];

export function OptionButton({ index, text, state, reveal, onClick }: OptionButtonProps) {
  const cls = ["opt"];
  if (reveal) cls.push("is-locked");
  if (state === "correct") cls.push("is-correct");
  if (state === "wrong") cls.push("is-wrong");
  if (state === "dim") cls.push("is-dim");
  if (state === "eliminated") cls.push("eliminated");

  // 作答后标记：正确项打 ✓、选错的打 ✗，其余留空
  let mark = "";
  let markColor: string | undefined;
  if (reveal && state === "correct") {
    mark = "✓";
    markColor = "var(--mint)";
  } else if (reveal && state === "wrong") {
    mark = "✗";
    markColor = "var(--coral)";
  } else if (state === "eliminated") {
    mark = "✕";
  }

  const disabled = reveal || state === "eliminated";

  return (
    <button
      className={cls.join(" ")}
      type="button"
      disabled={disabled}
      onClick={onClick}
    >
      <span className="opt-key">{LETTERS[index]}</span>
      <span className="opt-text">{text}</span>
      <span className="opt-mark" aria-hidden="true" style={markColor ? { color: markColor } : undefined}>
        {mark}
      </span>
    </button>
  );
}
