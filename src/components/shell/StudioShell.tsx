"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  FileText,
  PanelsTopLeft,
  Rocket,
  History,
  Search,
  Activity,
  Image as ImageIcon,
  Settings,
} from "lucide-react";
import { Avatar, cx } from "@/components/ui";
import { CommandPalette } from "./CommandPalette";
import { AgentDrawer } from "./AgentDrawer";

type Studio = {
  agentOpen: boolean;
  setAgentOpen: (v: boolean) => void;
  paletteOpen: boolean;
  setPaletteOpen: (v: boolean) => void;
};

const StudioCtx = React.createContext<Studio | null>(null);
export function useStudio() {
  const ctx = React.useContext(StudioCtx);
  if (!ctx) throw new Error("useStudio outside StudioShell");
  return ctx;
}

const NAV = [
  { href: "/", label: "Overview", icon: LayoutGrid },
  { href: "/content", label: "Content", icon: FileText },
  { href: "/pages", label: "Pages", icon: PanelsTopLeft },
  { href: "/media", label: "Media", icon: ImageIcon },
  { href: "/deploys", label: "Deployments", icon: Rocket },
  { href: "/history", label: "History", icon: History },
  { href: "/seo", label: "Search", icon: Search },
  { href: "/ops", label: "Site", icon: Activity },
];

export function CuMark({ size = 30 }: { size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-[6px] bg-brand font-black leading-none tracking-tight text-white"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      CU
    </span>
  );
}

export function StudioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [agentOpen, setAgentOpen] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setAgentOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <StudioCtx.Provider value={{ agentOpen, setAgentOpen, paletteOpen, setPaletteOpen }}>
      <div className="flex h-full">
        <aside className="flex w-[60px] shrink-0 flex-col items-center border-r border-hair bg-page py-3">
          <Link href="/" aria-label="CU Studio" className="mb-5">
            <CuMark />
          </Link>
          <nav className="flex flex-1 flex-col items-center gap-1">
            {NAV.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                title={label}
                className={cx(
                  "group relative grid h-9 w-9 place-items-center rounded-[10px] transition-colors duration-150",
                  isActive(href) ? "bg-white/[0.08] text-ink" : "text-ink-4 hover:bg-white/[0.04] hover:text-ink-2",
                )}
              >
                {isActive(href) && <span className="absolute -left-[13px] h-4 w-[2px] rounded-r bg-brand" />}
                <Icon size={17} strokeWidth={1.6} />
                <span className="pointer-events-none absolute left-11 z-50 rounded-md border border-hair bg-raised px-2 py-1 text-[11.5px] whitespace-nowrap text-ink opacity-0 transition-opacity group-hover:opacity-100">
                  {label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => setAgentOpen(!agentOpen)}
              title="Content agent  (Ctrl J)"
              className={cx(
                "grid h-9 w-9 place-items-center rounded-[10px] transition-colors",
                agentOpen ? "bg-white text-black" : "text-ink-3 hover:bg-white/[0.05] hover:text-ink",
              )}
            >
              <span className="h-[13px] w-[13px] rounded-[3px] border-[1.6px] border-current" />
            </button>
            <button title="Settings" className="grid h-9 w-9 place-items-center rounded-[10px] text-ink-4 hover:text-ink-2">
              <Settings size={17} strokeWidth={1.6} />
            </button>
            <div className="mt-1">
              <Avatar who="varun" size={28} />
            </div>
          </div>
        </aside>

        <main className="relative min-w-0 flex-1 overflow-hidden">{children}</main>

        <AgentDrawer open={agentOpen} onClose={() => setAgentOpen(false)} />
      </div>
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </StudioCtx.Provider>
  );
}
