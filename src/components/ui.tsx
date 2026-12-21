"use client";

import * as React from "react";

export function cx(...parts: (string | number | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/* ---------- Buttons: the site's pill, red for the one action that matters ---------- */

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "quiet";
  size?: "sm" | "md";
  icon?: React.ReactNode;
};

export function Button({ variant = "secondary", size = "md", icon, className, children, ...rest }: ButtonProps) {
  return (
    <button
      {...rest}
      className={cx(
        "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-medium whitespace-nowrap transition-colors duration-150 disabled:opacity-40",
        size === "sm" ? "h-7 px-3 text-[12px]" : "h-8 px-3.5 text-[12.5px]",
        variant === "primary" && "bg-brand text-white hover:bg-brand-hover",
        variant === "secondary" && "border border-edge text-ink hover:border-ink-3 hover:bg-white/[0.03]",
        variant === "ghost" && "text-ink-2 hover:bg-white/[0.05] hover:text-ink",
        variant === "quiet" && "bg-white/[0.06] text-ink hover:bg-white/[0.1]",
        className,
      )}
    >
      {icon}
      {children}
    </button>
  );
}

export function IconButton({
  label,
  active,
  className,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string; active?: boolean }) {
  return (
    <button
      {...rest}
      aria-label={label}
      title={label}
      className={cx(
        "grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-150",
        active ? "bg-white/[0.08] text-ink" : "text-ink-3 hover:bg-white/[0.05] hover:text-ink",
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ---------- Status ---------- */

export type Tone = "live" | "draft" | "error" | "idle" | "running";

const TONE: Record<Tone, string> = {
  live: "bg-ok",
  draft: "bg-amber",
  error: "bg-brand",
  idle: "bg-ink-4",
  running: "bg-amber pulse",
};

export function Dot({ tone, className }: { tone: Tone; className?: string }) {
  return <span className={cx("inline-block h-1.5 w-1.5 shrink-0 rounded-full", TONE[tone], className)} />;
}

export function Status({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] whitespace-nowrap text-ink-2">
      <Dot tone={tone} />
      {children}
    </span>
  );
}

export function Tag({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "red" | "amber" | "green" }) {
  return (
    <span
      className={cx(
        "inline-flex h-5 items-center rounded-full px-2 text-[10.5px] font-medium tracking-wide",
        tone === "neutral" && "bg-white/[0.06] text-ink-2",
        tone === "red" && "bg-brand/15 text-[#ff6a70]",
        tone === "amber" && "bg-amber/15 text-amber",
        tone === "green" && "bg-ok/15 text-[#4fd1a0]",
      )}
    >
      {children}
    </span>
  );
}

/* ---------- Switch & segmented ---------- */

export function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onChange(!on);
      }}
      className={cx(
        "relative h-[18px] w-[30px] shrink-0 rounded-full transition-colors duration-200",
        on ? "bg-brand" : "bg-white/[0.12]",
      )}
    >
      <span
        className={cx(
          "absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white transition-transform duration-200 ease-[var(--ease-house)]",
          on ? "translate-x-[14px]" : "translate-x-[2px]",
        )}
      />
    </button>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  size = "md",
}: {
  value: T;
  options: { value: T; label: React.ReactNode; title?: string }[];
  onChange: (v: T) => void;
  size?: "sm" | "md";
}) {
  return (
    <div className="inline-flex rounded-full border border-hair bg-panel p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          title={o.title}
          onClick={() => onChange(o.value)}
          className={cx(
            "inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap transition-colors duration-150",
            size === "sm" ? "h-6 px-2.5 text-[11.5px]" : "h-7 px-3 text-[12px]",
            value === o.value ? "bg-white text-black" : "text-ink-3 hover:text-ink",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- Fields ---------- */

export function Field({
  label,
  hint,
  count,
  max,
  children,
  locate,
}: {
  label: string;
  hint?: React.ReactNode;
  count?: number;
  max?: number;
  children: React.ReactNode;
  locate?: () => void;
}) {
  const over = max !== undefined && count !== undefined && count > max;
  return (
    <label className="group block">
      <span className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-[12px] font-medium text-ink-2">{label}</span>
        <span className="flex items-center gap-2">
          {locate && (
            <span
              onClick={(e) => {
                e.preventDefault();
                locate();
              }}
              className="cursor-pointer text-[11px] text-ink-4 opacity-0 transition-opacity group-hover:opacity-100 hover:text-ink"
            >
              Show on page
            </span>
          )}
          {max !== undefined && (
            <span className={cx("font-mono text-[10.5px] tabular-nums", over ? "text-brand" : "text-ink-4")}>
              {count}/{max}
            </span>
          )}
        </span>
      </span>
      {children}
      {hint && <span className={cx("mt-1.5 block text-[11.5px] leading-snug", over ? "text-[#ff6a70]" : "text-ink-4")}>{hint}</span>}
    </label>
  );
}

export const inputClass =
  "w-full rounded-field border border-hair bg-raised px-3 text-[13px] text-ink placeholder:text-ink-4 outline-none transition-colors focus:border-ink-3";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cx(inputClass, "h-9", props.className)} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cx(inputClass, "resize-none py-2 leading-relaxed", props.className)} />;
}

/* ---------- People ---------- */

export const PEOPLE = {
  varun: { name: "Varun Bhardwaj", short: "VB", color: "#d90810", img: undefined as string | undefined },
  aryan: { name: "Aryan Zutshi", short: "AZ", color: "#3a3a3a", img: undefined as string | undefined },
  neha: { name: "Neha Verma", short: "NV", color: "#2b2b2b", img: "/img/face2.webp" },
  rohit: { name: "Rohit Singh", short: "RS", color: "#2b2b2b", img: "/img/face1.webp" },
  agent: { name: "Content agent", short: "AI", color: "#111", img: undefined as string | undefined },
};
export type PersonKey = keyof typeof PEOPLE;

export function Avatar({ who, size = 24, ring }: { who: PersonKey; size?: number; ring?: boolean }) {
  const p = PEOPLE[who];
  return (
    <span
      title={p.name}
      className={cx(
        "relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full font-semibold text-white",
        ring && "ring-2 ring-page",
        who === "agent" && "border border-edge",
      )}
      style={{ width: size, height: size, background: p.color, fontSize: size * 0.38 }}
    >
      {p.img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.img} alt="" className="h-full w-full object-cover" />
      ) : who === "agent" ? (
        <span className="h-[38%] w-[38%] rounded-[3px] border-[1.5px] border-ink-2" />
      ) : (
        p.short
      )}
    </span>
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="inline-grid h-[18px] min-w-[18px] place-items-center rounded-[5px] border border-edge px-1 font-sans text-[10px] text-ink-3">
      {children}
    </kbd>
  );
}

/* ---------- Headings: the site's one italic word ---------- */

export function PageTitle({
  eyebrow,
  title,
  accent,
  sub,
  actions,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  sub?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
        <h1 className="text-[30px] font-medium leading-[1.1] tracking-[-0.02em] text-ink">
          {title} {accent && <span className="font-serif text-[1.08em] italic font-normal text-brand">{accent}</span>}
        </h1>
        {sub && <p className="mt-2.5 max-w-[560px] text-[13.5px] text-ink-3">{sub}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div {...rest} className={cx("rounded-card border border-hair bg-panel", className)}>
      {children}
    </div>
  );
}

export function CardHead({ title, right }: { title: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="flex h-11 items-center justify-between gap-3 border-b border-hair px-4">
      <div className="label">{title}</div>
      {right}
    </div>
  );
}

/* ---------- Sparkline ---------- */

export function Sparkline({
  data,
  width = 220,
  height = 48,
  stroke = "#ffffff",
  fill = true,
}: {
  data: number[];
  width?: number;
  height?: number;
  stroke?: string;
  fill?: boolean;
}) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const step = width / (data.length - 1);
  const pts = data.map((v, i) => [i * step, height - ((v - min) / (max - min || 1)) * (height - 4) - 2]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="block" style={{ height }}>
      {fill && <path d={`${d} L${width},${height} L0,${height} Z`} fill={stroke} opacity={0.06} />}
      <path d={d} fill="none" stroke={stroke} strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
