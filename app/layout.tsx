import type { Metadata } from "next";
import { Russo_One, Jost, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteSidebar } from "@/components/site-sidebar";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Footer2 } from "@/components/ui/shadcnblocks-com-footer2";
import { SITE } from "@/lib/site-data";

const heading = Russo_One({ weight: "400", subsets: ["latin"], variable: "--font-heading" });
const body = Jost({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-code" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Bionic Beef Robotics | FRC Team 97 | Cambridge Rindge and Latin School",
    template: "%s | Bionic Beef Robotics, FRC Team 97",
  },
  description:
    "Bionic Beef is FIRST Robotics Competition Team 97, the robotics team at Cambridge Rindge and Latin School in Cambridge, MA. Competing since 1996. 2026 Rising All-Star Award winners.",
  icons: { icon: "/assets/favicon.svg" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    images: [{ url: "/assets/photos/team-2026-27.jpg" }],
  },
};

const footerMenu = [
  {
    title: "Site",
    links: [
      { text: "History", url: "/history/" },
      { text: "Awards", url: "/awards/" },
      { text: "Sponsors", url: "/sponsors/" },
    ],
  },
  {
    title: "Contact",
    links: [
      { text: SITE.email, url: `mailto:${SITE.email}` },
      { text: SITE.school, url: "https://maps.google.com/?q=459+Broadway+Cambridge+MA+02138", external: true },
      { text: SITE.address.join(", "), url: "https://maps.google.com/?q=459+Broadway+Cambridge+MA+02138", external: true },
    ],
  },
  {
    title: "Social",
    links: [
      { text: `Instagram ${SITE.instagramHandle}`, url: SITE.instagram, external: true },
      { text: "The Blue Alliance", url: SITE.tba, external: true },
      { text: "FIRST Events", url: SITE.firstEvents, external: true },
    ],
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <SiteSidebar />
        <div className="pt-16 lg:pt-0 lg:pl-56">
          <main>{children}</main>
          <div className="theme-inverse">
          <Footer2
            logo={{
              src: "/assets/brand/logo-full.png",
              alt: "Bionic Beef Robotics logo",
              title: "Bionic Beef",
              url: "/",
            }}
            tagline="FRC Team 97. Student-built robots from Cambridge Rindge and Latin School since 1996."
            menuItems={footerMenu}
            copyright="© 2026 Bionic Beef Robotics, FRC Team 97. FIRST® is a registered trademark of FIRST."
            bottomLinks={[]}
          />
          </div>
        </div>
      </body>
    </html>
  );
}
