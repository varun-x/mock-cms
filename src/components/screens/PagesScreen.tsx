"use client";

import * as React from "react";
import { Eye, EyeOff, Monitor, Tablet, Smartphone, ChevronRight, GripVertical, ExternalLink } from "lucide-react";
import { Avatar, Button, Field, Input, Segmented, Switch, Tag, Textarea, cx } from "@/components/ui";
import { DeviceFrame, type Device } from "@/components/site/Site";
import { HOME_CONTENT, HOME_SECTIONS, HomePage, type HomeContent, type HomeSectionId } from "@/components/site/Home";

const TREE = [
  { name: "Home", path: "/", sections: 14, open: true },
  { name: "About us", path: "/about", sections: 9 },
  { name: "Academics", path: "/academics", sections: 7 },
  { name: "Admissions", path: "/admissions", sections: 11, children: ["After 12th", "After Graduation", "After Post Graduation", "Education Loan", "Scholarships"] },
  { name: "Programmes", path: "/programs", sections: 6 },
  { name: "Campus life", path: "/campus-life", sections: 8 },
  { name: "Placements", path: "/placements", sections: 10 },
  { name: "Research", path: "/research", sections: 6 },
];

export function PagesScreen() {
  const [device, setDevice] = React.useState<Device>("desktop");
  const [hidden, setHidden] = React.useState<Partial<Record<HomeSectionId, boolean>>>({ testimonials: true });
  const [selected, setSelected] = React.useState<HomeSectionId | null>("hero");
  const [hovered, setHovered] = React.useState<HomeSectionId | null>(null);
  const [content, setContent] = React.useState<HomeContent>(HOME_CONTENT);
  const [dirty, setDirty] = React.useState(false);
  const frame = React.useRef<HTMLDivElement>(null);

  const select = (id: HomeSectionId) => {
    setSelected(id);
    frame.current?.querySelector(`[data-section="${id}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const toggle = (id: HomeSectionId, v: boolean) => {
    setHidden((h) => ({ ...h, [id]: !v }));
    setDirty(true);
  };
  const meta = HOME_SECTIONS.find((s) => s.id === selected);
  const edit = (p: Partial<HomeContent>) => {
    setContent((c) => ({ ...c, ...p }));
    setDirty(true);
  };

  return (
    <div className="flex h-full">
      {/* Page tree + sections */}
      <aside className="flex w-[280px] shrink-0 flex-col border-r border-hair bg-page">
        <div className="px-5 pt-6 pb-4">
          <div className="eyebrow mb-2">Pages</div>
          <div className="text-[20px] font-medium text-ink">
            Section <span className="font-serif italic text-brand">map</span>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-2 pb-6">
          {TREE.map((p) => (
            <div key={p.name}>
              <button
                className={cx(
                  "flex w-full items-center gap-2 rounded-[10px] px-3 py-2 text-left text-[13px]",
                  p.open ? "bg-white/[0.06] text-ink" : "text-ink-2 hover:bg-white/[0.03]",
                )}
              >
                <ChevronRight size={13} className={cx("text-ink-4 transition-transform", p.open && "rotate-90")} />
                <span className="flex-1">{p.name}</span>
                <span className="font-mono text-[10.5px] text-ink-4">{p.sections}</span>
              </button>
              {p.open && (
                <div className="mt-1 mb-2 ml-5 border-l border-hair pl-2">
                  {HOME_SECTIONS.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => select(s.id)}
                      onMouseEnter={() => setHovered(s.id)}
                      onMouseLeave={() => setHovered(null)}
                      className={cx(
                        "group flex cursor-pointer items-center gap-2 rounded-[8px] py-1.5 pr-2 pl-1.5 text-[12.5px]",
                        selected === s.id ? "bg-brand/10 text-ink" : "text-ink-3 hover:bg-white/[0.03] hover:text-ink-2",
                        hidden[s.id] && "text-ink-4 line-through decoration-ink-4",
                      )}
                    >
                      <GripVertical size={12} className="text-ink-4 opacity-0 group-hover:opacity-100" />
                      <span className="flex-1">{s.name}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(s.id, !!hidden[s.id]);
                        }}
                        className={cx("grid h-5 w-5 place-items-center rounded", hidden[s.id] ? "text-brand" : "text-ink-4 opacity-0 group-hover:opacity-100")}
                        title={hidden[s.id] ? "Show" : "Hide"}
                      >
                        {hidden[s.id] ? <EyeOff size={12} /> : <Eye size={12} />}
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {p.children && (
                <div className="ml-5 border-l border-hair pl-2">
                  {p.children.map((c) => (
                    <div key={c} className="py-1 pl-3 text-[12px] text-ink-4">
                      {c}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </aside>

      {/* Page */}
      <section className="flex min-w-0 flex-1 flex-col bg-[#060606]">
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-hair px-4">
          <div className="text-[13px] text-ink">Home</div>
          <span className="font-mono text-[11.5px] text-ink-4">culko.in/</span>
          {dirty ? <Tag tone="amber">Unpublished changes</Tag> : <Tag tone="green">Live</Tag>}
          <div className="ml-auto flex items-center gap-2">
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
            <Button variant="secondary" icon={<ExternalLink size={13} />}>
              Open live
            </Button>
            <Button variant="primary" disabled={!dirty} onClick={() => setDirty(false)}>
              Publish page
            </Button>
          </div>
        </div>
        <div ref={frame} className="min-h-0 flex-1">
          <DeviceFrame device={device} rounded={device !== "desktop"}>
            <HomePage device={device} hidden={hidden} selected={selected} hovered={hovered} onSelect={select} onHover={setHovered} content={content} studio />
          </DeviceFrame>
        </div>
      </section>

      {/* Inspector */}
      <aside className="flex w-[340px] shrink-0 flex-col border-l border-hair bg-panel">
        {meta && (
          <>
            <div className="border-b border-hair px-4 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[14px] font-medium text-ink">{meta.name}</div>
                  <div className="mt-0.5 text-[11.5px] text-ink-4">
                    {meta.screen} · {meta.fields} fields
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11.5px] text-ink-3">{hidden[meta.id] ? "Hidden" : "Visible"}</span>
                  <Switch on={!hidden[meta.id]} onChange={(v) => toggle(meta.id, !v)} label="Visible" />
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5">
              {meta.id === "hero" ? (
                <>
                  <Field label="Heading" count={content.heroTitle.length + content.heroAccent.length + content.heroSub.length} max={70}>
                    <Input value={content.heroTitle} onChange={(e) => edit({ heroTitle: e.target.value })} />
                  </Field>
                  <Field label="Words in italic" hint="The site sets these in the serif italic.">
                    <Input value={content.heroAccent} onChange={(e) => edit({ heroAccent: e.target.value })} />
                  </Field>
                  <Field label="Second line">
                    <Input value={content.heroSub} onChange={(e) => edit({ heroSub: e.target.value })} />
                  </Field>
                  <div className="h-px bg-hair" />
                  <Field label="Countdown label" count={content.countdownLabel.length} max={60}>
                    <Textarea rows={2} value={content.countdownLabel} onChange={(e) => edit({ countdownLabel: e.target.value })} />
                  </Field>
                  <Field label="Countdown date">
                    <Input value={content.countdownDate} onChange={(e) => edit({ countdownDate: e.target.value })} />
                  </Field>
                  <div>
                    <div className="mb-1.5 text-[12px] font-medium text-ink-2">Background</div>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        ["Desktop", "/img/campus.webp", "1920 × 1080"],
                        ["Tablet", "/img/overview.webp", "1280 × 960"],
                        ["Phone", "/img/library.webp", "900 × 1600"],
                      ].map(([d, img, size]) => (
                        <div key={d}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={img} alt="" className={cx("w-full rounded-[8px] object-cover", d === "Phone" ? "aspect-[9/12]" : "aspect-[9/12]")} />
                          <div className="mt-1 text-[10.5px] text-ink-3">{d}</div>
                          <div className="font-mono text-[10px] text-ink-4">{size}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[14px] border border-hair bg-raised p-3">
                    <div className="flex gap-2">
                      <Avatar who="rohit" size={20} />
                      <div className="text-[12px] leading-snug text-ink-2">
                        <span className="text-ink">Rohit</span> <span className="text-ink-4">2h</span>
                        <div className="mt-0.5">Countdown date is wrong on phones. It still says March.</div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="text-[12.5px] leading-relaxed text-ink-3">
                    Edit this section on its own screen, or switch it off here. Hiding a section removes it from the page on the next publish. Nothing is deleted.
                  </div>
                  <Button variant="secondary">Open {meta.screen}</Button>
                  <div className="rounded-[14px] border border-hair">
                    {["Heading", "Cards", "Pictures", "Links"].map((f, i) => (
                      <div key={f} className={cx("flex items-center justify-between px-3 py-2.5 text-[12.5px]", i && "border-t border-hair")}>
                        <span className="text-ink-2">{f}</span>
                        <Tag tone="green">Valid</Tag>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
