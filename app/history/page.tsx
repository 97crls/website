import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/page-header";
import { FlowButton } from "@/components/ui/flow-button";
import { ARCHIVE, RECORD_STATS, TIMELINE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "History",
  description:
    "The history of Bionic Beef Robotics, FRC Team 97 at Cambridge Rindge and Latin School: competing in FIRST since 1996.",
};

export default function HistoryPage() {
  return (
    <>
      <PageHeader eyebrow="History of the team" title="Thirty years of beef">
        Team 97 has represented Cambridge Rindge and Latin School in the FIRST
        Robotics Competition since 1996, making it one of the oldest FRC teams in
        New England.
      </PageHeader>

      <section className="grid gap-12 border-b border-border px-4 py-16 sm:px-10 lg:grid-cols-2 lg:px-14">
        <div className="space-y-5 text-neutral-700 leading-relaxed">
          <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl">
            Student-built, student-led
          </h2>
          <p>
            Bionic Beef is the FIRST® Robotics Competition team of Cambridge Rindge
            and Latin School (CRLS), Cambridge&apos;s public high school, working out of
            the shop at the Rindge School of Technical Arts. FIRST reveals a new game
            every January, and we have about two months to design, machine, wire and
            program a robot to play it.
          </p>
          <p>
            Students lead the subteams and make the calls, with adult mentors helping
            along the way. Our rookie season was 1996, and we have played at the FIRST
            Championship seven times. For years the team was hosted at MIT, building
            in the shop in building E60.
          </p>
          <p>
            About the name: we have competed as Team Muscles, RoboRuminants and The
            Cow, and have been Bionic Beef since 2012. The cow-print hats, the
            inflatable bull in the stands and the cow-print battery cart are all
            Team 97 tradition. The 01100001 you&apos;ll see around is 97 in binary.
          </p>
        </div>
        <img
          src="/assets/photos/robot-cart-shirts.jpg"
          alt="Two students in Team 97 shirts standing behind the robot on its cart"
          className="w-full rounded-lg object-cover grayscale"
        />
      </section>

      <Section
        title="Milestones"
        intro="Awards and Championship trips from FIRST's event records. Team names from FRC stats, which start in 2004."
      >
        <ol className="relative border-l border-border">
          {TIMELINE.map((t) => (
            <li key={t.year + t.title} className="ml-6 pb-10 last:pb-0">
              <span className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-black" />
              <p className="font-display text-2xl">{t.year}</p>
              <p className="mt-1 font-semibold uppercase tracking-wider">{t.title}</p>
              <p className="mt-2 max-w-2xl text-neutral-600">{t.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="By the numbers" intro="Official matches from 2000 through 2026.">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
          {RECORD_STATS.map((s) => (
            <div key={s.label} className="bg-background p-6">
              <dd className="font-display text-3xl sm:text-4xl">{s.value}</dd>
              <dt className="mt-2 text-sm text-muted-foreground">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        title="From the archive, 2011–2014"
        intro="Stills from the season videos, from the year we were The Cow through our first seasons as Bionic Beef."
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ARCHIVE.map((p) => (
            <li key={p.src}>
              <figure>
                <img
                  src={p.src}
                  alt={p.alt}
                  loading="lazy"
                  className="aspect-video w-full rounded-lg object-cover grayscale transition duration-500 hover:grayscale-0"
                />
                <figcaption className="mt-2 text-sm">
                  <span className="font-display">{p.year}</span>{" "}
                  <span className="text-muted-foreground">{p.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <section className="px-4 py-16 sm:px-10 lg:px-14">
        <div className="flex flex-wrap gap-3">
          <FlowButton text="See our awards" href="/awards/" />
          <FlowButton text="Support Bionic Beef" href="/sponsors/" variant="solid" />
        </div>
      </section>
    </>
  );
}
