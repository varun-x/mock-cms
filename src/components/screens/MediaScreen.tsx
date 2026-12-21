"use client";

import * as React from "react";
import { Upload, Trash2, RefreshCw, Lock } from "lucide-react";
import { Button, PageTitle, Tag, cx } from "@/components/ui";

const FILES = [
  { f: "campus-campus.webp", img: "/img/campus.webp", size: "1920 × 1080", kb: 108, used: ["Home · Hero", "Page · About", "LP · /lp/phd"] },
  { f: "campus-library.webp", img: "/img/library.webp", size: "1920 × 1080", kb: 128, used: ["Blog · Inside the central library", "Data · School · Sciences"] },
  { f: "btech-iot-hero.webp", img: "/img/btech-iot.webp", size: "2400 × 1030", kb: 76, used: ["Data · Program · B.Tech CSE (IoT & AI)", "Blog · Why choose CU UP…"] },
  { f: "mba-hero.webp", img: "/img/mba.webp", size: "2400 × 1030", kb: 91, used: ["Data · Program · MBA"] },
  { f: "smart-classroom.webp", img: "/img/classroom.webp", size: "1600 × 900", kb: 88, used: [] },
  { f: "amphitheatre.webp", img: "/img/amphi.webp", size: "1600 × 900", kb: 80, used: ["Home · Moments"] },
  { f: "data-science-hero.webp", img: "/img/datasci.webp", size: "2400 × 1030", kb: 98, used: ["Data · Program · B.Sc. Data Science"] },
  { f: "overview-hero.webp", img: "/img/overview.webp", size: "1920 × 1080", kb: 157, used: ["Site · Route · /admissions/after-post-graduation"] },
];

export function MediaScreen() {
  const [sel, setSel] = React.useState(0);
  const f = FILES[sel];
  const inUse = f.used.length > 0;
  return (
    <div className="flex h-full">
      <div className="min-w-0 flex-1 overflow-y-auto">
        <div className="px-10 pt-10 pb-20">
          <PageTitle
            eyebrow="Media"
            title="Pictures and"
            accent="files"
            actions={
              <Button variant="primary" icon={<Upload size={13} />}>
                Upload
              </Button>
            }
          />
          <div className="mt-10 grid grid-cols-4 gap-4">
            {FILES.map((x, i) => (
              <button key={x.f} onClick={() => setSel(i)} className={cx("overflow-hidden rounded-card border text-left transition-colors", sel === i ? "border-ink" : "border-hair hover:border-edge")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.img} alt="" className="aspect-[4/3] w-full object-cover" />
                <div className="bg-panel px-3 py-2.5">
                  <div className="truncate text-[12px] text-ink">{x.f}</div>
                  <div className="mt-0.5 flex items-center justify-between text-[11px] text-ink-4">
                    {x.size}
                    {x.used.length ? <span>{x.used.length} in use</span> : <span className="text-amber">Unused</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <aside className="w-[340px] shrink-0 overflow-y-auto border-l border-hair bg-panel p-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={f.img} alt="" className="aspect-[4/3] w-full rounded-[12px] object-cover" />
        <div className="mt-4 text-[14px] text-ink">{f.f}</div>
        <div className="mt-1 text-[12px] text-ink-4">
          {f.size} · {f.kb} KB · WebP
        </div>
        <div className="label mt-6 mb-2">Used on</div>
        {inUse ? (
          <div className="space-y-1.5">
            {f.used.map((u) => (
              <div key={u} className="rounded-[10px] bg-raised px-3 py-2 text-[12px] text-ink-2">
                {u}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-[12px] text-ink-4">Not used anywhere.</div>
        )}
        <div className="mt-6 space-y-2">
          <Button variant="secondary" className="w-full" icon={<RefreshCw size={13} />}>
            Replace everywhere
          </Button>
          <Button variant="ghost" className="w-full" disabled={inUse} icon={inUse ? <Lock size={13} /> : <Trash2 size={13} />}>
            Delete
          </Button>
          {inUse && (
            <div className="pt-1 text-center text-[11.5px] leading-snug text-ink-4">
              In use on {f.used.length} {f.used.length > 1 ? "pages" : "page"}. Replace it, or remove it from {f.used.length > 1 ? "them" : "it"} first.
            </div>
          )}
        </div>
        {!inUse && (
          <div className="mt-6">
            <Tag tone="amber">Safe to delete</Tag>
          </div>
        )}
      </aside>
    </div>
  );
}
