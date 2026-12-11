/**
 * 知识点卡片（Obsidian 式双向链接漫游）。
 *
 * 行为与原版一致：
 *   - Esc 或点遮罩 / 关闭按钮 关闭
 *   - 打开时焦点移到关闭按钮，关闭后焦点还给触发它的标签（原版 kbLastFocus 的作用）
 *   - 卡片正文里的 [[id|文字]] 变成可继续点击的按钮
 */
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { KbNode } from "../lib/types.js";
import type { KbData } from "../lib/types.js";
import { renderKbBody } from "../lib/render-kb.js";

export const KB_TYPE_LABEL: Record<string, string> = {
  person: "人物",
  work: "作品",
  book: "典籍",
  idiom: "成语",
  concept: "概念",
  event: "事件",
  place: "地点",
  word: "词语",
};

interface KbModalProps {
  node: KbNode;
  data: KbData;
  /** 分类 id → 中文名（保留给调用方使用；「出现在这些题库」现在由构建期直接写入可读名） */
  categoryLabel?: (id: string) => string;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function KbModal({ node, data, onClose, onNavigate }: KbModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // 打开时把焦点移到关闭按钮
  useEffect(() => {
    closeRef.current?.focus();
  }, [node.id]);

  // 打开期间锁住背景（含 html/body）的滚动，关闭后恢复原样；
  // 用 Portal 挂到 body，保证弹窗始终相对视口居中，不受卡册页面滚动影响。
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;
    const prev = {
      bodyOverflow: body.style.overflow,
      htmlOverflow: html.style.overflow,
      bodyPaddingRight: body.style.paddingRight,
    };
    const scrollbarGap = window.innerWidth - html.clientWidth;
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";
    if (scrollbarGap > 0) {
      body.style.paddingRight = `${(parseFloat(prev.bodyPaddingRight) || 0) + scrollbarGap}px`;
    }
    return () => {
      body.style.overflow = prev.bodyOverflow;
      html.style.overflow = prev.htmlOverflow;
      body.style.paddingRight = prev.bodyPaddingRight;
    };
  }, []);

  // Esc 关闭 + 正文里的 kb-link 委托
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    const el = bodyRef.current;
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(".kb-link") as HTMLElement | null;
      if (target?.dataset.kb) {
        e.preventDefault();
        onNavigate(target.dataset.kb);
      }
    };
    document.addEventListener("keydown", onKey);
    el?.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      el?.removeEventListener("click", onClick);
    };
  }, [onClose, onNavigate]);

  const find = (id: string): KbNode | null => {
    const i = data.indexById[id];
    return typeof i === "number" ? data.nodes[i] ?? null : null;
  };

  const chips = (ids: string[] | undefined) =>
    (ids ?? []).map((id) => {
      const n = find(id);
      if (!n) return null;
      return (
        <button key={n.id} className="kb-chip" onClick={() => onNavigate(n.id)}>
          {n.title}
        </button>
      );
    });

  const outChips = chips(node.outlinks);
  const backChips = chips(node.backlinks);
  // usedBy 里每道题一条、来源已是可读名（如「地理常识」），这里按来源聚合出题数：
  // 显示「地理常识 7 题」比只列一个名字更能说明这个知识点练得够不够。
  const countBy = (sources: string[]) => {
    const tally = new Map<string, number>();
    for (const s of sources) tally.set(s, (tally.get(s) ?? 0) + 1);
    return [...tally].map(([label, n]) => (n > 1 ? `${label} ${n} 题` : label));
  };
  const usedQuestions = countBy(node.usedBy.questions);
  const links = node.links ?? [];
  const usedWords = countBy(node.usedBy.words);
  const meta = [...node.tags].filter(
    (t) => node.source !== "k12" || (t !== "教材" && t !== node.gradeBand),
  );
  for (const a of node.aliases) if (!meta.includes(a)) meta.push(a);
  if (node.source === "k12") meta.unshift("K12 教材");
  if (node.source === "k12" && typeof node.confidence === "number" && node.confidence < 0.7)
    meta.unshift("低置信度 · 请对照课本");

  return createPortal(
    <div
      className="kb-modal"
      id="kbModal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="kb-panel" role="dialog" aria-modal="true" aria-labelledby="kbTitle">
        <button ref={closeRef} className="kb-close" id="kbClose" aria-label="关闭知识点卡片" onClick={onClose}>
          ×
        </button>
        <div className="kb-head">
          <span className="kb-kind" id="kbKind">
            {KB_TYPE_LABEL[node.type] ?? node.type}
          </span>
          <h3 className="kb-title" id="kbTitle">
            {node.title}
          </h3>
          <div className="kb-meta" id="kbMeta">
            {meta.map((t) => (
              <span key={t} className={`kb-tag${t.startsWith("低置信度") ? " is-warn" : ""}`}>
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="kb-scroll">
          <div
            className="kb-body"
            id="kbBody"
            ref={bodyRef}
            dangerouslySetInnerHTML={{ __html: renderKbBody(node.body) }}
          />
          <div id="kbLinks">
            {outChips.some(Boolean) ? (
              <div className="kb-rel">
                <span className="kb-rel-label">相关知识点：</span>
                <div className="kb-rel-row">{outChips}</div>
              </div>
            ) : null}
            {backChips.some(Boolean) ? (
              <div className="kb-rel">
                <span className="kb-rel-label">反过来指向它的：</span>
                <div className="kb-rel-row">{backChips}</div>
              </div>
            ) : null}
            {usedQuestions.length || usedWords.length ? (
              <div className="kb-rel">
                <span className="kb-rel-label">出现在这些题库：</span>
                <div className="kb-rel-row">
                  {[...usedQuestions, ...usedWords].map((u, i) => (
                    <span key={`${u}-${i}`} className="kb-tag">
                      {u}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {/* 知识链接：卡片最后一块。没有链接时也占位，避免家长/老师以为功能坏了 */}
            <div className="kb-rel kb-links">
              <span className="kb-rel-label">知识链接：</span>
              {links.length ? (
                <ul className="kb-link-list">
                  {links.map((l) => (
                    <li key={l.url}>
                      <a
                        className="kb-ext"
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={l.url}
                      >
                        {l.label}
                        <span className="kb-ext-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="kb-none">暂无知识链接</p>
              )}
            </div>
          </div>
          <div className="kb-foot" id="kbFoot">
            知识点 ID：{node.id}　·　点蓝色文字或标签，可以继续逛下去
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
