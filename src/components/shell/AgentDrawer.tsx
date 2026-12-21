"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, Paperclip, ArrowUp, Check, FileSpreadsheet } from "lucide-react";
import { Avatar, Button, Tag, cx } from "@/components/ui";

type Change = { entry: string; field: string; from: string; to: string };

const CHANGES: Change[] = [
  { entry: "Page · Ph.D. Admission", field: "intake", from: "January 2027", to: "July 2027" },
  { entry: "Data · Admission Pathway", field: "after-post-graduation › lede", from: "…for the January 2027 intake.", to: "…for the July 2027 intake." },
  { entry: "Site · Announcement Bar", field: "items › 1", from: "Ph.D. Admissions Open for Session January 2027.", to: "Ph.D. Admissions Open for Session July 2027." },
  { entry: "LP · /lp/phd", field: "hero › title", from: "Ph.D. January 2027", to: "Ph.D. July 2027" },
];

export function AgentDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [saved, setSaved] = React.useState(false);
  const [picked, setPicked] = React.useState<boolean[]>(CHANGES.map(() => true));
  const count = picked.filter(Boolean).length;

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 400, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="shrink-0 overflow-hidden border-l border-hair bg-panel"
        >
          <div className="flex h-full w-[400px] flex-col">
            <div className="flex h-14 items-center justify-between border-b border-hair px-4">
              <div className="flex items-center gap-2.5">
                <Avatar who="agent" size={26} />
                <div>
                  <div className="text-[13px] font-medium text-ink">Content agent</div>
                  <div className="text-[11px] text-ink-4">Drafts only · acts as you</div>
                </div>
              </div>
              <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full text-ink-3 hover:bg-white/5 hover:text-ink">
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5">
              <Msg who="varun">
                The Ph.D. intake moved to July 2027. Change it everywhere it shows.
              </Msg>

              <Msg who="agent">
                <p>
                  Found <b className="text-ink">4 fields</b> in 4 entries that say January 2027. The Ph.D. dates
                  list is fixed in the site code, so I left it out.
                </p>
                <div className="mt-3 overflow-hidden rounded-[12px] border border-hair">
                  {CHANGES.map((c, i) => (
                    <label
                      key={c.field}
                      className={cx("flex cursor-pointer gap-3 px-3 py-2.5", i && "border-t border-hair")}
                    >
                      <input
                        type="checkbox"
                        checked={picked[i]}
                        disabled={saved}
                        onChange={() => setPicked((p) => p.map((v, j) => (j === i ? !v : v)))}
                        className="peer sr-only"
                      />
                      <span
                        className={cx(
                          "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border transition-colors",
                          picked[i] ? "border-ink bg-ink text-black" : "border-edge",
                        )}
                      >
                        {picked[i] && <Check size={11} strokeWidth={3} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11.5px] text-ink-3">
                          {c.entry} <span className="text-ink-4">›</span> {c.field}
                        </span>
                        <span className="mt-1 block text-[12px] leading-snug text-ink-4 line-through decoration-brand/70">
                          {c.from}
                        </span>
                        <span className="block text-[12px] leading-snug text-ink">{c.to}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  {saved ? (
                    <span className="inline-flex items-center gap-1.5 text-[12px] text-[#4fd1a0]">
                      <Check size={14} /> {count} drafts saved. A publisher approves them.
                    </span>
                  ) : (
                    <>
                      <Button variant="primary" size="sm" onClick={() => setSaved(true)} disabled={!count}>
                        Save {count} as drafts
                      </Button>
                      <Button variant="ghost" size="sm">
                        Open each
                      </Button>
                    </>
                  )}
                </div>
              </Msg>

              <Msg who="varun">
                <span className="inline-flex items-center gap-2 rounded-[10px] border border-hair bg-raised px-2.5 py-1.5">
                  <FileSpreadsheet size={14} className="text-ink-3" />
                  <span className="text-[12px] text-ink">fee-revision-2027.xlsx</span>
                  <span className="text-[11px] text-ink-4">38 rows</span>
                </span>
                <span className="mt-2 block">Update programme fees from this sheet.</span>
              </Msg>

              <Msg who="agent">
                <p>Checked 38 rows against the fee rules.</p>
                <div className="mt-2.5 grid grid-cols-3 gap-px overflow-hidden rounded-[12px] border border-hair bg-hair">
                  <Stat n="35" label="ready" />
                  <Stat n="2" label="no match" tone="amber" />
                  <Stat n="1" label="refused" tone="red" />
                </div>
                <p className="mt-2.5 text-ink-3">
                  Row 17: SAARC fee <span className="font-mono text-[11.5px] text-ink">₹1,20,0000</span> is not a valid amount.
                </p>
                <div className="mt-3 flex gap-2">
                  <Button variant="quiet" size="sm">Review 35 changes</Button>
                </div>
              </Msg>
            </div>

            <div className="border-t border-hair p-3">
              <div className="rounded-[14px] border border-hair bg-raised focus-within:border-edge">
                <textarea
                  rows={2}
                  placeholder="Ask for a change, or drop a sheet or document"
                  className="block w-full resize-none bg-transparent px-3 pt-2.5 text-[13px] text-ink outline-none placeholder:text-ink-4"
                />
                <div className="flex items-center justify-between px-2 pb-2">
                  <div className="flex items-center gap-1">
                    <button className="grid h-7 w-7 place-items-center rounded-full text-ink-3 hover:bg-white/5 hover:text-ink">
                      <Paperclip size={14} />
                    </button>
                    <Tag>Blog · this post</Tag>
                  </div>
                  <button className="grid h-7 w-7 place-items-center rounded-full bg-white text-black">
                    <ArrowUp size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function Msg({ who, children }: { who: "varun" | "agent"; children: React.ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <Avatar who={who} size={22} />
      <div className="min-w-0 flex-1 pt-0.5 text-[13px] leading-relaxed text-ink-2">{children}</div>
    </div>
  );
}

function Stat({ n, label, tone }: { n: string; label: string; tone?: "amber" | "red" }) {
  return (
    <div className="bg-raised px-3 py-2.5">
      <div className={cx("text-[18px] font-medium tabular-nums", tone === "amber" ? "text-amber" : tone === "red" ? "text-[#ff6a70]" : "text-ink")}>
        {n}
      </div>
      <div className="text-[11px] text-ink-4">{label}</div>
    </div>
  );
}
