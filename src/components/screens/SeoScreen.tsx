"use client";

import * as React from "react";
import { Check, CircleX, AlertTriangle, Plus, ArrowRight, Play } from "lucide-react";
import { Button, Card, CardHead, PageTitle, Segmented, Switch, Tag, cx, inputClass } from "@/components/ui";

type Issue = { level: "error" | "warn"; page: string; check: string; plain: string; fix: string };

const ISSUES: Issue[] = [
  { level: "error", page: "/blog/why-choose-cu-up-for-btech-cse-iot-and-ai", check: "Broken link", plain: "A link goes to /admisions, which does not exist.", fix: "Change to /admissions" },
  { level: "error", page: "/academics/teaching-practices", check: "Canonical address", plain: "Points to the old domain, so Google may ignore this page.", fix: "Set to culko.in/academics/teaching-practices" },
  { level: "warn", page: "/programs/sciences/b-sc-hons-microbiology", check: "Description", plain: "214 characters. Google shows about 155.", fix: "Use the suggested 148-character version" },
  { level: "warn", page: "/campus-life/events", check: "Alt text", plain: "6 pictures have no description.", fix: "Add descriptions from the file names" },
  { level: "warn", page: "/admissions/scholarships", check: "Headings", plain: "Jumps from the title straight to a sub-heading.", fix: "Promote 'Merit scholarships' to a heading" },
];

const REDIRECTS = [
  { from: "/admission", to: "/admissions", hits: 1284, auto: false },
  { from: "/programs/b-tech-cse-ai", to: "/programs/engineering/b-tech-cse-iot-and-ai", hits: 412, auto: true },
  { from: "/phd", to: "/admissions/after-post-graduation", hits: 233, auto: false },
  { from: "/blog/hostel-life-2025", to: "/blog/life-at-the-lucknow-campus", hits: 87, auto: true },
];

const ROBOTS = `User-agent: *
Allow: /

Disallow: /lp/
Disallow: /search

Sitemap: https://www.culko.in/sitemap.xml`;

export function SeoScreen() {
  const [tab, setTab] = React.useState<"audit" | "redirects" | "crawl">("audit");
  const [fixed, setFixed] = React.useState<number[]>([]);
  const [robots, setRobots] = React.useState(ROBOTS);
  const robotsBad = /Disallow:\s*\/\s*$/m.test(robots);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-[1240px] px-10 pt-10 pb-20">
        <PageTitle
          eyebrow="Search"
          title="Ready for"
          accent="Google"
          sub="Every page is checked before it goes live. Serious problems stop the publish."
          actions={
            <Segmented
              value={tab}
              onChange={setTab}
              options={[
                { value: "audit", label: "Audit" },
                { value: "redirects", label: "Redirects" },
                { value: "crawl", label: "Robots & sitemap" },
              ]}
            />
          }
        />

        {tab === "audit" && (
          <>
            <div className="mt-10 grid grid-cols-4 gap-px overflow-hidden rounded-card border border-hair bg-hair">
              {[
                ["372", "pages checked", "Today, 06:00"],
                ["2", "serious", "Stop publishing"],
                ["3", "to improve", "Do not block"],
                ["18.2k", "clicks from Google", "Last 7 days"],
              ].map(([n, l, s], i) => (
                <div key={l} className="bg-panel px-5 py-5">
                  <div className={cx("text-[30px] font-medium tracking-tight tabular-nums", i === 1 ? "text-brand" : i === 2 ? "text-amber" : "text-ink")}>{n}</div>
                  <div className="mt-1 text-[12.5px] text-ink-2">{l}</div>
                  <div className="text-[11.5px] text-ink-4">{s}</div>
                </div>
              ))}
            </div>
            <Card className="mt-6">
              <CardHead
                title="Issues"
                right={
                  <Button size="sm" variant="secondary" icon={<Play size={11} />}>
                    Run again
                  </Button>
                }
              />
              {ISSUES.map((it, i) => (
                <div key={it.page} className={cx("flex items-start gap-4 px-5 py-4", i && "border-t border-hair")}>
                  {fixed.includes(i) ? (
                    <Check size={15} className="mt-0.5 shrink-0 text-ok" />
                  ) : it.level === "error" ? (
                    <CircleX size={15} className="mt-0.5 shrink-0 text-brand" />
                  ) : (
                    <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] text-ink">{it.check}</span>
                      <span className="truncate font-mono text-[11px] text-ink-4">{it.page}</span>
                    </div>
                    <div className="mt-0.5 text-[12.5px] text-ink-3">{it.plain}</div>
                  </div>
                  {fixed.includes(i) ? (
                    <Tag tone="green">Draft saved</Tag>
                  ) : (
                    <Button size="sm" variant="ghost" onClick={() => setFixed((f) => [...f, i])}>
                      {it.fix}
                    </Button>
                  )}
                </div>
              ))}
            </Card>
          </>
        )}

        {tab === "redirects" && (
          <Card className="mt-10">
            <CardHead
              title="Redirect rules"
              right={
                <Button size="sm" variant="primary" icon={<Plus size={12} />}>
                  Add rule
                </Button>
              }
            />
            <div className="grid grid-cols-[1fr_24px_1fr_110px_130px] gap-3 border-b border-hair px-5 py-2.5">
              {["Old address", "", "New address", "Visits · 30 d", ""].map((h, i) => (
                <div key={i} className="label">
                  {h}
                </div>
              ))}
            </div>
            {REDIRECTS.map((r, i) => (
              <div key={r.from} className={cx("grid grid-cols-[1fr_24px_1fr_110px_130px] items-center gap-3 px-5 py-3.5", i && "border-t border-hair")}>
                <span className="truncate font-mono text-[12px] text-ink-2">{r.from}</span>
                <ArrowRight size={13} className="text-ink-4" />
                <span className="truncate font-mono text-[12px] text-ink">{r.to}</span>
                <span className="text-[12px] text-ink-3 tabular-nums">{r.hits.toLocaleString("en-IN")}</span>
                <span className="text-right">{r.auto ? <Tag tone="amber">Suggested on rename</Tag> : <Tag>Manual</Tag>}</span>
              </div>
            ))}
            <div className="border-t border-hair px-5 py-3 text-[11.5px] text-ink-4">Rules go live in seconds. No rebuild.</div>
          </Card>
        )}

        {tab === "crawl" && (
          <div className="mt-10 grid grid-cols-2 gap-5">
            <Card>
              <CardHead title="robots.txt" right={robotsBad ? <Tag tone="red">Blocks the whole site</Tag> : <Tag tone="green">Valid</Tag>} />
              <div className="p-4">
                <textarea value={robots} onChange={(e) => setRobots(e.target.value)} rows={11} spellCheck={false} className={cx(inputClass, "resize-none py-3 font-mono text-[12px] leading-[1.8]")} />
                <div className="mt-3 flex justify-end">
                  <Button variant="primary" disabled={robotsBad}>
                    Save
                  </Button>
                </div>
              </div>
            </Card>
            <Card>
              <CardHead title="Sitemap" right={<span className="text-[11.5px] text-ink-4">364 of 372 pages</span>} />
              {[
                ["/", true],
                ["/admissions", true],
                ["/admissions/after-post-graduation", true],
                ["/lp/phd", false],
                ["/lp/applied-sciences/bsc-biotechnology", false],
                ["/blog", true],
                ["/anti-ragging-policy", true],
              ].map(([p, on], i) => (
                <div key={p as string} className={cx("flex items-center justify-between px-4 py-2.5", i && "border-t border-hair")}>
                  <span className="font-mono text-[12px] text-ink-2">{p as string}</span>
                  <Switch on={on as boolean} onChange={() => {}} label="In sitemap" />
                </div>
              ))}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
