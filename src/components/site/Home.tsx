"use client";

import * as React from "react";
import { EyeOff } from "lucide-react";
import { cx } from "@/components/ui";
import { Device, RedPill, SiteFooter, SiteNav, SiteTicker } from "./Site";

export type HomeSectionId =
  | "hero"
  | "ticker"
  | "why"
  | "programmes"
  | "placements"
  | "moments"
  | "testimonials"
  | "faq";

export const HOME_SECTIONS: { id: HomeSectionId; name: string; screen: string; fields: number }[] = [
  { id: "hero", name: "Hero", screen: "Home · Hero", fields: 9 },
  { id: "ticker", name: "Ticker", screen: "Site · Ticker", fields: 3 },
  { id: "why", name: "Why choose CU", screen: "Home · Why Choose CU", fields: 18 },
  { id: "programmes", name: "Programmes", screen: "Home · Programs", fields: 12 },
  { id: "placements", name: "Placements", screen: "Home · Placement", fields: 15 },
  { id: "moments", name: "Moments", screen: "Home · Moments", fields: 8 },
  { id: "testimonials", name: "Testimonials", screen: "Home · Testimonials", fields: 10 },
  { id: "faq", name: "FAQ", screen: "Home · FAQ", fields: 24 },
];

export type HomeContent = {
  heroTitle: string;
  heroAccent: string;
  heroSub: string;
  countdownLabel: string;
  countdownDate: string;
};

export const HOME_CONTENT: HomeContent = {
  heroTitle: "India's First",
  heroAccent: "AI-Augmented",
  heroSub: "Multidisciplinary University",
  countdownLabel: "Application window for CUCET (Phase-I) closes on",
  countdownDate: "31st May 2027",
};

export function HomePage({
  device,
  hidden = {},
  selected,
  hovered,
  onSelect,
  onHover,
  content = HOME_CONTENT,
  studio = false,
}: {
  device: Device;
  hidden?: Partial<Record<HomeSectionId, boolean>>;
  selected?: HomeSectionId | null;
  hovered?: HomeSectionId | null;
  onSelect?: (id: HomeSectionId) => void;
  onHover?: (id: HomeSectionId | null) => void;
  content?: HomeContent;
  studio?: boolean;
}) {
  const phone = device === "phone";
  const pad = phone ? "px-5" : device === "tablet" ? "px-10" : "px-16";

  const wrap = (id: HomeSectionId, children: React.ReactNode) => {
    const meta = HOME_SECTIONS.find((s) => s.id === id)!;
    if (hidden[id]) {
      if (!studio) return null;
      return (
        <div
          key={id}
          onClick={() => onSelect?.(id)}
          className={cx(
            "flex cursor-pointer items-center justify-center gap-2 border-y border-dashed border-white/15 py-5 text-[13px] text-white/40",
            selected === id && "bg-brand/10 text-white/70",
          )}
          style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 10px, rgba(255,255,255,.025) 10px 20px)" }}
        >
          <EyeOff size={14} /> {meta.name} is hidden
        </div>
      );
    }
    const on = selected === id || hovered === id;
    return (
      <div
        key={id}
        data-section={id}
        onClick={studio ? () => onSelect?.(id) : undefined}
        onMouseEnter={studio ? () => onHover?.(id) : undefined}
        onMouseLeave={studio ? () => onHover?.(null) : undefined}
        className={cx("relative", studio && "cursor-pointer")}
      >
        {children}
        {studio && (
          <div
            className={cx(
              "pointer-events-none absolute inset-0 z-20 transition-all duration-200",
              selected === id ? "ring-[3px] ring-brand ring-inset" : on ? "ring-2 ring-white/40 ring-inset" : "",
            )}
          >
            {on && (
              <span className={cx("absolute top-3 left-3 rounded-[6px] px-2 py-1 text-[13px] font-medium text-white", selected === id ? "bg-brand" : "bg-black/80")}>
                {meta.screen}
              </span>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-black font-sans text-white">
      <SiteNav device={device} announcement="Ph.D. Admissions Open for Session January 2027." />

      {wrap("hero", <>
        <div className={cx("relative overflow-hidden", phone ? "h-[620px]" : "h-[680px]")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/campus.webp" alt="" className="absolute inset-0 h-full w-full object-cover grayscale-[35%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
          <div className={cx("relative flex h-full flex-col justify-end pb-16", pad, phone ? "items-start" : "items-center text-center")}>
            <h1 className={cx("font-serif leading-[1.08]", phone ? "text-[38px]" : "text-[64px]")}>
              {content.heroTitle} <span className="italic">{content.heroAccent}</span>
              <br />
              {content.heroSub}
            </h1>
            <p className={cx("mt-5 max-w-[720px] text-white/75", phone ? "text-[14px]" : "text-[16px]")}>
              In an era propelled by artificial intelligence, Chandigarh University, Uttar Pradesh has embraced customised learning pathways and real-world simulations.
            </p>
            <div className={cx("mt-8 flex items-center gap-5", phone && "flex-col items-start")}>
              <div className="rounded-[14px] border border-white/15 bg-black/50 px-5 py-3 text-left backdrop-blur">
                <div className="text-[11px] text-white/60">{content.countdownLabel}</div>
                <div className="font-serif text-[22px] text-white">{content.countdownDate}</div>
              </div>
              <RedPill>Apply now</RedPill>
            </div>
          </div>
        </div>
      </>)}

      {wrap("ticker", <>
        <SiteTicker />
      </>)}

      {wrap("why", <>
        <div className={cx(pad, phone ? "py-14" : "py-24")}>
          <div className="text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">Why CU</div>
          <h2 className={cx("mt-3", phone ? "text-[28px]" : "text-[44px]")}>
            Why choose Chandigarh University, <span className="font-serif italic">Uttar Pradesh?</span>
          </h2>
          <div className={cx("mt-10 grid gap-5", phone ? "grid-cols-1" : device === "tablet" ? "grid-cols-2" : "grid-cols-4")}>
            {[
              ["01", "AI mentors", "Mentorship by AI experts from top tech companies."],
              ["02", "Fluid learning", "Pick subjects across schools, not just your own."],
              ["03", "Centres of excellence", "Research in blockchain, neurotech and genetics."],
              ["04", "Placements", "Elite recruiters from the second year."],
            ].slice(0, phone ? 2 : 4).map(([n, t, d]) => (
              <div key={n} className="flex h-[240px] flex-col justify-between rounded-[24px] border border-white/10 bg-[#0d0d0d] p-6">
                <span className="font-serif text-[30px] text-brand italic">{n}</span>
                <div>
                  <div className="text-[20px] font-medium">{t}</div>
                  <div className="mt-2 text-[13.5px] text-white/60">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>)}

      {wrap("programmes", <>
        <div className={cx(pad, "pb-24")}>
          <div className="flex items-end justify-between">
            <h2 className={phone ? "text-[28px]" : "text-[44px]"}>
              Our <span className="font-serif italic">programmes</span>
            </h2>
            {!phone && <span className="text-[13px] text-white/60 underline decoration-brand underline-offset-8">View all 120+</span>}
          </div>
          <div className={cx("mt-8 grid gap-5", phone ? "grid-cols-1" : "grid-cols-3")}>
            {[
              ["/img/btech-iot.webp", "B.Tech CSE (IoT & AI)", "Engineering"],
              ["/img/mba.webp", "MBA (Data Science & AI)", "Business"],
              ["/img/datasci.webp", "B.Sc. Data Science", "Sciences"],
            ].slice(0, phone ? 1 : 3).map(([img, t, s]) => (
              <div key={t} className="overflow-hidden rounded-[24px] border border-white/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <div className="text-[11px] font-semibold tracking-[0.14em] text-brand uppercase">{s}</div>
                  <div className="mt-1.5 text-[18px]">{t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>)}

      {wrap("placements", <>
        <div className={cx("border-y border-white/10 bg-[#0a0a0a]", pad, phone ? "py-14" : "py-20")}>
          <h2 className={phone ? "text-[28px]" : "text-[44px]"}>
            Placements that <span className="font-serif italic">speak</span>
          </h2>
          <div className={cx("mt-10 grid gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10", phone ? "grid-cols-2" : "grid-cols-4")}>
            {[
              ["1,200+", "Recruiters"],
              ["₹1.7 Cr", "Highest package"],
              ["10,000+", "Offers in 2025"],
              ["94%", "Placed"],
            ].map(([n, l]) => (
              <div key={l} className="bg-black p-6">
                <div className={cx("font-serif", phone ? "text-[30px]" : "text-[44px]")}>{n}</div>
                <div className="mt-1 text-[13px] text-white/60">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </>)}

      {wrap("moments", <>
        <div className={cx(pad, phone ? "py-14" : "py-24")}>
          <div className="text-[11px] font-semibold tracking-[0.16em] text-brand uppercase">Moments</div>
          <div className={cx("mt-6 grid items-center gap-10", phone ? "grid-cols-1" : "grid-cols-2")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/amphi.webp" alt="" className="aspect-[4/3] w-full rounded-[24px] object-cover" />
            <div>
              <h3 className={phone ? "text-[24px]" : "text-[34px]"}>
                Kuldeep Yadav joins <span className="font-serif italic">CU Uttar Pradesh</span>
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">
                The international cricketer begins his higher education journey and launches the CU Sports Scholarship.
              </p>
            </div>
          </div>
        </div>
      </>)}

      {wrap("testimonials", <>
        <div className={cx(pad, "pb-24")}>
          <h2 className={phone ? "text-[28px]" : "text-[44px]"}>
            In their <span className="font-serif italic">words</span>
          </h2>
          <div className={cx("mt-8 grid gap-5", phone ? "grid-cols-1" : "grid-cols-3")}>
            {[1, 2, 3].slice(0, phone ? 1 : 3).map((i) => (
              <div key={i} className="rounded-[24px] border border-white/10 bg-[#0d0d0d] p-6">
                <p className="font-serif text-[18px] leading-snug italic">“The labs stay open late, and someone is always building something.”</p>
                <div className="mt-6 flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/img/face${i}.webp`} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <div className="text-[13px]">
                    Student, B.Tech CSE
                    <div className="text-white/50">Batch of 2027</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>)}

      {wrap("faq", <>
        <div className={cx(pad, "pb-24")}>
          <h2 className={phone ? "text-[28px]" : "text-[44px]"}>
            Frequently asked <span className="font-serif italic">questions</span>
          </h2>
          <div className="mt-8 space-y-3">
            {["Is the university approved by UGC?", "What is the admission process?", "Are scholarships available?"].map((q) => (
              <div key={q} className="flex items-center justify-between rounded-[20px] border border-white/10 px-6 py-5 text-[16px] text-white/80">
                {q} <span className="text-[22px] text-white/50">+</span>
              </div>
            ))}
          </div>
        </div>
      </>)}

      <SiteFooter device={device} />
    </div>
  );
}
