"use client";

import * as React from "react";
import { Plus, X, Check, AlertTriangle, CircleX, RotateCcw, ImageUp } from "lucide-react";
import { Avatar, Button, Field, Input, Segmented, Tag, Textarea, cx, inputClass } from "@/components/ui";
import { PROGRAMME_OPTIONS, SCHOOL_OPTIONS, type Post, type Thread, type Version, VERSIONS } from "@/lib/blog";

export type PanelTab = "fields" | "comments" | "history" | "seo";

export type Check = { id: string; level: "ok" | "warn" | "error"; title: string; detail: string; fix?: string };

export function seoChecks(post: Post, html: string): Check[] {
  const t = post.title.length;
  const d = post.excerpt.length;
  const broken = html.includes("culko.in/admisions");
  return [
    {
      id: "title",
      level: t > 65 ? "warn" : t < 20 ? "error" : "ok",
      title: "Title length",
      detail: t > 65 ? `${t} characters. Google cuts titles after about 60.` : `${t} characters. Fits in search results.`,
      fix: t > 65 ? "Shorten to: Why choose CU UP for B.Tech CSE (IoT & AI)" : undefined,
    },
    {
      id: "desc",
      level: d > 160 ? "warn" : d < 50 ? "error" : "ok",
      title: "Description",
      detail: d > 160 ? `${d} characters. Google shows about 155.` : `${d} characters.`,
    },
    {
      id: "alt",
      level: post.coverAlt.trim() ? "ok" : "error",
      title: "Cover image alt text",
      detail: post.coverAlt.trim() ? "Described for screen readers and image search." : "Missing. Blocks publishing.",
    },
    { id: "h", level: "ok", title: "Headings in order", detail: "One title, then H2s. No skipped levels." },
    {
      id: "links",
      level: broken ? "error" : "ok",
      title: "Links",
      detail: broken ? "1 link goes to a page that does not exist: /admisions" : "4 links checked. All reach a live page.",
      fix: broken ? "Change to /admissions" : undefined,
    },
    { id: "canon", level: "ok", title: "Canonical address", detail: `culko.in/blog/${post.slug}` },
    { id: "schema", level: "ok", title: "Structured data", detail: "Article schema with author and date." },
  ];
}

export function BlogPanel({
  tab,
  setTab,
  post,
  setPost,
  html,
  threads,
  setThreads,
  onLocate,
  onCompare,
  onFix,
  onCommentSelection,
}: {
  tab: PanelTab;
  setTab: (t: PanelTab) => void;
  post: Post;
  setPost: (p: Partial<Post>) => void;
  html: string;
  threads: Thread[];
  setThreads: React.Dispatch<React.SetStateAction<Thread[]>>;
  onLocate: (id: string) => void;
  onCompare: (v: Version) => void;
  onFix: (id: string) => void;
  onCommentSelection: () => void;
}) {
  const checks = seoChecks(post, html);
  const issues = checks.filter((c) => c.level !== "ok").length;
  const open = threads.filter((t) => !t.resolved).length;

  return (
    <div className="flex h-full w-[340px] flex-col border-l border-hair bg-panel">
      <div className="flex h-11 shrink-0 items-center gap-1 border-b border-hair px-2">
        {(
          [
            ["fields", "Fields", 0],
            ["comments", "Comments", open],
            ["history", "History", 0],
            ["seo", "SEO", issues],
          ] as [PanelTab, string, number][]
        ).map(([id, label, n]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cx(
              "relative flex h-11 items-center gap-1.5 px-2.5 text-[12.5px] transition-colors",
              tab === id ? "text-ink" : "text-ink-3 hover:text-ink-2",
            )}
          >
            {label}
            {n > 0 && (
              <span className={cx("grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-semibold", id === "seo" ? "bg-brand text-white" : "bg-white/10 text-ink-2")}>
                {n}
              </span>
            )}
            {tab === id && <span className="absolute inset-x-2 -bottom-px h-px bg-ink" />}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        {tab === "fields" && <Fields post={post} setPost={setPost} onLocate={onLocate} />}
        {tab === "comments" && <Comments threads={threads} setThreads={setThreads} onCommentSelection={onCommentSelection} />}
        {tab === "history" && <HistoryList onCompare={onCompare} />}
        {tab === "seo" && <Seo post={post} checks={checks} onFix={onFix} />}
      </div>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-hair px-4 py-5">
      <div className="label mb-4">{title}</div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Fields({ post, setPost, onLocate }: { post: Post; setPost: (p: Partial<Post>) => void; onLocate: (id: string) => void }) {
  return (
    <>
      <Group title="Post">
        <Field label="Title" count={post.title.length} max={65} hint={post.title.length > 65 ? "Longer than search results show." : undefined} locate={() => onLocate("title")}>
          <Textarea rows={2} value={post.title} onChange={(e) => setPost({ title: e.target.value })} />
        </Field>
        <Field label="Address" locate={() => onLocate("title")}>
          <div className={cx(inputClass, "flex h-9 items-center gap-0 font-mono text-[11.5px]")}>
            <span className="text-ink-4">culko.in/blog/</span>
            <input
              value={post.slug}
              onChange={(e) => setPost({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })}
              className="min-w-0 flex-1 bg-transparent text-ink outline-none"
            />
          </div>
        </Field>
        <Field label="Excerpt" count={post.excerpt.length} max={160} hint="Under the title, on cards, and in Google." locate={() => onLocate("excerpt")}>
          <Textarea rows={4} value={post.excerpt} onChange={(e) => setPost({ excerpt: e.target.value })} />
        </Field>
        <Field label="Category">
          <select value={post.category} onChange={(e) => setPost({ category: e.target.value })} className={cx(inputClass, "h-9 appearance-none")}>
            {["Engineering", "Admissions", "Campus life", "Placements", "Research"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
      </Group>

      <Group title="Cover">
        <div className="group relative overflow-hidden rounded-[12px] border border-hair" onClick={() => onLocate("cover")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.cover} alt="" className="aspect-[21/9] w-full object-cover" />
          <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/80 to-transparent p-2.5 opacity-0 transition-opacity group-hover:opacity-100">
            <span className="text-[11px] text-ink-2">btech-iot.webp · 1920 × 820</span>
            <Button variant="quiet" size="sm" icon={<ImageUp size={13} />}>
              Replace
            </Button>
          </div>
        </div>
        <div className="-mt-2 text-[11.5px] text-ink-4">2400 × 1030 px, 21:9, WebP, under 400 KB.</div>
        <Field label="Alt text" hint={!post.coverAlt.trim() ? "Needed before publishing." : undefined}>
          <Input value={post.coverAlt} onChange={(e) => setPost({ coverAlt: e.target.value })} placeholder="Describe the picture" />
        </Field>
      </Group>

      <Group title="Where it shows">
        <Field label="Programmes" hint="Shows in their Latest Articles." locate={() => onLocate("programmes")}>
          <Chips value={post.programmes} options={PROGRAMME_OPTIONS} onChange={(programmes) => setPost({ programmes })} />
        </Field>
        <Field label="Schools">
          <Chips value={post.schools} options={SCHOOL_OPTIONS} onChange={(schools) => setPost({ schools })} />
        </Field>
        <Field label="Form beside the post" locate={() => onLocate("form")}>
          <Segmented
            size="sm"
            value={post.form}
            onChange={(form) => {
              setPost({ form });
              if (form !== "none") onLocate("form");
            }}
            options={[
              { value: "default", label: "Admissions" },
              { value: "phd", label: "Ph.D." },
              { value: "none", label: "None" },
            ]}
          />
        </Field>
      </Group>

      <Group title="Byline">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Author" locate={() => onLocate("author")}>
            <Input value={post.author} onChange={(e) => setPost({ author: e.target.value })} />
          </Field>
          <Field label="Date">
            <Input type="date" value={post.date} onChange={(e) => setPost({ date: e.target.value })} className="[color-scheme:dark]" />
          </Field>
        </div>
      </Group>
    </>
  );
}

function Chips({ value, options, onChange }: { value: string[]; options: string[]; onChange: (v: string[]) => void }) {
  const [open, setOpen] = React.useState(false);
  const rest = options.filter((o) => !value.includes(o));
  return (
    <div className="relative">
      <div className={cx(inputClass, "flex min-h-9 flex-wrap items-center gap-1.5 py-1.5")}>
        {value.map((v) => (
          <span key={v} className="inline-flex h-6 items-center gap-1 rounded-full bg-white/[0.07] pr-1 pl-2.5 text-[11.5px] text-ink">
            {v}
            <button
              onClick={(e) => {
                e.preventDefault();
                onChange(value.filter((x) => x !== v));
              }}
              className="grid h-4 w-4 place-items-center rounded-full text-ink-3 hover:bg-white/10 hover:text-ink"
            >
              <X size={10} />
            </button>
          </span>
        ))}
        {rest.length > 0 && (
          <button
            onClick={(e) => {
              e.preventDefault();
              setOpen((o) => !o);
            }}
            className="inline-flex h-6 items-center gap-1 rounded-full px-1.5 text-[11.5px] text-ink-3 hover:text-ink"
          >
            <Plus size={12} /> Add
          </button>
        )}
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-[12px] border border-edge bg-raised py-1 shadow-[0_20px_50px_rgba(0,0,0,.6)]">
          {rest.map((o) => (
            <button
              key={o}
              onClick={(e) => {
                e.preventDefault();
                onChange([...value, o]);
                setOpen(false);
              }}
              className="block w-full px-3 py-2 text-left text-[12.5px] text-ink-2 hover:bg-white/5 hover:text-ink"
            >
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Comments({
  threads,
  setThreads,
  onCommentSelection,
}: {
  threads: Thread[];
  setThreads: React.Dispatch<React.SetStateAction<Thread[]>>;
  onCommentSelection: () => void;
}) {
  const [draft, setDraft] = React.useState<Record<string, string>>({});
  const open = threads.filter((t) => !t.resolved);
  const done = threads.filter((t) => t.resolved);
  return (
    <div className="p-3">
      <button
        onClick={onCommentSelection}
        className="mb-3 flex w-full items-center justify-center gap-1.5 rounded-[12px] border border-dashed border-edge py-2.5 text-[12px] text-ink-3 hover:border-ink-4 hover:text-ink"
      >
        <Plus size={13} /> Comment on selected text
      </button>
      <div className="space-y-2">
        {open.map((t) => (
          <div key={t.id} className="rounded-[14px] border border-hair bg-raised p-3">
            <div className="mb-2.5 border-l-2 border-amber pl-2 text-[12px] leading-snug text-ink-3 italic">{t.quote}</div>
            <Note who={t.who} when={t.when} text={t.text} />
            {t.replies?.map((r, i) => (
              <div key={i} className="mt-3">
                <Note who={r.who} when={r.when} text={r.text} />
              </div>
            ))}
            <div className="mt-3 flex items-center gap-2">
              <input
                value={draft[t.id] ?? ""}
                onChange={(e) => setDraft((d) => ({ ...d, [t.id]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && draft[t.id]?.trim()) {
                    setThreads((all) =>
                      all.map((x) => (x.id === t.id ? { ...x, replies: [...(x.replies ?? []), { who: "varun", text: draft[t.id], when: "now" }] } : x)),
                    );
                    setDraft((d) => ({ ...d, [t.id]: "" }));
                  }
                }}
                placeholder="Reply"
                className="h-8 min-w-0 flex-1 rounded-full border border-hair bg-panel px-3 text-[12px] text-ink outline-none placeholder:text-ink-4 focus:border-edge"
              />
              <Button size="sm" variant="ghost" onClick={() => setThreads((all) => all.map((x) => (x.id === t.id ? { ...x, resolved: true } : x)))}>
                <Check size={13} /> Resolve
              </Button>
            </div>
          </div>
        ))}
        {!open.length && <div className="px-2 py-10 text-center text-[12.5px] text-ink-4">No open comments.</div>}
      </div>
      {done.length > 0 && <div className="mt-4 px-1 text-[11.5px] text-ink-4">{done.length} resolved</div>}
    </div>
  );
}

function Note({ who, when, text }: { who: Thread["who"]; when: string; text: string }) {
  const names = { neha: "Neha", rohit: "Rohit", varun: "Varun" };
  return (
    <div className="flex gap-2">
      <Avatar who={who} size={20} />
      <div className="min-w-0 flex-1">
        <div className="text-[11.5px]">
          <span className="font-medium text-ink">{names[who]}</span> <span className="text-ink-4">{when}</span>
        </div>
        <div className="mt-0.5 text-[12.5px] leading-snug text-ink-2">{text}</div>
      </div>
    </div>
  );
}

function HistoryList({ onCompare }: { onCompare: (v: Version) => void }) {
  const days = Array.from(new Set(VERSIONS.map((v) => v.day)));
  const names = { neha: "Neha Verma", rohit: "Rohit Singh", varun: "Varun Bhardwaj", agent: "Content agent" };
  return (
    <div className="px-4 py-4">
      {days.map((d) => (
        <div key={d} className="mb-4">
          <div className="label mb-2">{d}</div>
          <div className="relative">
            <span className="absolute top-2 bottom-2 left-[9px] w-px bg-hair" />
            {VERSIONS.filter((v) => v.day === d).map((v) => (
              <button
                key={v.id}
                onClick={() => !v.current && onCompare(v)}
                className={cx("relative flex w-full gap-3 rounded-[12px] py-2 pr-2 text-left", !v.current && "hover:bg-white/[0.03]")}
              >
                <span
                  className={cx(
                    "relative z-10 mt-1 grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full border",
                    v.published ? "border-ok bg-ok/20" : v.current ? "border-amber bg-amber/20" : "border-edge bg-panel",
                  )}
                >
                  <span className={cx("h-1.5 w-1.5 rounded-full", v.published ? "bg-ok" : v.current ? "bg-amber" : "bg-ink-4")} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[12.5px] text-ink">{names[v.who]}</span>
                    <span className="font-mono text-[10.5px] text-ink-4">{v.when}</span>
                  </span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11.5px] text-ink-3">
                    {v.published ? <Tag tone="green">Published</Tag> : v.current ? <Tag tone="amber">Current draft</Tag> : <span>{v.what}</span>}
                    {v.fields.map((f) => (
                      <span key={f} className="text-ink-4">
                        · {f}
                      </span>
                    ))}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Seo({ post, checks, onFix }: { post: Post; checks: Check[]; onFix: (id: string) => void }) {
  const errors = checks.filter((c) => c.level === "error").length;
  return (
    <div className="p-4">
      <div className="label mb-2.5">In Google</div>
      <div className="rounded-[14px] bg-white p-4 text-left">
        <div className="text-[11.5px] text-[#4d5156]">www.culko.in › blog › {post.slug.slice(0, 26)}…</div>
        <div className="mt-1 line-clamp-1 text-[16px] leading-snug text-[#1a0dab]">{post.title} | CU Uttar Pradesh</div>
        <div className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-[#4d5156]">{post.excerpt}</div>
      </div>

      <div className={cx("mt-4 flex items-center gap-2 rounded-[12px] px-3 py-2.5 text-[12px]", errors ? "bg-brand/10 text-[#ff8a8f]" : "bg-ok/10 text-[#4fd1a0]")}>
        {errors ? <CircleX size={14} /> : <Check size={14} />}
        {errors ? `${errors} serious ${errors > 1 ? "issues stop" : "issue stops"} publishing` : "Ready to publish"}
      </div>

      <div className="mt-4 space-y-px overflow-hidden rounded-[14px] border border-hair">
        {checks.map((c) => (
          <div key={c.id} className="bg-raised px-3 py-3">
            <div className="flex items-start gap-2.5">
              {c.level === "ok" ? (
                <Check size={14} className="mt-0.5 shrink-0 text-ok" />
              ) : c.level === "warn" ? (
                <AlertTriangle size={14} className="mt-0.5 shrink-0 text-amber" />
              ) : (
                <CircleX size={14} className="mt-0.5 shrink-0 text-brand" />
              )}
              <div className="min-w-0 flex-1">
                <div className="text-[12.5px] text-ink">{c.title}</div>
                <div className="mt-0.5 text-[11.5px] leading-snug text-ink-3">{c.detail}</div>
                {c.fix && (
                  <button onClick={() => onFix(c.id)} className="mt-2 inline-flex items-center gap-1 text-[11.5px] text-ink underline decoration-brand underline-offset-4">
                    <RotateCcw size={11} /> {c.fix}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
