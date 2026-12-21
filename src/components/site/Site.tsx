"use client";

import * as React from "react";
import { Menu, Search, ChevronDown } from "lucide-react";
import { cx } from "@/components/ui";

export type Device = "desktop" | "tablet" | "phone";
export const DEVICE_WIDTH: Record<Device, number> = { desktop: 1280, tablet: 820, phone: 390 };

/* Renders children at the device's real width and scales the whole page down
   to fit the pane, the way the live site would look on that screen. */
export function DeviceFrame({
  device,
  children,
  className,
  rounded = true,
}: {
  device: Device;
  children: React.ReactNode;
  className?: string;
  rounded?: boolean;
}) {
  const outer = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(0.6);
  const width = DEVICE_WIDTH[device];

  React.useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const fit = () => {
      const pad = device === "desktop" ? 0 : 48;
      setScale(Math.min(1, (el.clientWidth - pad) / width));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width, device]);

  return (
    <div ref={outer} className={cx("relative h-full w-full overflow-hidden", className)}>
      <div className="absolute inset-0 overflow-y-auto overflow-x-hidden">
        <div className={cx("mx-auto", device !== "desktop" && "py-6")} style={{ width: width * scale }}>
          <div
            className={cx(
              "origin-top-left overflow-hidden bg-black",
              rounded && "rounded-[14px] ring-1 ring-hair",
              device === "phone" && "rounded-[28px]",
            )}
            style={{ width, transform: `scale(${scale})`, marginBottom: `calc((${scale} - 1) * var(--h, 0px))` }}
          >
            <ScaledHeight scale={scale}>{children}</ScaledHeight>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Keeps the scroll height right after the CSS scale. */
function ScaledHeight({ scale, children }: { scale: number; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const parent = el.parentElement as HTMLElement;
    const set = () => parent.style.setProperty("--h", `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, [scale]);
  return <div ref={ref}>{children}</div>;
}

export function SiteLogo({ small }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span className={cx("grid place-items-center bg-brand font-black text-white", small ? "h-8 w-8 text-[12px]" : "h-10 w-10 text-[14px]")}>
        CU
      </span>
      <span className="leading-none">
        <span className={cx("block font-black tracking-tight text-white uppercase", small ? "text-[13px]" : "text-[17px]")} style={{ fontStretch: "condensed" }}>
          Chandigarh
        </span>
        <span className={cx("block font-black tracking-tight text-white uppercase", small ? "text-[13px]" : "text-[17px]")}>
          University
        </span>
        <span className="mt-0.5 block border-t border-white/60 pt-0.5 text-[6.5px] font-bold tracking-[0.06em] text-white uppercase">
          Uttar Pradesh
        </span>
      </span>
    </div>
  );
}

const TOP = ["Placements", "Campuses", "International", "News", "Blog", "Contact us"];
const MAIN = ["About us", "AI features", "Academics", "Programs", "Admissions", "Campus life", "Research & innovation"];

export function SiteNav({ device, announcement }: { device: Device; announcement: string }) {
  if (device === "phone") {
    return (
      <div className="bg-black">
        <div className="flex items-center justify-center gap-2 bg-[#0d0d0d] px-4 py-2 text-[10px] text-white/80">
          <span className="truncate">{announcement}</span>
          <span className="rounded-[3px] bg-brand px-1.5 py-0.5 text-[8.5px] font-bold text-white">APPLY NOW</span>
        </div>
        <div className="flex items-center justify-between px-4 py-3">
          <SiteLogo small />
          <div className="flex items-center gap-3 text-white">
            <Search size={18} />
            <Menu size={20} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="border-b border-white/10 bg-black">
      <div className="flex items-center justify-between px-16 py-2.5 text-[11px] text-white/80">
        <div className="flex items-center gap-3">
          <span className="text-white/50">‹</span>
          <span>{announcement}</span>
          <span className="rounded-[4px] bg-brand px-2 py-0.5 text-[9.5px] font-bold text-white">APPLY NOW</span>
          <span className="text-white/50">›</span>
        </div>
        <div className="flex items-center gap-4 text-[10.5px]">
          <span>Whatsapp</span>
          <span>Call Us</span>
        </div>
      </div>
      <div className="flex items-center justify-between px-16 pt-2 pb-4">
        <SiteLogo />
        <div className="flex flex-col items-end gap-3">
          <div className="flex items-center gap-7 text-[11.5px] font-semibold tracking-wide text-white uppercase">
            {(device === "tablet" ? TOP.slice(0, 4) : TOP).map((t) => (
              <span key={t}>{t}</span>
            ))}
            <Search size={15} />
          </div>
          {device === "desktop" && (
            <div className="flex items-center gap-6 border-t border-white/20 pt-3 text-[11px] font-semibold tracking-wide text-white uppercase">
              {MAIN.map((t) => (
                <span key={t} className="inline-flex items-center gap-1">
                  {t} <ChevronDown size={11} className="text-white/60" />
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SiteTicker() {
  const items = [
    "Admissions Open for Academic Session 2027-28.",
    "Get upto 100% Scholarship. Admission Open.",
    "Ph.D. Admissions Open for Session Jan 2027.",
  ];
  return (
    <div className="overflow-hidden border-t border-white/10 bg-black py-3">
      <div className="flex w-max gap-10 text-[15px] font-medium whitespace-nowrap text-white" style={{ animation: "ticker 40s linear infinite" }}>
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            {t} <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function SiteFooter({ device }: { device: Device }) {
  return (
    <div className={cx("border-t border-white/10 bg-black text-white/60", device === "phone" ? "px-5 py-8" : "px-16 py-12")}>
      <div className={cx("flex gap-10", device === "phone" ? "flex-col" : "items-start justify-between")}>
        <SiteLogo small={device === "phone"} />
        <div className={cx("grid gap-8 text-[12px]", device === "phone" ? "grid-cols-2" : "grid-cols-4")}>
          {[
            ["Admissions", "How to apply", "Scholarships", "Fees"],
            ["Academics", "Schools", "Programmes", "Ph.D."],
            ["Campus", "Hostels", "Events", "Clubs"],
            ["Contact", "1800 270 1411", "admissions@culko.in"],
          ].map(([h, ...rest]) => (
            <div key={h} className="space-y-2">
              <div className="text-[10.5px] font-semibold tracking-[0.14em] text-white uppercase">{h}</div>
              {rest.map((r) => (
                <div key={r}>{r}</div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RedPill({ children, small }: { children: React.ReactNode; small?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex items-center justify-center rounded-full bg-brand font-bold tracking-wide text-white uppercase",
        small ? "h-9 px-5 text-[11px]" : "h-12 px-8 text-[13px]",
      )}
    >
      {children}
    </span>
  );
}
