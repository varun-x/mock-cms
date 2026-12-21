"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, Upload, Search, SlidersHorizontal } from "lucide-react";
import { Avatar, Button, Dot, Tag, cx, type PersonKey } from "@/components/ui";

const GROUPS = [
  { title: "Pages", items: [["Home", 16], ["About", 9], ["Admissions", 11], ["Ph.D. Admission", 1], ["Legal", 6]] },
  { title: "Data", items: [["Programmes", 142], ["Ph.D. Programmes", 23], ["Schools", 14], ["FAQ", 38], ["People", 61], ["Events", 27]] },
  { title: "Stories", items: [["Blog", 64], ["News", 118], ["Landing pages", 38]] },
  { title: "Site", items: [["Navigation", 1], ["Footer", 1], ["Forms", 4], ["Labels", 1]] },
] as const;

type Row = { title: string; sub: string; status: "live" | "draft" | "changed" | "scheduled"; who: PersonKey; when: string; img?: string; issues?: number };

const ROWS: Row[] = [
  { title: "Why choose CU Uttar Pradesh for B.Tech CSE (IoT & AI)", sub: "Engineering · 2 programmes", status: "changed", who: "neha", when: "2 min ago", img: "/img/btech-iot.webp", issues: 1 },
  { title: "Inside the central library", sub: "Campus life", status: "live", who: "rohit", when: "Yesterday", img: "/img/library.webp" },
  { title: "How smart classrooms change a lecture", sub: "Academics · 4 programmes", status: "scheduled", who: "neha", when: "Tue 23 Dec, 09:00", img: "/img/classroom.webp" },
  { title: "A year of events at the amphitheatre", sub: "Campus life", status: "live", who: "varun", when: "16 Dec", img: "/img/amphi.webp" },
  { title: "MBA in Data Science: what the SAS partnership means", sub: "Business · 1 programme", status: "draft", who: "agent", when: "3 h ago", img: "/img/mba.webp" },
  { title: "Choosing between B.Sc. Data Science and B.Tech CSE", sub: "Sciences · 2 programmes", status: "live", who: "rohit", when: "12 Dec", img: "/img/datasci.webp" },
  { title: "Life at the Lucknow campus: a first-year guide", sub: "Campus life", status: "live", who: "neha", when: "10 Dec", img: "/img/campus.webp" },
];

const STATUS = {
  live: { tone: "live" as const, label: "Live" },
  draft: { tone: "idle" as const, label: "Draft" },
  changed: { tone: "draft" as const, label: "Changed" },
  scheduled: { tone: "running" as const, label: "Scheduled" },
};

export function ContentScreen() {
  const [filter, setFilter] = React.useState<"all" | "changed" | "draft">("all");
  const rows = ROWS.filter((r) => filter === "all" || r.status === filter || (filter === "changed" && r.status === "scheduled"));

  return (
    <div className="flex h-full">
      <aside className="w-[240px] shrink-0 overflow-y-auto border-r border-hair px-3 pt-6 pb-8">
        {GROUPS.map((g) => (
          <div key={g.title} className="mb-6">
            <div className="label mb-2 px-2.5">{g.title}</div>
            {g.items.map(([name, n]) => (
              <button
                key={name}
                className={cx(
                  "flex w-full items-center justify-between rounded-[9px] px-2.5 py-1.5 text-left text-[13px]",
                  name === "Blog" ? "bg-white/[0.07] text-ink" : "text-ink-3 hover:bg-white/[0.03] hover:text-ink-2",
                )}
              >
                {name}
                <span className="font-mono text-[10.5px] text-ink-4">{n}</span>
              </button>
            ))}
          </div>
        ))}
      </aside>

      <section className="min-w-0 flex-1 overflow-y-auto">
        <div className="px-10 pt-10 pb-20">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="eyebrow mb-3">Stories</div>
              <h1 className="text-[30px] font-medium tracking-[-0.02em] text-ink">Blog</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary" icon={<Upload size={13} />}>
                Import sheet
              </Button>
              <Link href="/content/blog">
                <Button variant="primary" icon={<Plus size={14} />}>
                  New post
                </Button>
              </Link>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-9 w-[320px] items-center gap-2 rounded-full border border-hair bg-panel px-3.5 text-[12.5px] text-ink-4">
              <Search size={14} /> Filter 64 posts
            </div>
            <div className="flex gap-1">
              {(["all", "changed", "draft"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cx("h-8 rounded-full px-3 text-[12px]", filter === f ? "bg-white text-black" : "text-ink-3 hover:text-ink")}
                >
                  {f === "all" ? "All" : f === "changed" ? "Not live yet" : "Drafts"}
                </button>
              ))}
            </div>
            <button className="ml-auto grid h-8 w-8 place-items-center rounded-full text-ink-3 hover:bg-white/5 hover:text-ink">
              <SlidersHorizontal size={15} />
            </button>
          </div>

          <div className="mt-5 overflow-hidden rounded-card border border-hair">
            <div className="grid grid-cols-[1fr_130px_170px_120px] border-b border-hair bg-panel px-4 py-2.5">
              {["Post", "Status", "Last change", ""].map((h) => (
                <div key={h} className="label">
                  {h}
                </div>
              ))}
            </div>
            {rows.map((r, i) => (
              <Link
                key={r.title}
                href="/content/blog"
                className={cx("grid grid-cols-[1fr_130px_170px_120px] items-center px-4 py-3 transition-colors hover:bg-white/[0.025]", i && "border-t border-hair")}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt="" className="h-10 w-14 shrink-0 rounded-[8px] object-cover" />
                  <div className="min-w-0">
                    <div className="truncate text-[13px] text-ink">{r.title}</div>
                    <div className="truncate text-[11.5px] text-ink-4">{r.sub}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[12px] text-ink-2">
                  <Dot tone={STATUS[r.status].tone} /> {STATUS[r.status].label}
                </div>
                <div className="flex items-center gap-2 text-[12px] text-ink-3">
                  <Avatar who={r.who} size={20} /> {r.when}
                </div>
                <div className="text-right">{r.issues ? <Tag tone="red">{r.issues} SEO</Tag> : null}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
