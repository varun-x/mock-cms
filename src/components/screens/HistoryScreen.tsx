"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { Avatar, Button, PageTitle, Segmented, Tag, cx, type PersonKey } from "@/components/ui";

type Ev = { who: PersonKey; entry: string; field: string; from: string; to: string; when: string; day: string; published?: boolean };

const EVENTS: Ev[] = [
  { who: "neha", entry: "Blog · Why choose CU UP…", field: "Excerpt", from: "Industry labs, a curriculum that changes with the field, and placements from year two.", to: "Labs built with industry, a curriculum that moves with the field, and placements that start in the second year.", when: "19:58", day: "Today" },
  { who: "agent", entry: "Page · Ph.D. Admission", field: "intake", from: "January 2027", to: "July 2027", when: "19:41", day: "Today" },
  { who: "rohit", entry: "Data · Program · MBA", field: "fee_indian", from: "₹1,80,000", to: "₹1,95,000", when: "17:12", day: "Today", published: true },
  { who: "rohit", entry: "Home · Moments", field: "image_mobile", from: "kuldeep-web.webp", to: "kuldeep-mobile.webp", when: "14:05", day: "Today", published: true },
  { who: "varun", entry: "Site · Announcement Bar", field: "items › 2", from: "Admissions Open for Academic Session 2026-27.", to: "Admissions Open for Academic Session 2027-28.", when: "18:20", day: "Yesterday", published: true },
  { who: "neha", entry: "Data · School · Engineering", field: "hod_message › role", from: "Head of Department", to: "Dean", when: "11:47", day: "Yesterday", published: true },
];

export function HistoryScreen() {
  const [sel, setSel] = React.useState(0);
  const [who, setWho] = React.useState<"all" | "people" | "agent">("all");
  const [restored, setRestored] = React.useState<number[]>([]);
  const list = EVENTS.filter((e) => who === "all" || (who === "agent" ? e.who === "agent" : e.who !== "agent"));
  const e = list[Math.min(sel, list.length - 1)];
  const names: Record<PersonKey, string> = { neha: "Neha Verma", rohit: "Rohit Singh", varun: "Varun Bhardwaj", aryan: "Aryan Zutshi", agent: "Content agent" };
  const days = Array.from(new Set(list.map((x) => x.day)));

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-hair px-10 pt-10 pb-6">
        <PageTitle
          eyebrow="History"
          title="Every change,"
          accent="kept"
          sub="Who changed which field, and when. Compare any change and put the old value back."
          actions={
            <Segmented
              value={who}
              onChange={(v) => {
                setWho(v);
                setSel(0);
              }}
              options={[
                { value: "all", label: "Everyone" },
                { value: "people", label: "People" },
                { value: "agent", label: "Agent" },
              ]}
            />
          }
        />
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="w-[440px] shrink-0 overflow-y-auto border-r border-hair px-6 py-6">
          {days.map((d) => (
            <div key={d} className="mb-6">
              <div className="label mb-2">{d}</div>
              {list
                .filter((x) => x.day === d)
                .map((x) => {
                  const i = list.indexOf(x);
                  return (
                    <button
                      key={i}
                      onClick={() => setSel(i)}
                      className={cx("flex w-full gap-3 rounded-[14px] px-3 py-3 text-left", sel === i ? "bg-white/[0.06]" : "hover:bg-white/[0.025]")}
                    >
                      <Avatar who={x.who} size={26} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-[12.5px] text-ink">{x.entry}</span>
                          <span className="font-mono text-[10.5px] text-ink-4">{x.when}</span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-2 text-[11.5px] text-ink-4">
                          {x.field} {x.published ? <Tag tone="green">Published</Tag> : <Tag tone="amber">Draft</Tag>}
                        </div>
                      </div>
                    </button>
                  );
                })}
            </div>
          ))}
        </div>
        {e && (
          <div className="min-w-0 flex-1 overflow-y-auto px-10 py-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar who={e.who} size={32} />
                <div>
                  <div className="text-[14px] text-ink">{names[e.who]}</div>
                  <div className="text-[12px] text-ink-4">
                    {e.day}, {e.when} · {e.entry}
                  </div>
                </div>
              </div>
              {restored.includes(sel) ? (
                <Tag tone="green">Restored as a draft</Tag>
              ) : (
                <Button variant="secondary" icon={<RotateCcw size={13} />} onClick={() => setRestored((r) => [...r, sel])}>
                  Put the old value back
                </Button>
              )}
            </div>
            <div className="label mt-10 mb-3">{e.field}</div>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-hair bg-hair">
              <div className="bg-panel p-6">
                <div className="mb-3 text-[11px] text-ink-4">Before</div>
                <div className="text-[18px] leading-relaxed text-ink-3 line-through decoration-brand/60">{e.from}</div>
              </div>
              <div className="bg-panel p-6">
                <div className="mb-3 text-[11px] text-ink-4">After</div>
                <div className="text-[18px] leading-relaxed text-ink">{e.to}</div>
              </div>
            </div>
            <div className="mt-8 text-[12px] text-ink-4">
              {e.who === "agent" ? "Drafted by the content agent for Varun. Waiting for a publisher." : e.published ? "This change is live. Restoring saves the old value as a draft first." : "Not live yet."}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
