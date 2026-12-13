import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PageHeader, Section } from "@/components/page-header";
import { CURRENT_SPONSORS, PAST_SPONSORS, SITE, SPONSOR_TIERS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "The sponsors behind FRC Team 97, from MIT, Draper Laboratory, Biogen and Bluefin Robotics to today's partners, and how your organization can support the team.",
};

const PAYS_FOR = [
  "District event registration",
  "Robot parts: motors, controllers, sensors, aluminum and polycarbonate",
  "Shop tools and safety gear",
  "Team shirts, travel and outreach materials",
];

const SPONSORS_GET = [
  "From $250: your name and logo on our website, and a thank-you photo from the team",
  "From $500: your logo on our team shirts",
  "From $1,000: your logo on the robot",
  "At $2,500: a large logo on the robot and on our shirts",
];

export default function SponsorsPage() {
  return (
    <>
      <PageHeader eyebrow="Sponsors" title="Powered by our partners">
        A competition robot means metal, motors, electronics, event fees and travel.
        Our sponsors cover those costs so that money never keeps a CRLS student off
        the team.
      </PageHeader>

      <Section title="Current sponsors">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {CURRENT_SPONSORS.map((s) => (
            <li key={s.name} className="flex flex-col items-center justify-center gap-4 bg-background p-10">
              <div className="flex h-24 items-center justify-center rounded-md border border-border bg-white px-6">
                <img src={s.logo} alt={s.name} className="max-h-20 w-auto grayscale" />
              </div>
              <p className="font-semibold">{s.name}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
          Thanks also to Cambridge Rindge and Latin School and the Rindge School of
          Technical Arts for our shop, tools and home base, and to the families and
          mentors who keep the team running.
        </p>
      </Section>

      <Section
        title="Memorable past sponsors"
        intro="Thirty years of robots have been paid for by the organizations below. The years are the seasons we have a record for; many supported the team for longer. If your company sponsored Team 97 and isn't listed, let us know."
      >
        <ul className="divide-y divide-border border-y border-border">
          {PAST_SPONSORS.map((s) => (
            <li
              key={s.name}
              className="grid gap-1 py-5 sm:grid-cols-[1.4fr_0.8fr_1.6fr] sm:items-baseline sm:gap-6"
            >
              <span className="font-display text-xl uppercase">{s.name}</span>
              <span className="text-sm font-semibold text-neutral-700">{s.when}</span>
              <span className="text-sm text-muted-foreground">{s.note}</span>
            </li>
          ))}
        </ul>
        <figure className="mt-10">
          <img
            src="/assets/photos/archive/2012-sponsor-panel.jpg"
            alt="Draper Laboratory, Friends of CRLS and Vecna logos mounted on the 2012 robot"
            loading="lazy"
            className="w-full max-w-3xl rounded-lg object-cover grayscale"
          />
          <figcaption className="mt-2 text-sm text-muted-foreground">
            Sponsor logos on the 2012 robot at the Boston Regional.
          </figcaption>
        </figure>
      </Section>

      <section id="become-a-sponsor" className="px-4 py-20 sm:px-10 lg:px-14">
        <h2 className="font-display text-4xl uppercase sm:text-5xl">Become a sponsor</h2>
        <p className="mt-6 max-w-2xl text-lg text-neutral-700">
          Sponsoring Team 97 puts your name behind hands-on engineering for public
          school students in Cambridge. Every dollar goes to students and comes back
          out as a robot.
        </p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-semibold tracking-wider uppercase">What your support pays for</h3>
            <ul className="mt-4 space-y-3 text-neutral-700">
              {PAYS_FOR.map((x) => (
                <li key={x} className="border-l-2 border-black pl-4">{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold tracking-wider uppercase">What sponsors get</h3>
            <ul className="mt-4 space-y-3 text-neutral-700">
              {SPONSORS_GET.map((x) => (
                <li key={x} className="border-l-2 border-black pl-4">{x}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-16 font-display text-3xl uppercase sm:text-4xl">Sponsor tiers</h3>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
          {SPONSOR_TIERS.map((tier, i) => {
            const top = i === SPONSOR_TIERS.length - 1;
            return (
              <li
                key={tier.name}
                className={`flex flex-col p-6 sm:p-8 ${top ? "theme-inverse border-t-[3px] border-t-highlight" : "bg-background"}`}
              >
                <p className={`font-mono text-xs tracking-[0.18em] uppercase ${top ? "text-highlight" : "text-muted-foreground"}`}>
                  Tier {String(i + 1).padStart(2, "0")}
                </p>
                <h4 className="mt-3 font-display text-2xl uppercase leading-tight">{tier.name}</h4>
                <p className="mt-4 font-display text-5xl">{tier.amount}</p>
                <p className="mt-3 font-semibold">{tier.covers}</p>
                <ul className={`mt-6 flex-1 space-y-3 ${top ? "text-neutral-300" : "text-neutral-700"}`}>
                  {tier.perks.map((perk) => (
                    <li key={perk} className={`border-l-2 pl-4 ${top ? "border-white" : "border-black"}`}>
                      {perk}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${SITE.email}?subject=${encodeURIComponent(`${tier.name} sponsorship (${tier.amount})`)}`}
                  className={`mt-8 inline-flex w-fit items-center gap-2 rounded-[4px] border-[1.5px] px-5 py-2.5 text-sm font-semibold transition ${
                    top
                      ? "border-white bg-white text-[#111111] hover:bg-neutral-200"
                      : "border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white"
                  }`}
                >
                  Sponsor at {tier.amount} <span aria-hidden="true">→</span>
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href={`mailto:${SITE.email}?subject=Sponsoring%20FRC%20Team%2097`}
          className="mt-12 inline-flex items-center gap-3 rounded-[4px] bg-[#111111] px-8 py-4 font-semibold text-white transition hover:bg-neutral-800"
        >
          <Mail className="h-5 w-5" /> Email the team: {SITE.email}
        </a>
      </section>
    </>
  );
}
