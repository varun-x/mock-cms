"use client";

import * as React from "react";
import { Check, Loader2, RotateCcw, CalendarClock, Eraser } from "lucide-react";
import { Avatar, Button, Card, CardHead, PageTitle, Tag, cx, type PersonKey } from "@/components/ui";

const STAGES = [
  { k: "Checks", d: "7 search checks · 31 fields validated" },
  { k: "Website files", d: "3 of 80 sections regenerated" },
  { k: "Build", d: "Changed pages only" },
  { k: "Upload", d: "6 files to S3" },
  { k: "Cache", d: "CloudFront refreshed for 6 paths" },
];

const LOG = [
  "checks     title, description, alt text, links, canonical … ok",
  "generate   data/blog-posts.ts           changed",
  "generate   data/programs.ts             changed (2 programmes)",
  "generate   pages/blog-listing.ts        changed",
  "build      /blog/why-choose-cu-up-for-btech-cse-iot-and-ai",
  "build      /programs/engineering/b-tech-cse-iot-and-ai",
  "build      /programs/engineering/b-tech-cse",
  "build      /blog",
  "upload     6 files · 412 KB",
  "cache      /blog/* /programs/engineering/* invalidated",
  "live       build 1482 · 12.6 s",
];

type Build = { n: number; who: PersonKey; what: string; pages: number; time: string; when: string; live?: boolean; failed?: string };

const BUILDS: Build[] = [
  { n: 1481, who: "neha", what: "Data · Program · MBA", pages: 3, time: "14 s", when: "18 min ago", live: true },
  { n: 1480, who: "rohit", what: "Home · Moments", pages: 1, time: "9 s", when: "2 h ago" },
  { n: 1479, who: "varun", what: "Page · Ph.D. Admission", pages: 26, time: "41 s", when: "Yesterday, 18:20" },
  { n: 1478, who: "neha", what: "LP · /lp/applied-sciences/bsc-biotechnology", pages: 1, time: "—", when: "Yesterday, 11:02", failed: "Intro picture missing" },
  { n: 1477, who: "agent", what: "4 fixes approved by Varun", pages: 4, time: "12 s", when: "19 Dec, 16:40" },
  { n: 1476, who: "varun", what: "Full rebuild", pages: 372, time: "4 m 12 s", when: "18 Dec, 09:00" },
];

export function DeploysScreen() {
  const [stage, setStage] = React.useState(0);
  const [lines, setLines] = React.useState(2);
  const [rolled, setRolled] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (lines >= LOG.length) return;
    const t = setTimeout(() => {
      setLines((l) => l + 1);
      setStage((s) => Math.min(STAGES.length, Math.floor(((lines + 1) / LOG.length) * STAGES.length)));
    }, 700);
    return () => clearTimeout(t);
  }, [lines]);

  const done = lines >= LOG.length;

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-[1240px] px-10 pt-10 pb-20">
        <PageTitle
          eyebrow="Deployments"
          title="Going"
          accent="live"
          sub="Only what changed is rebuilt and uploaded. Any earlier build can be put back in one step."
          actions={
            <>
              <Button variant="secondary" icon={<Eraser size={13} />}>
                Clear cache
              </Button>
              <Button variant="secondary" icon={<CalendarClock size={13} />}>
                Schedule
              </Button>
            </>
          }
        />

        <Card className="mt-10 overflow-hidden">
          <div className="flex items-center gap-4 border-b border-hair px-5 py-4">
            <span className={cx("grid h-9 w-9 place-items-center rounded-full", done ? "bg-ok/15 text-ok" : "bg-amber/15 text-amber")}>
              {done ? <Check size={16} /> : <Loader2 size={16} className="animate-spin" />}
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2 text-[14px] text-ink">
                Build 1482 {done ? <Tag tone="green">Live</Tag> : <Tag tone="amber">Running</Tag>}
              </div>
              <div className="mt-0.5 text-[12px] text-ink-3">Blog · Why choose CU UP for B.Tech CSE (IoT & AI) · published by Neha</div>
            </div>
            <div className="flex -space-x-1.5">
              <Avatar who="neha" size={26} ring />
            </div>
          </div>

          <div className="grid grid-cols-5 border-b border-hair">
            {STAGES.map((s, i) => (
              <div key={s.k} className={cx("relative px-5 py-4", i && "border-l border-hair")}>
                <div className="absolute inset-x-0 top-0 h-[2px] bg-hair">
                  <div className={cx("h-full transition-all duration-700", i < stage || done ? "w-full bg-ok" : i === stage ? "w-1/2 bg-amber" : "w-0")} />
                </div>
                <div className={cx("text-[12.5px]", i <= stage || done ? "text-ink" : "text-ink-4")}>{s.k}</div>
                <div className="mt-0.5 text-[11.5px] text-ink-4">{s.d}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[1fr_320px]">
            <pre className="h-[260px] overflow-hidden border-r border-hair bg-black px-5 py-4 font-mono text-[11.5px] leading-[1.9] text-ink-3">
              {LOG.slice(0, lines).map((l, i) => {
                const [k, ...rest] = l.split(/\s{2,}|\s(?=\S)/);
                return (
                  <div key={i} className={cx(i === lines - 1 && !done && "text-ink")}>
                    <span className={cx("inline-block w-[84px]", k === "live" ? "text-ok" : "text-ink-4")}>{k}</span>
                    {rest.join(" ")}
                  </div>
                );
              })}
              {!done && <span className="pulse inline-block h-3 w-1.5 translate-y-0.5 bg-ink-3" />}
            </pre>
            <div className="p-5">
              <div className="label mb-3">Changed files</div>
              <div className="space-y-2 font-mono text-[11.5px]">
                {[
                  ["blog/why-choose-cu-up…/index.html", "+1.2 KB"],
                  ["programs/engineering/b-tech-cse-iot…", "+0.4 KB"],
                  ["programs/engineering/b-tech-cse/…", "+0.4 KB"],
                  ["blog/index.html", "+0.1 KB"],
                  ["_next/data/blog-posts.json", "+2.8 KB"],
                  ["sitemap.xml", "0 KB"],
                ].map(([f, s]) => (
                  <div key={f} className="flex justify-between gap-3">
                    <span className="truncate text-ink-2">{f}</span>
                    <span className="shrink-0 text-ink-4">{s}</span>
                  </div>
                ))}
              </div>
              <div className="mt-5 text-[11.5px] text-ink-4">366 other pages untouched.</div>
            </div>
          </div>
        </Card>

        <Card className="mt-6">
          <CardHead title="Earlier builds" right={<span className="text-[11.5px] text-ink-4">Kept for 90 days</span>} />
          {BUILDS.map((b, i) => (
            <div key={b.n} className={cx("flex items-center gap-4 px-5 py-3.5", i && "border-t border-hair")}>
              <span className="w-12 font-mono text-[12px] text-ink-3">#{b.n}</span>
              <Avatar who={b.who} size={22} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12.5px] text-ink">{b.what}</div>
                <div className="text-[11.5px] text-ink-4">
                  {b.failed ? <span className="text-[#ff8a8f]">Stopped · {b.failed}</span> : `${b.pages} ${b.pages === 1 ? "page" : "pages"} · ${b.time}`}
                </div>
              </div>
              <span className="w-[130px] text-right text-[11.5px] text-ink-4">{b.when}</span>
              <div className="w-[120px] text-right">
                {b.live && rolled === null ? (
                  <Tag tone="green">Previous live</Tag>
                ) : b.failed ? (
                  <Tag tone="red">Failed</Tag>
                ) : rolled === b.n ? (
                  <Tag tone="green">Live again</Tag>
                ) : (
                  <Button size="sm" variant="ghost" icon={<RotateCcw size={12} />} onClick={() => setRolled(b.n)}>
                    Roll back
                  </Button>
                )}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
