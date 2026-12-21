"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, CircleX, X, Loader2 } from "lucide-react";
import { Button, Segmented, cx, inputClass } from "@/components/ui";
import type { Check as SeoCheck } from "./BlogPanel";

const STEPS = ["Checks", "Website files", "Build changed pages", "Upload 6 files", "Refresh cache"];

export function PublishDialog({
  open,
  onClose,
  checks,
  onShowSeo,
}: {
  open: boolean;
  onClose: () => void;
  checks: SeoCheck[];
  onShowSeo: () => void;
}) {
  const [when, setWhen] = React.useState<"now" | "later">("now");
  const [step, setStep] = React.useState(-1);
  const errors = checks.filter((c) => c.level === "error");

  React.useEffect(() => {
    if (!open) setStep(-1);
  }, [open]);

  React.useEffect(() => {
    if (step < 0 || step >= STEPS.length) return;
    const t = setTimeout(() => setStep((s) => s + 1), step === 2 ? 1500 : 750);
    return () => clearTimeout(t);
  }, [step]);

  const done = step >= STEPS.length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] grid place-items-center bg-black/70 backdrop-blur-[2px]" onClick={onClose}>
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 10, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-[460px] overflow-hidden rounded-[20px] border border-edge bg-panel"
          >
            <div className="flex items-start justify-between px-6 pt-6">
              <div>
                <div className="eyebrow mb-2">Blog</div>
                <div className="text-[20px] font-medium text-ink">
                  {done ? "Live" : step >= 0 ? "Publishing" : "Publish"}{" "}
                  <span className="font-serif italic text-brand">{done ? "now" : "this post"}</span>
                </div>
              </div>
              <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full text-ink-3 hover:bg-white/5 hover:text-ink">
                <X size={16} />
              </button>
            </div>

            {step < 0 && (
              <div className="px-6 pt-5 pb-6">
                <div className="label mb-2">What changes</div>
                <div className="space-y-1.5 text-[12.5px] text-ink-2">
                  <Row k="This post" v="Excerpt, programmes, body" />
                  <Row k="2 programme pages" v="Latest Articles" />
                  <Row k="Blog listing" v="Card text" />
                </div>

                {errors.length > 0 ? (
                  <div className="mt-5 rounded-[14px] border border-brand/30 bg-brand/[0.07] p-4">
                    {errors.map((e) => (
                      <div key={e.id} className="flex gap-2.5 text-[12.5px]">
                        <CircleX size={14} className="mt-0.5 shrink-0 text-brand" />
                        <div>
                          <div className="text-ink">{e.title}</div>
                          <div className="text-ink-3">{e.detail}</div>
                        </div>
                      </div>
                    ))}
                    <button onClick={onShowSeo} className="mt-3 text-[12px] text-ink underline decoration-brand underline-offset-4">
                      Fix in SEO
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 flex items-center gap-2 text-[12.5px] text-[#4fd1a0]">
                    <Check size={14} /> All 7 search checks pass
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between">
                  <Segmented<"now" | "later">
                    size="sm"
                    value={when}
                    onChange={setWhen}
                    options={[
                      { value: "now", label: "Now" },
                      { value: "later", label: "Schedule" },
                    ]}
                  />
                  {when === "later" && <input type="datetime-local" defaultValue="2026-12-23T09:00" className={cx(inputClass, "h-8 w-[200px] text-[12px] [color-scheme:dark]")} />}
                </div>
                <div className="mt-6 flex justify-end gap-2">
                  <Button variant="ghost" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button variant="primary" disabled={errors.length > 0} onClick={() => (when === "now" ? setStep(0) : onClose())}>
                    {when === "now" ? "Publish" : "Schedule"}
                  </Button>
                </div>
              </div>
            )}

            {step >= 0 && (
              <div className="px-6 pt-5 pb-6">
                <div className="space-y-0">
                  {STEPS.map((s, i) => (
                    <div key={s} className="flex items-center gap-3 py-2">
                      <span
                        className={cx(
                          "grid h-5 w-5 place-items-center rounded-full border",
                          i < step ? "border-ok bg-ok/15 text-ok" : i === step ? "border-amber text-amber" : "border-edge text-ink-4",
                        )}
                      >
                        {i < step ? <Check size={11} /> : i === step ? <Loader2 size={11} className="animate-spin" /> : null}
                      </span>
                      <span className={cx("flex-1 text-[13px]", i <= step ? "text-ink" : "text-ink-4")}>{s}</span>
                      <span className="font-mono text-[10.5px] text-ink-4">{i < step ? ["0.4s", "1.2s", "8.1s", "0.9s", "2.0s"][i] : ""}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[12px] text-ink-4">{done ? "12.6 s · build 1482" : "Only the changed pages are rebuilt."}</span>
                  {done ? (
                    <Link href="/deploys">
                      <Button variant="secondary" onClick={onClose}>
                        View deployment
                      </Button>
                    </Link>
                  ) : (
                    <Button variant="ghost" onClick={onClose}>
                      Hide
                    </Button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-hair pb-1.5">
      <span className="text-ink">{k}</span>
      <span className="text-ink-3">{v}</span>
    </div>
  );
}
