"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Search, Link2Off, CalendarX, ImageOff } from "lucide-react";
import { Avatar, Button, Card, CardHead, Dot, Kbd, PageTitle, Sparkline, Status, Tag, cx, type PersonKey } from "@/components/ui";
import { useStudio } from "@/components/shell/StudioShell";
import { DeviceFrame } from "@/components/site/Site";
import { HomePage } from "@/components/site/Home";

type FeedItem = { who?: PersonKey; kind: "edit" | "deploy" | "visit" | "form" | "monitor"; text: string; meta: string };

const FEED: FeedItem[] = [
  { kind: "form", text: "Form submitted · B.Tech CSE (IoT & AI)", meta: "Lucknow · from blog post" },
  { who: "neha", kind: "edit", text: "Neha edited Blog · Why choose CU UP…", meta: "Excerpt, Programmes" },
  { kind: "visit", text: "38 people on /admissions/after-post-graduation", meta: "Most from Google" },
  { kind: "deploy", text: "Build 1481 is live", meta: "3 pages · 14 s" },
  { who: "agent", kind: "edit", text: "Agent drafted 4 changes for Ph.D. intake", meta: "Waiting for Varun" },
  { kind: "form", text: "Form submitted · Ph.D. Computer Science", meta: "Kanpur · /lp/phd" },
  { kind: "monitor", text: "Broken link found on /academics", meta: "Link to /teaching-practice" },
  { who: "rohit", kind: "edit", text: "Rohit published Data · Program · MBA", meta: "Fees" },
];

const VISITS = [120, 132, 128, 160, 190, 176, 210, 236, 224, 251, 240, 268, 290, 276, 302, 318, 296, 340, 362, 351, 388, 402, 395, 420];

export function Overview() {
  const { setPaletteOpen, setAgentOpen } = useStudio();
  const [feed, setFeed] = React.useState(FEED.slice(0, 6).map((f, i) => ({ ...f, id: 100 - i })));
  const [live, setLive] = React.useState(214);
  const tick = React.useRef(0);

  React.useEffect(() => {
    const t = setInterval(() => {
      tick.current += 1;
      setFeed((f) => [{ ...FEED[(tick.current + 5) % FEED.length], id: 100 + tick.current }, ...f].slice(0, 7));
      setLive((n) => n + ((tick.current % 3) - 1) * 3);
    }, 3200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-[1360px] px-10 pt-10 pb-20">
        <PageTitle
          eyebrow="Monday, 21 December"
          title="Good evening,"
          accent="Varun"
          actions={
            <>
              <button
                onClick={() => setPaletteOpen(true)}
                className="flex h-9 w-[300px] items-center gap-2.5 rounded-full border border-hair bg-panel px-3.5 text-[12.5px] text-ink-4 hover:border-edge"
              >
                <Search size={14} /> Search the CMS
                <span className="ml-auto flex gap-1">
                  <Kbd>Ctrl</Kbd>
                  <Kbd>K</Kbd>
                </span>
              </button>
              <Link href="/content/blog">
                <Button variant="primary">New post</Button>
              </Link>
            </>
          }
        />

        <div className="mt-10 grid grid-cols-12 gap-5">
          {/* Live site */}
          <Card className="col-span-8 overflow-hidden">
            <CardHead
              title="Live site"
              right={
                <span className="flex items-center gap-4">
                  <Status tone="live">
                    <span className="tabular-nums text-ink">{live}</span> on the site now
                  </Status>
                  <a href="https://www.culko.in" target="_blank" className="inline-flex items-center gap-1 text-[12px] text-ink-3 hover:text-ink">
                    culko.in <ArrowUpRight size={12} />
                  </a>
                </span>
              }
            />
            <div className="grid grid-cols-[1fr_260px]">
              <div className="relative h-[360px] border-r border-hair bg-[#050505]">
                <DeviceFrame device="desktop" rounded={false}>
                  <HomePage device="desktop" />
                </DeviceFrame>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-panel to-transparent" />
              </div>
              <div className="flex flex-col">
                <div className="border-b border-hair p-4">
                  <div className="label">Last deploy</div>
                  <div className="mt-2 flex items-center gap-2 text-[13px] text-ink">
                    Build 1481 <Tag tone="green">Live</Tag>
                  </div>
                  <div className="mt-1 text-[12px] text-ink-3">18 min ago · Neha · 3 pages</div>
                </div>
                <div className="border-b border-hair p-4">
                  <div className="label">Visits today</div>
                  <div className="mt-2 text-[24px] font-medium tracking-tight text-ink tabular-nums">6,482</div>
                  <div className="mt-2">
                    <Sparkline data={VISITS} height={40} />
                  </div>
                </div>
                <div className="grid flex-1 grid-cols-2">
                  <div className="border-r border-hair p-4">
                    <div className="label">Uptime</div>
                    <div className="mt-2 text-[18px] text-ink tabular-nums">99.98%</div>
                  </div>
                  <div className="p-4">
                    <div className="label">Speed</div>
                    <div className="mt-2 text-[18px] text-ink tabular-nums">1.4 s</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Waiting for you */}
          <Card className="col-span-4">
            <CardHead title="Waiting for you" right={<span className="text-[11.5px] text-ink-4">4</span>} />
            <div>
              {[
                { who: "agent" as PersonKey, t: "4 drafts · Ph.D. intake to July 2027", m: "From the agent", a: "Review", onClick: () => setAgentOpen(true) },
                { who: "neha" as PersonKey, t: "Blog · Why choose CU UP for B.Tech…", m: "Ready to publish · 1 SEO error", a: "Open", href: "/content/blog" },
                { who: "rohit" as PersonKey, t: "Comment on Home · Hero", m: "“Countdown date is wrong on phones”", a: "Reply", href: "/pages" },
                { who: "varun" as PersonKey, t: "Scheduled · Fees page", m: "Tomorrow, 09:00", a: "Edit", href: "/deploys" },
              ].map((r, i) => (
                <div key={i} className={cx("flex items-center gap-3 px-4 py-3.5", i && "border-t border-hair")}>
                  <Avatar who={r.who} size={26} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[12.5px] text-ink">{r.t}</div>
                    <div className="truncate text-[11.5px] text-ink-4">{r.m}</div>
                  </div>
                  {r.href ? (
                    <Link href={r.href}>
                      <Button size="sm" variant="secondary">
                        {r.a}
                      </Button>
                    </Link>
                  ) : (
                    <Button size="sm" variant="secondary" onClick={r.onClick}>
                      {r.a}
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Stat strip */}
          <div className="col-span-12 grid grid-cols-4 gap-px overflow-hidden rounded-card border border-hair bg-hair">
            {[
              { k: "Search clicks · 7 days", v: "18.2k", d: "+12%", up: true },
              { k: "Leads from the site · today", v: "146", d: "+9", up: true },
              { k: "Pages with search issues", v: "7", d: "−3", up: true },
              { k: "Published this week", v: "23", d: "4 people", up: undefined },
            ].map((s) => (
              <div key={s.k} className="bg-panel px-5 py-4">
                <div className="label">{s.k}</div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-[26px] font-medium tracking-tight text-ink tabular-nums">{s.v}</span>
                  <span className={cx("text-[12px]", s.up ? "text-[#4fd1a0]" : "text-ink-4")}>{s.d}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Live feed */}
          <Card className="col-span-7">
            <CardHead
              title={
                <span className="flex items-center gap-2">
                  <Dot tone="live" className="pulse" /> Live feed
                </span>
              }
              right={<span className="text-[11.5px] text-ink-4">Edits, deploys, visitors, forms</span>}
            />
            <div className="h-[372px] overflow-hidden">
              <AnimatePresence initial={false}>
                {feed.map((f, i) => (
                  <motion.div
                    key={f.id}
                    layout
                    initial={{ opacity: 0, y: -14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center gap-3 border-b border-hair px-4 py-3"
                  >
                    {f.who ? (
                      <Avatar who={f.who} size={24} />
                    ) : (
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-well">
                        <Dot tone={f.kind === "monitor" ? "error" : f.kind === "deploy" ? "live" : f.kind === "form" ? "draft" : "idle"} />
                      </span>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[12.5px] text-ink">{f.text}</div>
                      <div className="truncate text-[11.5px] text-ink-4">{f.meta}</div>
                    </div>
                    <span className="font-mono text-[10.5px] text-ink-4">{i === 0 ? "now" : `${i * 2}m`}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </Card>

          {/* Monitors */}
          <Card className="col-span-5">
            <CardHead title="Monitors" right={<span className="text-[11.5px] text-ink-4">Checked 06:00 today</span>} />
            <div>
              {[
                { icon: Link2Off, t: "Broken links", n: 3, d: "/academics, /blog/hostel-life, /news/convocation", tone: "red" as const },
                { icon: CalendarX, t: "Past events still showing", n: 2, d: "Convocation 2026, Diwali Utsav", tone: "amber" as const },
                { icon: ImageOff, t: "Pictures without alt text", n: 11, d: "Mostly in Data · School", tone: "amber" as const },
                { icon: Search, t: "Pages Google could not index", n: 0, d: "All 372 pages indexed", tone: "green" as const },
              ].map((m, i) => (
                <div key={m.t} className={cx("flex items-center gap-3 px-4 py-4", i && "border-t border-hair")}>
                  <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-well text-ink-3">
                    <m.icon size={15} strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[12.5px] text-ink">{m.t}</div>
                    <div className="truncate text-[11.5px] text-ink-4">{m.d}</div>
                  </div>
                  <Tag tone={m.tone}>{m.n}</Tag>
                </div>
              ))}
              <div className="border-t border-hair px-4 py-3 text-[11.5px] text-ink-4">Weekly report goes to 3 people on Monday.</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
