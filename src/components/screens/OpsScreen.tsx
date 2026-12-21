"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Avatar, Button, Card, CardHead, PageTitle, Sparkline, Status, Tag, cx, type PersonKey } from "@/components/ui";

const DAYS = [5.1, 5.4, 4.9, 6.2, 6.8, 6.1, 5.7, 6.9, 7.4, 7.1, 6.6, 7.8, 8.2, 7.9, 6.4, 7.2, 8.8, 9.1, 8.6, 8.2, 9.4, 9.9, 9.2, 10.4, 10.9, 10.1, 9.8, 11.2, 11.6, 12.1];
const CPU = [22, 24, 21, 30, 28, 35, 31, 26, 24, 29, 41, 38, 33, 27, 25, 24, 22, 28, 30, 26];

export function OpsScreen() {
  const [made, setMade] = React.useState<string[]>([]);
  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-[1240px] px-10 pt-10 pb-20">
        <PageTitle eyebrow="Site" title="How the site is" accent="doing" sub="Traffic, errors, the server and the bill, without opening AWS." />

        <div className="mt-10 grid grid-cols-12 gap-5">
          <Card className="col-span-8">
            <CardHead title="Visits · 30 days" right={<span className="text-[12px] text-ink-3">2.48 lakh · +18%</span>} />
            <div className="px-5 pt-6 pb-4">
              <Sparkline data={DAYS} height={140} />
              <div className="mt-2 flex justify-between font-mono text-[10.5px] text-ink-4">
                <span>22 Nov</span>
                <span>6 Dec</span>
                <span>21 Dec</span>
              </div>
            </div>
          </Card>
          <Card className="col-span-4">
            <CardHead title="Top pages · today" />
            {[
              ["/", "2,104"],
              ["/admissions", "1,388"],
              ["/programs/engineering/b-tech-cse", "742"],
              ["/admissions/after-post-graduation", "611"],
              ["/placements", "480"],
            ].map(([p, n], i) => (
              <div key={p} className={cx("flex justify-between gap-3 px-4 py-2.5", i && "border-t border-hair")}>
                <span className="truncate font-mono text-[11.5px] text-ink-2">{p}</span>
                <span className="text-[12px] text-ink tabular-nums">{n}</span>
              </div>
            ))}
          </Card>

          <Card className="col-span-6">
            <CardHead title="Addresses visitors could not find" right={<span className="text-[11.5px] text-ink-4">7 days</span>} />
            {[
              ["/admission-form", 182, "/admissions/how-to-apply"],
              ["/phd-admission", 96, "/admissions/after-post-graduation"],
              ["/hostel", 41, "/admissions/hostel-fees"],
            ].map(([p, n, to], i) => (
              <div key={p as string} className={cx("flex items-center gap-3 px-4 py-3", i && "border-t border-hair")}>
                <Tag tone="red">404</Tag>
                <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-ink-2">{p}</span>
                <span className="text-[12px] text-ink-3 tabular-nums">{n}</span>
                {made.includes(p as string) ? (
                  <Tag tone="green">Redirect live</Tag>
                ) : (
                  <Button size="sm" variant="ghost" onClick={() => setMade((m) => [...m, p as string])}>
                    Send to {(to as string).split("/").pop()} <ArrowRight size={12} />
                  </Button>
                )}
              </div>
            ))}
          </Card>

          <Card className="col-span-6">
            <CardHead title="CMS server" right={<Status tone="live">Healthy</Status>} />
            <div className="grid grid-cols-3 border-b border-hair">
              {[
                ["Load", "26%"],
                ["Storage", "41 of 100 GB"],
                ["Uptime", "99.98%"],
              ].map(([k, v], i) => (
                <div key={k} className={cx("px-4 py-4", i && "border-l border-hair")}>
                  <div className="label">{k}</div>
                  <div className="mt-1.5 text-[16px] text-ink tabular-nums">{v}</div>
                </div>
              ))}
            </div>
            <div className="px-4 pt-4 pb-3">
              <Sparkline data={CPU} height={52} />
              <div className="mt-1 text-[11px] text-ink-4">Load, last 24 hours</div>
            </div>
          </Card>

          <Card className="col-span-5">
            <CardHead title="AWS bill · December" right={<span className="text-[12px] text-ink-3">₹38,420 · −6%</span>} />
            <div className="space-y-3 px-4 py-4">
              {[
                ["CloudFront", 14200],
                ["EC2 · CMS server", 11600],
                ["RDS · database", 8100],
                ["S3 · website and media", 3100],
                ["Other", 1420],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <div className="mb-1 flex justify-between text-[12px]">
                    <span className="text-ink-2">{k}</span>
                    <span className="text-ink tabular-nums">₹{(v as number).toLocaleString("en-IN")}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-well">
                    <div className="h-full rounded-full bg-ink" style={{ width: `${((v as number) / 14200) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="col-span-7">
            <CardHead title="Operations log" right={<span className="text-[11.5px] text-ink-4">Administrators only</span>} />
            {(
              [
                ["varun", "Rolled back to build 1479", "Yesterday, 18:31"],
                ["neha", "Added redirect /admission → /admissions", "Yesterday, 12:10"],
                ["varun", "Edited robots.txt", "19 Dec, 16:02"],
                ["agent", "Read 38 programme entries for a fee update", "19 Dec, 15:47"],
                ["rohit", "Cleared cache for /placements/*", "18 Dec, 10:20"],
              ] as [PersonKey, string, string][]
            ).map(([w, t, d], i) => (
              <div key={t} className={cx("flex items-center gap-3 px-4 py-3", i && "border-t border-hair")}>
                <Avatar who={w} size={22} />
                <span className="min-w-0 flex-1 truncate text-[12.5px] text-ink-2">{t}</span>
                <span className="font-mono text-[10.5px] text-ink-4">{d}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
