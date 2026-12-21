"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, RotateCcw } from "lucide-react";
import { Avatar, Button, Tag } from "@/components/ui";
import { PUBLISHED, type Post, type Version } from "@/lib/blog";

/* Side-by-side: the chosen version on the left, the current draft on the right.
   Words removed are struck in red; words added are underlined. */

function diffWords(a: string, b: string) {
  const A = a.split(/(\s+)/);
  const B = b.split(/(\s+)/);
  const n = A.length;
  const m = B.length;
  const dp = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const left: React.ReactNode[] = [];
  const right: React.ReactNode[] = [];
  let i = 0;
  let j = 0;
  let k = 0;
  while (i < n && j < m) {
    if (A[i] === B[j]) {
      left.push(A[i]);
      right.push(B[j]);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      left.push(<del key={k++} className="bg-brand/15 text-[#ff8a8f] decoration-brand">{A[i++]}</del>);
    } else {
      right.push(<ins key={k++} className="bg-ok/15 text-[#7fe0b8] no-underline">{B[j++]}</ins>);
    }
  }
  while (i < n) left.push(<del key={k++} className="bg-brand/15 text-[#ff8a8f]">{A[i++]}</del>);
  while (j < m) right.push(<ins key={k++} className="bg-ok/15 text-[#7fe0b8] no-underline">{B[j++]}</ins>);
  return [left, right] as const;
}

const NOW_PARAS = [
  "Most engineering programmes teach the internet of things as a single elective. At Chandigarh University, Uttar Pradesh, it is the spine of the degree: every semester adds a layer, from sensors and circuits to cloud platforms and the models that run on them.",
  "The syllabus is reviewed each year with the programme's industry partners. When edge computing became the default for connected devices, it moved from a final-year option into the third semester.",
  "Internships open from the fourth semester. By the final year, students have at least two industry projects on their record.",
];

export function CompareView({ version, post, onClose }: { version: Version | null; post: Post; onClose: () => void }) {
  const rows: [string, string, string][] = [
    ["Title", PUBLISHED.title, post.title],
    ["Excerpt", PUBLISHED.excerpt, post.excerpt],
    ...PUBLISHED.paragraphs.map((p, i) => [`Body · paragraph ${i + 1}`, p, NOW_PARAS[i]] as [string, string, string]),
  ];
  const names = { neha: "Neha Verma", rohit: "Rohit Singh", varun: "Varun Bhardwaj", agent: "Content agent" };

  return (
    <AnimatePresence>
      {version && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] bg-black/70 p-8 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex h-full max-w-[1180px] flex-col overflow-hidden rounded-[20px] border border-edge bg-panel"
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-hair px-5">
              <div className="flex items-center gap-3">
                <div className="text-[14px] font-medium text-ink">Compare</div>
                <span className="text-[12px] text-ink-4">5 fields changed</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="secondary" icon={<RotateCcw size={13} />} onClick={onClose}>
                  Restore this version
                </Button>
                <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full text-ink-3 hover:bg-white/5 hover:text-ink">
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="grid shrink-0 grid-cols-2 border-b border-hair">
              <div className="flex items-center gap-2.5 border-r border-hair px-5 py-3">
                <Avatar who={version.who} size={22} />
                <div className="text-[12.5px] text-ink">{names[version.who]}</div>
                <span className="text-[12px] text-ink-4">
                  {version.day}, {version.when}
                </span>
                {version.published && <Tag tone="green">Published</Tag>}
              </div>
              <div className="flex items-center gap-2.5 px-5 py-3">
                <Avatar who="neha" size={22} />
                <div className="text-[12.5px] text-ink">Current draft</div>
                <Tag tone="amber">Draft</Tag>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {rows.map(([label, a, b]) => {
                const [l, r] = diffWords(a, b);
                const same = a === b;
                return (
                  <div key={label} className="border-b border-hair">
                    <div className="label px-5 pt-4">{label}</div>
                    <div className="grid grid-cols-2">
                      <div className="border-r border-hair px-5 pt-2 pb-5 text-[14px] leading-relaxed text-ink-2">{same ? a : l}</div>
                      <div className="px-5 pt-2 pb-5 text-[14px] leading-relaxed text-ink-2">{same ? b : r}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
