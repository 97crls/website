import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/page-header";
import { FlowButton } from "@/components/ui/flow-button";
import { AWARDS, CHAMPIONSHIPS, RECORD_STATS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Awards",
  description:
    "Awards won by Bionic Beef Robotics, FRC Team 97: the 2026 Rising All-Star Award, Judges' Awards, Creativity Award, finalist finishes and seven FIRST Championship appearances.",
};

export default function AwardsPage() {
  return (
    <>
      <PageHeader eyebrow="Awards won" title="9 awards. 7 Championships.">
        Every FIRST award Team 97 has won since 1996, and every trip to the FIRST
        Championship, from FIRST&apos;s official event records.
      </PageHeader>

      <section className="grid gap-10 border-b border-border px-4 py-16 sm:px-10 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:px-14">
        <img
          src="/assets/photos/rising-all-star-award.jpg"
          alt="The 2026 Rising All-Star Award plaque and trophy"
          className="w-full rounded-lg object-cover grayscale"
        />
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase sm:text-sm">
            Latest // 2026
          </p>
          <h2 className="mt-3 font-display text-4xl uppercase sm:text-5xl">Rising All-Star Award</h2>
          <p className="mt-4 max-w-xl text-lg text-neutral-700">
            Won at the NE District North Shore Event during the REBUILT season. That
            season the team also posted a season-best 308-point alliance score at
            NE District WPI.
          </p>
        </div>
      </section>

      <Section title="FIRST awards">
        <ul className="divide-y divide-border border-y border-border">
          {AWARDS.map((a) => (
            <li
              key={a.year + a.award}
              className="grid grid-cols-[4.5rem_1fr] gap-4 py-5 sm:grid-cols-[6rem_1fr_1fr] sm:items-baseline"
            >
              <span className="font-display text-2xl">{a.year}</span>
              <span className="text-lg font-semibold">{a.award}</span>
              <span className="col-start-2 text-muted-foreground sm:col-start-auto">{a.event}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="FIRST Championship appearances">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 xl:grid-cols-7">
          {CHAMPIONSHIPS.map((c) => (
            <li key={c.year} className="bg-background p-6 sm:last:col-span-2 xl:last:col-span-1">
              <p className="font-display text-3xl">{c.year}</p>
              <p className="mt-2 text-sm text-muted-foreground">{c.where}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Record" intro="Official matches from 2000 through 2026.">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
          {RECORD_STATS.map((s) => (
            <div key={s.label} className="bg-background p-6">
              <dd className="font-display text-3xl sm:text-4xl">{s.value}</dd>
              <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Section>

      <section className="px-4 py-16 sm:px-10 lg:px-14">
        <FlowButton text="Help us win the next one" href="/sponsors/" variant="solid" />
      </section>
    </>
  );
}
