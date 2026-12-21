"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, CornerDownLeft } from "lucide-react";
import { Kbd, cx } from "@/components/ui";

type Hit = { group: string; title: string; meta: string; href: string; img?: string };

const HITS: Hit[] = [
  { group: "Blog", title: "Why choose CU UP for B.Tech CSE (IoT & AI)", meta: "Draft · edited 2 min ago", href: "/content/blog" },
  { group: "Blog", title: "Life at the Lucknow campus: a first-year guide", meta: "Published · 12 Dec", href: "/content/blog" },
  { group: "Programmes", title: "B.Tech CSE (IoT & AI)", meta: "LCS203 · Engineering", href: "/content", img: "/img/btech-iot.webp" },
  { group: "Programmes", title: "MBA (Data Science & AI) with SAS", meta: "LMB305 · Business", href: "/content", img: "/img/mba.webp" },
  { group: "Programmes", title: "B.Sc. Data Science (Hons.)", meta: "LBS707 · Sciences", href: "/content", img: "/img/datasci.webp" },
  { group: "Pages", title: "Home", meta: "/ · 14 sections", href: "/pages" },
  { group: "Pages", title: "After Post Graduation", meta: "/admissions/after-post-graduation", href: "/pages" },
  { group: "People", title: "Dr. Himanshu Tripathi", meta: "Dean · School of Engineering", href: "/content" },
  { group: "Images", title: "campus-library.webp", meta: "1920 × 1080 · used on 3 pages", href: "/media", img: "/img/library.webp" },
];

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = React.useState("");
  const [sel, setSel] = React.useState(0);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const hits = React.useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? HITS.filter((h) => (h.title + h.meta + h.group).toLowerCase().includes(s)) : HITS;
  }, [q]);

  React.useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const go = (h?: Hit) => {
    if (!h) return;
    onClose();
    router.push(h.href);
  };

  const groups = Array.from(new Set(hits.map((h) => h.group)));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-start justify-center bg-black/60 pt-[14vh] backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 8, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-[620px] overflow-hidden rounded-[18px] border border-edge bg-panel shadow-[0_40px_100px_rgba(0,0,0,.7)]"
          >
            <div className="flex h-14 items-center gap-3 border-b border-hair px-4">
              <Search size={16} className="text-ink-3" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setSel(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") setSel((s) => Math.min(s + 1, hits.length - 1));
                  if (e.key === "ArrowUp") setSel((s) => Math.max(s - 1, 0));
                  if (e.key === "Enter") go(hits[sel]);
                }}
                placeholder="Search programmes, pages, people, images"
                className="h-full flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-4"
              />
              <Kbd>Esc</Kbd>
            </div>
            <div className="max-h-[380px] overflow-y-auto p-2">
              {groups.map((g) => (
                <div key={g} className="mb-1">
                  <div className="label px-2.5 pt-2 pb-1.5">{g}</div>
                  {hits
                    .filter((h) => h.group === g)
                    .map((h) => {
                      const i = hits.indexOf(h);
                      return (
                        <button
                          key={h.title}
                          onMouseEnter={() => setSel(i)}
                          onClick={() => go(h)}
                          className={cx(
                            "flex w-full items-center gap-3 rounded-[10px] px-2.5 py-2 text-left",
                            sel === i ? "bg-white/[0.06]" : "",
                          )}
                        >
                          {h.img ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={h.img} alt="" className="h-8 w-11 rounded-[6px] object-cover" />
                          ) : (
                            <span className="grid h-8 w-11 place-items-center rounded-[6px] bg-well text-[10px] font-semibold text-ink-3">
                              {h.group.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13px] text-ink">{h.title}</span>
                            <span className="block truncate text-[11.5px] text-ink-4">{h.meta}</span>
                          </span>
                          {sel === i && <CornerDownLeft size={14} className="text-ink-3" />}
                        </button>
                      );
                    })}
                </div>
              ))}
              {!hits.length && <div className="px-3 py-10 text-center text-ink-4">Nothing matches “{q}”.</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
