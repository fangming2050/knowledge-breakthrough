/**
 * 知识点卡片（Obsidian 式双向链接漫游）。
 *
 * 行为与原版一致：
 *   - Esc 或点遮罩 / 关闭按钮 关闭
 *   - 打开时焦点移到关闭按钮，关闭后焦点还给触发它的标签（原版 kbLastFocus 的作用）
 *   - 卡片正文里的 [[id|文字]] 变成可继续点击的按钮
 */
import { useEffect, useRef } from "react";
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
  /** 分类 id → 中文名（用于「出现在这些题库」） */
  categoryLabel: (id: string) => string;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function KbModal({ node, data, categoryLabel, onClose, onNavigate }: KbModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // 打开时把焦点移到关闭按钮
  useEffect(() => {
    closeRef.current?.focus();
  }, [node.id]);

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
  const usedQuestions = node.usedBy.questions.map((f) => categoryLabel(f.replace(/\.json$/i, "")));
  const links = node.links ?? [];
  const usedWords = node.usedBy.words;
  const meta = [...node.tags];
  for (const a of node.aliases) if (!meta.includes(a)) meta.push(a);

  return (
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
              <span key={t} className="kb-tag">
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
    </div>
  );
}
