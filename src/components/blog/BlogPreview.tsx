"use client";

import * as React from "react";
import { cx } from "@/components/ui";
import { Device, RedPill, SiteFooter, SiteNav } from "@/components/site/Site";
import type { Post } from "@/lib/blog";

/* The blog page as www.culko.in draws it. Every editable spot carries
   data-loc so the field locator can point at it. */

export function Loc({
  id,
  active,
  label,
  children,
  className,
  editable,
}: {
  id: string;
  active?: string | null;
  label: string;
  children: React.ReactNode;
  className?: string;
  editable?: boolean;
}) {
  const on = active === id;
  return (
    <div
      data-loc={id}
      className={cx(
        "relative transition-[outline-color] duration-300",
        editable && "rounded-[6px] outline outline-1 outline-offset-4 outline-transparent hover:outline-white/25",
        on && "!outline-2 !outline-brand rounded-[6px] outline outline-offset-4",
        className,
      )}
    >
      {(on || editable) && (
        <span
          className={cx(
            "pointer-events-none absolute -top-7 left-0 z-10 rounded-[5px] bg-brand px-1.5 py-0.5 text-[10.5px] font-medium text-white",
            on ? "opacity-100" : "opacity-0",
          )}
        >
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

export function EditableText({
  value,
  onChange,
  className,
  tag: Tag = "div",
}: {
  value: string;
  onChange: (v: string) => void;
  className?: string;
  tag?: "div" | "h1" | "p";
}) {
  const ref = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    if (ref.current && ref.current.textContent !== value) ref.current.textContent = value;
  }, [value]);
  return (
    <Tag
      ref={ref as never}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onInput={(e: React.FormEvent<HTMLElement>) => onChange(e.currentTarget.textContent ?? "")}
      className={cx("outline-none", className)}
    />
  );
}

const FORM_COPY = {
  default: { title: "Register now", sub: "Admissions 2027 are open." },
  phd: { title: "Register for Ph.D.", sub: "January 2027 intake." },
};

export function BlogPreview({
  post,
  html,
  body,
  device,
  active,
  canvas,
  onPost,
}: {
  post: Post;
  html: string;
  body?: React.ReactNode;
  device: Device;
  active?: string | null;
  canvas?: boolean;
  onPost?: (p: Partial<Post>) => void;
}) {
  const phone = device === "phone";
  const pad = phone ? "px-5" : device === "tablet" ? "px-10" : "px-16";
  const withSide = device === "desktop";
  const date = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="bg-black font-sans text-white">
      <SiteNav device={device} announcement="Ph.D. Admissions Open for Session January 2027." />

      <div className={cx(pad, phone ? "pt-8" : "pt-14")}>
        <div className="mb-5 text-[11px] font-semibold tracking-[0.14em] text-white/60 uppercase">
          Home <span className="mx-1.5 text-white/30">/</span> Blog <span className="mx-1.5 text-white/30">/</span>
          <span className="text-white">{post.category}</span>
        </div>
        <Loc id="title" active={active} label="Title" editable={canvas}>
          {canvas && onPost ? (
            <EditableText
              tag="h1"
              value={post.title}
              onChange={(title) => onPost({ title })}
              className={cx("font-serif font-normal leading-[1.08] tracking-[-0.01em]", phone ? "text-[34px]" : "text-[56px]", "max-w-[920px]")}
            />
          ) : (
            <h1 className={cx("max-w-[920px] font-serif font-normal leading-[1.08] tracking-[-0.01em]", phone ? "text-[34px]" : "text-[56px]")}>
              {post.title || "Untitled"}
            </h1>
          )}
        </Loc>
        <Loc id="excerpt" active={active} label="Excerpt" editable={canvas} className="mt-5 max-w-[720px]">
          {canvas && onPost ? (
            <EditableText value={post.excerpt} onChange={(excerpt) => onPost({ excerpt })} className="text-[17px] leading-relaxed text-white/70" />
          ) : (
            <p className={cx("leading-relaxed text-white/70", phone ? "text-[15px]" : "text-[17px]")}>{post.excerpt}</p>
          )}
        </Loc>
        <Loc id="author" active={active} label="Author · Date" className="mt-6 inline-block">
          <div className="flex items-center gap-3 text-[12.5px] text-white/60">
            <span className="text-white">{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-brand" />
            <span>{date}</span>
            <span className="h-1 w-1 rounded-full bg-brand" />
            <span>4 min read</span>
          </div>
        </Loc>
      </div>

      <Loc id="cover" active={active} label="Cover image" className={cx(pad, "mt-10")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt={post.coverAlt} className={cx("w-full object-cover", phone ? "aspect-[4/3] rounded-[16px]" : "aspect-[21/9] rounded-[24px]")} />
      </Loc>

      <div className={cx(pad, "flex gap-14", phone ? "py-10" : "py-16")}>
        <Loc id="body" active={active} label="Body" className="min-w-0 flex-1" editable={canvas && !!body}>
          {body ?? <div className="site-prose max-w-[720px]" dangerouslySetInnerHTML={{ __html: html }} />}
        </Loc>
        {withSide && (
          <aside className="w-[300px] shrink-0 space-y-6">
            {post.form !== "none" && (
              <Loc id="form" active={active} label="Lead form">
                <div className="rounded-[24px] border border-white/10 bg-[#0d0d0d] p-6">
                  <div className="text-[20px] font-medium">
                    {FORM_COPY[post.form].title.split(" ")[0]}{" "}
                    <span className="font-serif italic text-brand">{FORM_COPY[post.form].title.split(" ").slice(1).join(" ")}</span>
                  </div>
                  <div className="mt-1 text-[12.5px] text-white/55">{FORM_COPY[post.form].sub}</div>
                  <div className="mt-5 space-y-2.5">
                    {["Full name", "Mobile number", "Email", post.form === "phd" ? "Discipline" : "Programme"].map((f) => (
                      <div key={f} className="h-10 rounded-[10px] border border-white/10 px-3 text-[12px] leading-10 text-white/40">
                        {f}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4">
                    <RedPill small>Submit</RedPill>
                  </div>
                </div>
              </Loc>
            )}
            <Loc id="programmes" active={active} label="Programmes">
              <div className="text-[10.5px] font-semibold tracking-[0.14em] text-brand uppercase">In this post</div>
              <div className="mt-3 space-y-2">
                {post.programmes.map((p) => (
                  <div key={p} className="flex items-center justify-between rounded-[14px] border border-white/10 px-4 py-3 text-[13px]">
                    {p} <span className="text-white/40">→</span>
                  </div>
                ))}
              </div>
            </Loc>
          </aside>
        )}
      </div>

      <div className={cx(pad, "pb-16")}>
        <div className="text-[10.5px] font-semibold tracking-[0.14em] text-brand uppercase">Keep reading</div>
        <div className={cx("mt-2 text-white", phone ? "text-[26px]" : "text-[36px]")}>
          Latest <span className="font-serif italic">articles</span>
        </div>
        <div className={cx("mt-6 grid gap-5", phone ? "grid-cols-1" : "grid-cols-3")}>
          {[
            ["/img/library.webp", "Inside the central library"],
            ["/img/classroom.webp", "How smart classrooms change a lecture"],
            ["/img/amphi.webp", "A year of events at the amphitheatre"],
          ].slice(0, phone ? 1 : 3).map(([img, t]) => (
            <div key={t} className="overflow-hidden rounded-[20px] border border-white/10 bg-[#0d0d0d]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img} alt="" className="aspect-[16/10] w-full object-cover" />
              <div className="p-5 text-[15px]">{t}</div>
            </div>
          ))}
        </div>
      </div>
      <SiteFooter device={device} />
    </div>
  );
}
