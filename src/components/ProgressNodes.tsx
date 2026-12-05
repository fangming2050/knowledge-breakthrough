/**
 * 关卡进度点。
 *
 * 三种状态对应原版 .node 的 class：
 *   done → 答对（绿底打勾）
 *   wrong → 答错（红底打叉）
 *   now → 当前题（黄底放大）
 */
import { Icon } from "./Icon.js";
import type { NodeState } from "../state/game-state.js";

interface ProgressNodesProps {
  total: number;
  states: NodeState[];
  current: number;
}

export function ProgressNodes({ total, states, current }: ProgressNodesProps) {
  const nodes = [];
  for (let i = 0; i < total; i++) {
    if (i > 0) nodes.push(<span key={`line-${i}`} className="node-line" />);

    const st = states[i];
    const isNow = i === current && !st;
    const cls = ["node"];
    if (st === "ok") cls.push("done");
    if (st === "no") cls.push("wrong");
    if (isNow) cls.push("now");

    nodes.push(
      <span key={`node-${i}`} className={cls.join(" ")}>
        {st === "ok" ? (
          <Icon id="i-check" size={12} />
        ) : st === "no" ? (
          <Icon id="i-cross" size={12} />
        ) : (
          String(i + 1)
        )}
      </span>,
    );
  }
  return (
    <div className="hud-progress" id="progress" aria-label="关卡进度">
      {nodes}
    </div>
  );
}
