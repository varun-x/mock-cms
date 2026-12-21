"use client";

import * as React from "react";
import Link from "next/link";
import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Bold,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Heading2,
  Heading3,
  ImagePlus,
  MessageSquarePlus,
  PanelRight,
  Monitor,
  Tablet,
  Smartphone,
  ChevronDown,
  Undo2,
  Redo2,
  ExternalLink,
} from "lucide-react";
import { Avatar, Button, IconButton, Segmented, Status, Tag, cx } from "@/components/ui";
import { useStudio } from "@/components/shell/StudioShell";
import { DeviceFrame, type Device } from "@/components/site/Site";
import { BlogPreview } from "./BlogPreview";
import { BlogPanel, seoChecks, type PanelTab } from "./BlogPanel";
import { CompareView } from "./CompareView";
import { PublishDialog } from "./PublishDialog";
import { INITIAL_HTML, INITIAL_POST, THREADS, type Post, type Thread, type Version } from "@/lib/blog";

type Mode = "write" | "split" | "canvas";

export function BlogEditor() {
  const { agentOpen } = useStudio();
  const [post, setPostState] = React.useState<Post>(INITIAL_POST);
  const [html, setHtml] = React.useState(INITIAL_HTML);
  const [mode, setMode] = React.useState<Mode>("split");
  const [device, setDevice] = React.useState<Device>("desktop");
  const [panel, setPanel] = React.useState(true);
  const [tab, setTab] = React.useState<PanelTab>("fields");
  const [threads, setThreads] = React.useState<Thread[]>(THREADS);
  const [loc, setLoc] = React.useState<string | null>(null);
  const [compare, setCompare] = React.useState<Version | null>(null);
  const [publishing, setPublishing] = React.useState(false);
  const [saved, setSaved] = React.useState("Saved");
  const locTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const previewRef = React.useRef<HTMLDivElement>(null);

  const saveTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const touch = React.useCallback(() => {
    setSaved("Saving…");
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setSaved("Saved"), 700);
  }, []);

  const setPost = (p: Partial<Post>) => {
    setPostState((s) => ({ ...s, ...p }));
    touch();
  };

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ link: { openOnClick: false } }),
      Highlight,
      Image,
      Placeholder.configure({ placeholder: "Start writing…" }),
    ],
    content: INITIAL_HTML,
    editorProps: { attributes: { class: "studio-prose" } },
    onUpdate: ({ editor }) => {
      setHtml(editor.getHTML());
      touch();
    },
  });

  const locate = (id: string) => {
    if (mode === "write") setMode("split");
    setLoc(id);
    clearTimeout(locTimer.current);
    locTimer.current = setTimeout(() => setLoc(null), 2400);
    setTimeout(() => {
      previewRef.current?.querySelector(`[data-loc="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
  };

  const commentSelection = () => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    if (from === to) {
      setTab("comments");
      return;
    }
    const quote = editor.state.doc.textBetween(from, to, " ");
    editor.chain().focus().setHighlight().run();
    setThreads((t) => [{ id: `t${Date.now()}`, who: "varun", quote, text: "Check this line with the programme team.", when: "now" }, ...t]);
    setTab("comments");
    setPanel(true);
  };

  const fix = (id: string) => {
    if (id === "links" && editor) {
      const next = editor.getHTML().replace("culko.in/admisions", "culko.in/admissions");
      editor.commands.setContent(next);
      setHtml(next);
      touch();
    }
    if (id === "title") setPost({ title: "Why choose CU UP for B.Tech CSE (IoT & AI)" });
  };

  const checks = seoChecks(post, html);
  const blocking = checks.filter((c) => c.level === "error").length;
  const showPreview = mode !== "write";
  const narrow = agentOpen;

  return (
    <div className="flex h-full flex-col">
      {/* ---------- Top bar ---------- */}
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-hair px-3">
        <Link href="/content" className="grid h-8 w-8 place-items-center rounded-full text-ink-3 hover:bg-white/5 hover:text-ink">
          <ArrowLeft size={16} />
        </Link>
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11.5px] text-ink-4">
            <span>Blog</span>
            <span>/</span>
            <span className="font-mono">{post.slug.slice(0, 28)}…</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className={cx("truncate text-[13px] font-medium text-ink", narrow ? "max-w-[150px]" : "max-w-[280px]")}>{post.title || "Untitled"}</span>
            <Status tone="draft">
              Draft · <span className="text-ink-4">{saved}</span>
            </Status>
          </div>
        </div>

        <div className={cx("ml-3 -space-x-1.5", narrow ? "hidden" : "flex")}>
          <Avatar who="neha" size={24} ring />
          <Avatar who="rohit" size={24} ring />
        </div>

        <div className="mx-auto">
          <Segmented<Mode>
            value={mode}
            onChange={setMode}
            options={[
              { value: "write", label: "Write" },
              { value: "split", label: "Split" },
              { value: "canvas", label: "On page" },
            ]}
          />
        </div>

        {showPreview && (
          <Segmented<Device>
            size="sm"
            value={device}
            onChange={setDevice}
            options={[
              { value: "desktop", label: <Monitor size={13} />, title: "Desktop" },
              { value: "tablet", label: <Tablet size={13} />, title: "Tablet" },
              { value: "phone", label: <Smartphone size={13} />, title: "Phone" },
            ]}
          />
        )}
        <IconButton label="Fields panel" active={panel} onClick={() => setPanel((p) => !p)}>
          <PanelRight size={16} />
        </IconButton>
        <Button variant="secondary" icon={<ExternalLink size={13} />} title="Share preview">
          {!narrow && "Share preview"}
        </Button>
        <div className="flex">
          <Button variant="primary" className="rounded-r-none pr-3" onClick={() => setPublishing(true)}>
            Publish
            {blocking > 0 && <span className="grid h-4 min-w-4 place-items-center rounded-full bg-white/25 px-1 text-[10px]">{blocking}</span>}
          </Button>
          <Button variant="primary" className="rounded-l-none border-l border-black/25 px-2" onClick={() => setPublishing(true)} aria-label="Schedule">
            <ChevronDown size={14} />
          </Button>
        </div>
      </header>

      {/* ---------- Work area ---------- */}
      <div className="flex min-h-0 flex-1">
        {mode !== "canvas" && (
          <section className={cx("relative flex min-w-0 flex-col", mode === "split" ? (narrow ? "w-[44%]" : "w-[46%]") : "flex-1", mode === "split" && "border-r border-hair")}>
            <Toolbar editor={editor} onComment={commentSelection} />
            <div className="flex-1 overflow-y-auto">
              <div className={cx("mx-auto px-10 pt-10 pb-40", mode === "write" ? "max-w-[760px]" : "max-w-[680px]")}>
                <textarea
                  value={post.title}
                  onChange={(e) => setPost({ title: e.target.value })}
                  rows={2}
                  className="w-full resize-none bg-transparent font-serif text-[38px] leading-[1.12] text-ink outline-none placeholder:text-ink-4"
                  placeholder="Title"
                />
                <textarea
                  value={post.excerpt}
                  onChange={(e) => setPost({ excerpt: e.target.value })}
                  rows={3}
                  className="mt-3 w-full resize-none bg-transparent text-[16px] leading-relaxed text-ink-3 outline-none"
                  placeholder="Excerpt"
                />
                <div className="my-6 h-px bg-hair" />
                <EditorContent editor={editor} />
                {editor && <SelectionMenu editor={editor} onComment={commentSelection} />}
              </div>
            </div>
          </section>
        )}

        {showPreview && (
          <section className="relative flex min-w-0 flex-1 flex-col bg-[#060606]">
            <div className="flex h-10 shrink-0 items-center gap-3 border-b border-hair px-4">
              <div className="flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/10" />
                <span className="h-2 w-2 rounded-full bg-white/10" />
                <span className="h-2 w-2 rounded-full bg-white/10" />
              </div>
              <div className="flex h-6 min-w-0 flex-1 items-center justify-center rounded-full bg-white/[0.04] px-3 font-mono text-[11px] text-ink-3">
                <span className="truncate">culko.in/blog/{post.slug}</span>
              </div>
              <Tag tone="amber">Draft preview</Tag>
            </div>
            <div ref={previewRef} className="relative min-h-0 flex-1">
              <DeviceFrame device={device} rounded={device !== "desktop"}>
                <BlogPreview
                  post={post}
                  html={html}
                  device={device}
                  active={loc}
                  canvas={mode === "canvas"}
                  onPost={setPost}
                  body={
                    mode === "canvas" ? (
                      <div className="site-prose-edit max-w-[720px]">
                        <EditorContent editor={editor} />
                        {editor && <SelectionMenu editor={editor} onComment={commentSelection} />}
                      </div>
                    ) : undefined
                  }
                />
              </DeviceFrame>
              {mode === "canvas" && (
                <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-edge bg-panel/90 px-4 py-2 text-[12px] text-ink-2 backdrop-blur">
                  Click any outlined text to edit it on the page
                </div>
              )}
            </div>
          </section>
        )}

        <AnimatePresence initial={false}>
          {panel && (
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 340 }}
              exit={{ width: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0 overflow-hidden"
            >
              <BlogPanel
                tab={tab}
                setTab={setTab}
                post={post}
                setPost={setPost}
                html={html}
                threads={threads}
                setThreads={setThreads}
                onLocate={locate}
                onCompare={setCompare}
                onFix={fix}
                onCommentSelection={commentSelection}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <CompareView version={compare} post={post} onClose={() => setCompare(null)} />
      <PublishDialog open={publishing} onClose={() => setPublishing(false)} checks={checks} onShowSeo={() => { setPublishing(false); setPanel(true); setTab("seo"); }} />
    </div>
  );
}

/* ---------- Toolbar ---------- */

function Toolbar({ editor, onComment }: { editor: Editor | null; onComment: () => void }) {
  const [, force] = React.useReducer((x) => x + 1, 0);
  React.useEffect(() => {
    if (!editor) return;
    editor.on("transaction", force);
    return () => {
      editor.off("transaction", force);
    };
  }, [editor]);

  if (!editor) return <div className="h-11 border-b border-hair" />;
  const B = ({ on, label, run, children }: { on?: boolean; label: string; run: () => void; children: React.ReactNode }) => (
    <button
      title={label}
      onMouseDown={(e) => {
        e.preventDefault();
        run();
      }}
      className={cx("grid h-7 w-7 place-items-center rounded-[7px] transition-colors", on ? "bg-white/10 text-ink" : "text-ink-3 hover:bg-white/5 hover:text-ink")}
    >
      {children}
    </button>
  );
  const c = () => editor.chain().focus();
  return (
    <div className="flex h-11 shrink-0 items-center gap-0.5 border-b border-hair px-3">
      <B label="Undo" run={() => c().undo().run()}>
        <Undo2 size={14} />
      </B>
      <B label="Redo" run={() => c().redo().run()}>
        <Redo2 size={14} />
      </B>
      <span className="mx-1.5 h-4 w-px bg-hair" />
      <B label="Heading" on={editor.isActive("heading", { level: 2 })} run={() => c().toggleHeading({ level: 2 }).run()}>
        <Heading2 size={15} />
      </B>
      <B label="Sub-heading" on={editor.isActive("heading", { level: 3 })} run={() => c().toggleHeading({ level: 3 }).run()}>
        <Heading3 size={15} />
      </B>
      <B label="Bold" on={editor.isActive("bold")} run={() => c().toggleBold().run()}>
        <Bold size={14} />
      </B>
      <B label="Italic" on={editor.isActive("italic")} run={() => c().toggleItalic().run()}>
        <Italic size={14} />
      </B>
      <B label="Link" on={editor.isActive("link")} run={() => c().toggleLink({ href: "https://www.culko.in/" }).run()}>
        <Link2 size={14} />
      </B>
      <span className="mx-1.5 h-4 w-px bg-hair" />
      <B label="List" on={editor.isActive("bulletList")} run={() => c().toggleBulletList().run()}>
        <List size={15} />
      </B>
      <B label="Numbered list" on={editor.isActive("orderedList")} run={() => c().toggleOrderedList().run()}>
        <ListOrdered size={15} />
      </B>
      <B label="Quote" on={editor.isActive("blockquote")} run={() => c().toggleBlockquote().run()}>
        <Quote size={14} />
      </B>
      <B label="Picture" run={() => c().setImage({ src: "/img/library.webp", alt: "Central library" }).run()}>
        <ImagePlus size={15} />
      </B>
      <div className="ml-auto flex items-center gap-1">
        <B label="Comment" run={onComment}>
          <MessageSquarePlus size={15} />
        </B>
        <span className="ml-2 font-mono text-[10.5px] text-ink-4 tabular-nums">{wordCount(editor)} words</span>
      </div>
    </div>
  );
}

function wordCount(editor: Editor) {
  return editor.getText().trim().split(/\s+/).filter(Boolean).length;
}

function SelectionMenu({ editor, onComment }: { editor: Editor; onComment: () => void }) {
  const item = "grid h-7 w-7 place-items-center rounded-[7px] text-ink-2 hover:bg-white/10 hover:text-ink";
  return (
    <BubbleMenu editor={editor} options={{ placement: "top" }}>
      <div className="flex items-center gap-0.5 rounded-[10px] border border-edge bg-raised p-1 shadow-[0_12px_30px_rgba(0,0,0,.6)]">
        <button className={item} onMouseDown={(e) => { e.preventDefault(); editor.chain().focus().toggleBold().run(); }}>
          <Bold size={13} />
        </button>
        <button className={item} onMouseDown={(e) => { e.preventDefault(); editor.chain().focus().toggleItalic().run(); }}>
          <Italic size={13} />
        </button>
        <button className={item} onMouseDown={(e) => { e.preventDefault(); editor.chain().focus().toggleLink({ href: "https://www.culko.in/" }).run(); }}>
          <Link2 size={13} />
        </button>
        <span className="mx-0.5 h-4 w-px bg-edge" />
        <button className="inline-flex h-7 items-center gap-1.5 rounded-[7px] px-2 text-[11.5px] text-ink-2 hover:bg-white/10 hover:text-ink" onMouseDown={(e) => { e.preventDefault(); onComment(); }}>
          <MessageSquarePlus size={13} /> Comment
        </button>
      </div>
    </BubbleMenu>
  );
}
