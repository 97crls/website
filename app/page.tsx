import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FlowButton } from "@/components/ui/flow-button";
import { FEATURED_SPONSORS, HERO_STATS } from "@/lib/site-data";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden lg:min-h-svh">
        <img
          src="/assets/photos/team-2026-27.jpg"
          alt="The 2026–27 Bionic Beef team with their robot"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[60%_center] grayscale-[45%] contrast-105"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/85 to-background/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-transparent to-background/30" />

        <div className="w-full px-4 pt-16 pb-10 sm:px-10 lg:px-14 lg:pb-14">
          <h1 className="font-display uppercase leading-[0.9]">
            <span className="block text-6xl sm:text-8xl lg:text-9xl">Team 97</span>
            <span className="mt-2 block text-5xl text-neutral-700 sm:text-7xl lg:text-8xl">
              Bionic Beef
            </span>
          </h1>

          <div className="mt-8 flex flex-wrap gap-3">
            <FlowButton text="About the team" href="/history/" />
            <FlowButton text="Support Bionic Beef" href="/sponsors/" variant="solid" />
          </div>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-neutral-800">
            The student-led FIRST Robotics Competition team of Cambridge Rindge and
            Latin School in Cambridge, Massachusetts, building competition robots
            since 1996.
          </p>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-6 border-t border-black/20 pt-6">
            {HERO_STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl sm:text-5xl">{s.value}</dd>
                <dd className="mt-1 text-sm text-neutral-700">{s.label}</dd>
              </div>
            ))}
          </dl>

          <Link
            href="/awards/"
            className="group mt-8 inline-flex items-center gap-3 border-b border-black/40 pb-2 font-display text-2xl uppercase sm:text-4xl"
          >
            2026 Rising All-Star Award
            <ArrowRight className="h-7 w-7 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <span className="absolute right-4 bottom-4 hidden bg-black px-4 py-2 text-sm font-semibold text-white sm:block lg:right-8 lg:bottom-8">
          2026–27 Team
        </span>
      </section>

      {/* Supported by */}
      <section className="border-t border-border bg-background px-4 py-16 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase sm:text-sm">
            {"// Supported over the years by"}
          </h2>
          <Link href="/sponsors/" className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            All sponsors →
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {FEATURED_SPONSORS.map((name) => (
            <li
              key={name}
              className="flex min-h-28 items-center justify-center bg-background px-6 py-8 text-center font-display text-xl uppercase leading-tight tracking-wide text-neutral-800"
            >
              {name}
            </li>
          ))}
        </ul>
      </section>

      {/* Sponsor pitch */}
      <section className="border-t border-border px-4 py-20 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-4xl uppercase sm:text-5xl">Invest in the herd</h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-700">
              A competition robot means metal, motors, electronics, event fees and
              travel. Our sponsors cover those costs so that money never keeps a
              CRLS student off the team. Kendall Square, home to many of the
              companies our students hope to work for, is about a mile down the road.
            </p>
            <div className="mt-8">
              <FlowButton text="Become a sponsor" href="/sponsors/" variant="solid" />
            </div>
          </div>
          <img
            src="/assets/photos/team-award-photo.jpg"
            alt="Bionic Beef holding the 2026 Rising All-Star Award plaque"
            className="w-full rounded-lg object-cover grayscale"
          />
        </div>
      </section>
    </>
  );
}
