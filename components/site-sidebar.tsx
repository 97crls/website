"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import BounceSidebar from "@/components/ui/bounce-sidebar";
import { FlowButton } from "@/components/ui/flow-button";
import { NAV, SITE } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function useActiveTab() {
  const pathname = usePathname() ?? "/";
  const match = NAV.find((item) => pathname.startsWith(`/${item.id}`));
  return match?.id ?? "";
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-3">
      <img
        src="/assets/brand/logo-full.png"
        alt=""
        className="h-10 w-10 rounded-md object-cover grayscale"
      />
      <span className="font-display leading-none uppercase">
        <span className="block text-lg">Team 97</span>
        <span className="block text-[11px] tracking-[0.2em] text-muted-foreground">
          Bionic Beef
        </span>
      </span>
    </Link>
  );
}

export function SiteSidebar() {
  const active = useActiveTab();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  const items = NAV.map(({ id, label, href }) => ({ id, label, href }));
  // BounceSidebar always selects something (it falls back to the first item).
  // On the home page no tab is current, so hide the dot and mute every item.
  const none = active === "";
  const noneItem = none ? "text-muted-foreground" : undefined;
  const noneDot = none ? "opacity-0" : undefined;

  return (
    <>
      {/* Desktop: fixed left rail */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-56 flex-col justify-between border-r border-border bg-background px-5 py-8 lg:flex">
        <div className="space-y-10">
          <Brand />
          <BounceSidebar
            items={items}
            value={active}
            ariaLabel="Site sections"
            listClassName="w-full -ml-3"
            itemClassName={cn("text-base uppercase tracking-wider", noneItem)}
            indicatorClassName={cn("bg-highlight", noneDot)}
            className="w-full"
          />
        </div>
        <div className="space-y-4 text-xs text-muted-foreground">
          <FlowButton text="Support us" href="/sponsors/" variant="solid" className="px-6 py-2.5 text-xs" />
          <a href={`mailto:${SITE.email}`} className="block hover:text-foreground">
            {SITE.email}
          </a>
        </div>
      </aside>

      {/* Mobile: top bar + drawer */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur lg:hidden">
        <Brand />
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </header>
      {open ? (
        <div className="fixed inset-0 top-16 z-30 bg-background px-4 py-8 lg:hidden">
          <BounceSidebar
            items={items}
            value={active}
            ariaLabel="Site sections"
            listClassName="-ml-3"
            itemClassName={cn("text-2xl font-display uppercase min-h-14", noneItem)}
            indicatorClassName={cn("bg-highlight", noneDot)}
          />
          <div className="mt-10">
            <FlowButton text="Support Bionic Beef" href="/sponsors/" variant="solid" />
          </div>
        </div>
      ) : null}
    </>
  );
}
