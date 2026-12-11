/**
 * 知识卡册 —— 按「学科 + 专题」两级分类浏览 228 个知识点。
 *
 * 设计来源：design/knowledge-atlas.html（已通过交互验证）。
 * 接入方式：作为独立 View（body[data-view="atlas"]），不改答题 Mode，
 *           所以闯关、词卡、句子跟读的状态机完全不受影响。
 *
 * 组件复用：
 *   - 顶栏用 <TopBar>（App 层统一渲染）
 *   - 详情用 <KbModal>，继续支持 [[双链]] 漫游
 *   - 全部颜色/圆角/阴影走 tokens.css
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { KbData, KbNode } from "../lib/types.js";
import { KbModal } from "./KbModal.js";
import { Icon } from "./Icon.js";
import {
  ATLAS_SUBJECTS,
  ATLAS_TOPICS,
  KB_TYPE_LABEL,
  KB_TYPE_STYLE,
  buildAtlasCards,
  cardNo,
  mergeKbData,
} from "../lib/kb-taxonomy.js";
import type { AtlasCard } from "../lib/kb-taxonomy.js";
import { findKbNode } from "../lib/index.js";

const STORE_KEY = "kb-collected";
const PAGE = 12;

type FilterMode = "all" | "got" | "new";
type SortMode = "default" | "name" | "link" | "used";
type ViewMode = "grid" | "list";

/** file:// 下 localStorage 可能抛错，读写都兜底。 */
function readCollected(): Set<string> {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const arr: unknown = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}
function writeCollected(ids: Set<string>): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify([...ids]));
  } catch {
    /* noop */
  }
}

interface AtlasViewProps {
  /** 人工精写的知识库（228 张），首屏已加载 */
  data: KbData;
  /** 按需加载的 K12 教材知识点（18,123 条） */
  k12Data?: KbData | null;
  k12Status?: "idle" | "loading" | "ready" | "error";
  onBack: () => void;
  onNavigate?: (view: string) => void;
}

export function AtlasView({ data, k12Data, k12Status = "idle", onBack, onNavigate }: AtlasViewProps) {
  const allData = useMemo(() => mergeKbData(data, k12Data), [data, k12Data]);
  const cards = useMemo(() => buildAtlasCards(allData), [allData]);
  const [subject, setSubject] = useState("chinese");
  const [topic, setTopic] = useState("all");
  const [filter, setFilter] = useState<FilterMode>("all");
  const [sort, setSort] = useState<SortMode>("default");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [limit, setLimit] = useState(PAGE);
  const [collected, setCollected] = useState<Set<string>>(readCollected);
  const [selected, setSelected] = useState<KbNode | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  /* 收藏变更即时落盘 */
  useEffect(() => {
    writeCollected(collected);
  }, [collected]);

  /* 弹窗打开时焦点移到关闭按钮，关闭后还回去（与 KbModal 内部行为呼应） */
  const openerRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (selected) openerRef.current = document.activeElement as HTMLElement;
  }, [selected]);

  const subjectMeta = ATLAS_SUBJECTS.find((s) => s.id === subject) ?? ATLAS_SUBJECTS[0]!;
  const subjectCards = useMemo(() => cards.filter((c) => c.subject === subject), [cards, subject]);

  const topicTabs = useMemo(() => {
    const topics = ATLAS_TOPICS[subject] ?? [];
    return [
      { id: "all", label: "全部专题", count: subjectCards.length },
      ...topics.map((t) => ({
        id: t,
        label: t,
        count: subjectCards.filter((c) => c.topic === t).length,
      })),
    ];
  }, [subject, subjectCards]);

  /** 搜索匹配标题 / 标签 / 摘要，全部小写化，中英文都吃。 */
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = subjectCards.filter((c) => {
      if (topic !== "all" && c.topic !== topic) return false;
      if (filter === "got" && !collected.has(c.id)) return false;
      if (filter === "new" && collected.has(c.id)) return false;
      if (q) {
        const hay = (c.title + " " + (c.grade ?? "") + " " + c.tags.join(" ") + " " + c.brief).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sort === "name") list = [...list].sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
    else if (sort === "link") list = [...list].sort((a, b) => b.links - a.links);
    else if (sort === "used") list = [...list].sort((a, b) => b.used - a.used);
    return list;
  }, [subjectCards, topic, filter, query, sort, collected]);

  const shown = visible.slice(0, limit);

  const gotoSubject = (id: string) => {
    setSubject(id);
    setTopic("all");
    setLimit(PAGE);
  };
  const gotoTopic = (id: string) => {
    setTopic(id);
    setLimit(PAGE);
  };
  const toggleCollect = (id: string) => {
    setCollected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const open = (card: AtlasCard, trigger: HTMLElement | null) => {
    openerRef.current = trigger;
    setSelected(card.node);
  };
  const close = () => {
    setSelected(null);
    openerRef.current?.focus();
  };

  /* Esc 关闭详情（KbModal 自己也会监听，这里兜一层保证焦点归还） */
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const onPickFilter = (m: FilterMode) => {
    setFilter(m);
    setLimit(PAGE);
  };

  return (
    <section className="view view-atlas" aria-labelledby="atlasTitle">
      <div className="atlas-wrap" style={{ "--atlas-color": subjectMeta.color, "--atlas-soft": subjectMeta.soft } as React.CSSProperties}>
        {/* ---------- 抬头 ---------- */}
        <div className="atlas-head">
          <div className="atlas-head-art" aria-hidden="true">
            <div className="atlas-craft">
              <svg viewBox="0 0 100 100" role="img" aria-hidden="true">
                <path d="M16 30L8 10l22 12a42 42 0 0 1 40 0L92 10l-8 20a40 40 0 0 1 6 22c0 22-18 34-44 34S2 74 2 52a40 40 0 0 1 14-22z" fill="#f05436" stroke="#3a2a22" strokeWidth="4" />
                <path d="M22 34l-6-14 16 9zM78 34l6-14-16 9z" fill="#ffc53d" stroke="#3a2a22" strokeWidth="3" />
                <path d="M50 88c14 0 24-8 28-18-8 6-18 9-28 9s-20-3-28-9c4 10 14 18 28 18z" fill="#fffcf5" stroke="#3a2a22" strokeWidth="3.5" />
                <circle cx="35" cy="54" r="5" fill="#3a2a22" />
                <circle cx="65" cy="54" r="5" fill="#3a2a22" />
                <path d="M43 66q7 7 14 0" fill="none" stroke="#3a2a22" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="50" cy="64" r="3.5" fill="#3a2a22" />
              </svg>
            </div>
          </div>
          <div className="atlas-head-copy">
            <div className="atlas-eyebrow">
              <Icon id="i-cards" size={13} /> 我的收藏册
            </div>
            <h1 className="atlas-title" id="atlasTitle">
              知识<em>卡册</em>
            </h1>
            <p className="atlas-desc">
              见过的知识，一张张收进自己的册子。挑一本科目，翻开属于它的专题。
            </p>
            <div
              className="atlas-progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={cards.length}
              aria-valuenow={collected.size}
              aria-label="知识收集进度"
            >
              <div className="atlas-bar">
                <span style={{ width: `${cards.length ? (collected.size / cards.length) * 100 : 0}%` }} />
              </div>
              <span className="atlas-pnum">
                <b>{collected.size}</b><i> / {cards.length} 已收</i>
              </span>
            </div>
          </div>
          <button className="atlas-back btn btn--sm" type="button" onClick={onBack}>
            ← 回工作台
          </button>
        </div>

        {k12Status === "loading" ? (
          <p className="atlas-notice" role="status">正在翻开 K12 教材知识点册子，稍等一下…</p>
        ) : k12Status === "error" ? (
          <p className="atlas-notice is-error" role="alert">K12 教材知识点没能加载，现在只显示精写卡；刷新页面可以再试一次。</p>
        ) : null}

        {/* ---------- 学科书架 ---------- */}
        <div className="atlas-label">
          <b>选一本册子</b>
          <span>点书脊切换学科</span>
        </div>
        <div className="atlas-shelf" role="group" aria-label="选择学科">
          {ATLAS_SUBJECTS.map((s) => {
            const all = cards.filter((c) => c.subject === s.id);
            const got = all.filter((c) => collected.has(c.id)).length;
            const on = subject === s.id;
            const colorVar = s.color.startsWith("var(") ? s.color : s.color;
            return (
              <button
                key={s.id}
                type="button"
                className="binder"
                style={{ "--spine": colorVar, "--spine-soft": s.soft } as React.CSSProperties}
                aria-pressed={on}
                onClick={() => gotoSubject(s.id)}
              >
                {on ? <span className="b-tick" aria-hidden="true">✓</span> : null}
                <span className="b-ico" aria-hidden="true">{s.glyph}</span>
                <span className="b-txt">
                  <span className="b-name">{s.label}</span>
                  <span className="b-meta">已收 {got} / {all.length}</span>
                </span>
                <span className="b-count">{all.length}</span>
              </button>
            );
          })}
        </div>

        {/* ---------- 专题页签 ---------- */}
        <div className="atlas-topic-row">
          <span className="atlas-lbl">专题</span>
          <div className="atlas-pills" role="group" aria-label={`选择${subjectMeta.label}专题`}>
            {topicTabs.map((t) => {
              const empty = t.count === 0 && t.id !== "all";
              return (
                <button
                  key={t.id}
                  type="button"
                  className="atlas-pill"
                  aria-pressed={topic === t.id}
                  disabled={empty}
                  title={empty ? "这个专题还没有卡片" : undefined}
                  onClick={() => gotoTopic(t.id)}
                >
                  {t.label}<i>{t.count}</i>
                </button>
              );
            })}
          </div>
        </div>

        {/* ---------- 工具条 ---------- */}
        <div className="atlas-tools">
          <label className="atlas-search">
            <Icon id="i-search" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE);
              }}
              placeholder="搜卡片标题、标签…"
              aria-label="搜索知识卡"
            />
          </label>
          <div className="atlas-seg" role="group" aria-label="按收集状态筛选">
            {([["all", "全部"], ["got", "已收集"], ["new", "未收集"]] as const).map(([m, label]) => (
              <button key={m} type="button" aria-pressed={filter === m} onClick={() => onPickFilter(m)}>
                {label}
              </button>
            ))}
          </div>
          <select
            className="atlas-sel"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortMode)}
            aria-label="排序方式"
          >
            <option value="default">默认顺序</option>
            <option value="name">按名称</option>
            <option value="link">关联最多</option>
            <option value="used">练习最多</option>
          </select>
          <div className="atlas-view-switch" role="group" aria-label="切换视图">
            <button type="button" aria-pressed={viewMode === "grid"} aria-label="网格视图" onClick={() => setViewMode("grid")}>
              <Icon id="i-grid" size={16} />
            </button>
            <button type="button" aria-pressed={viewMode === "list"} aria-label="列表视图" onClick={() => setViewMode("list")}>
              <Icon id="i-list" size={16} />
            </button>
          </div>
        </div>

        <div className="atlas-result-line">
          <span className="atlas-crumb">
            现在翻到 <em>{subjectMeta.label}</em> <em>{topic === "all" ? "全部专题" : topic}</em>
          </span>
          <span>共 <b>{visible.length}</b> 张卡</span>
        </div>

        {/* ---------- 卡片墙 ---------- */}
        <div className={`atlas-wall${viewMode === "list" ? " is-list" : ""}`}>
          {shown.length ? (
            shown.map((c) => {
              const st = KB_TYPE_STYLE[c.type] ?? KB_TYPE_STYLE.concept!;
              const isGot = collected.has(c.id);
              const idx = cards.indexOf(c);
              return (
                <article className="kcard" key={c.id}>
                  {isGot ? <span className="kc-stamp" aria-hidden="true">已收</span> : null}
                  <button
                    type="button"
                    className="kc-main"
                    onClick={(e) => open(c, e.currentTarget)}
                    aria-label={`查看 ${c.title} 的详情`}
                  >
                    <span className="kc-top">
                      <span className="kbadge" style={{ "--bg": st.bg, "--fg": st.fg } as React.CSSProperties}>
                        <i aria-hidden="true" />{KB_TYPE_LABEL[c.type] ?? c.type}
                      </span>
                      {c.source === "k12" && c.grade ? <span className="kc-grade">{c.grade}</span> : null}
                      <span className="kc-no">{cardNo(idx)}</span>
                    </span>
                    <span className="kc-title">{c.title}</span>
                    <span className="kc-brief">{c.brief}</span>
                    <span className="kc-tags">
                      {c.tags.slice(0, 3).map((t) => <em key={t}>{t}</em>)}
                    </span>
                  </button>
                  <span className="kc-foot">
                    <span className="kc-links">
                      <Icon id="i-link" size={13} /> {c.links} 关联 · {c.used} 题
                    </span>
                    <button
                      type="button"
                      className={`kc-star${isGot ? " is-on" : ""}`}
                      aria-pressed={isGot}
                      aria-label={`${isGot ? "取消收藏" : "收藏"} ${c.title}`}
                      onClick={() => toggleCollect(c.id)}
                    >
                      ★
                    </button>
                  </span>
                </article>
              );
            })
          ) : (
            <div className="atlas-empty">
              <b>这个角落还没有卡片</b>
              <span>换个专题，或把筛选切回「全部」试试</span>
            </div>
          )}
        </div>

        <div className="atlas-more-wrap">
          {visible.length > shown.length ? (
            <button className="btn btn--sun" type="button" onClick={() => setLimit((n) => n + PAGE)}>
              再看几张 · 还剩 {visible.length - shown.length} ↓
            </button>
          ) : null}
        </div>

        {onNavigate ? (
          <p className="atlas-foot-hint">
            想换点别的？<button type="button" onClick={() => onNavigate("home")}>回工作台</button> 挑个玩法继续。
          </p>
        ) : null}
      </div>

      {/* 详情弹窗：复用 KbModal，双链继续可点 */}
      {selected ? (
        <KbModal
          node={selected}
          data={allData}
          onClose={close}
          onNavigate={(id) => {
            const n = findKbNode(allData, id);
            if (n) setSelected(n);
          }}
        />
      ) : null}
    </section>
  );
}
