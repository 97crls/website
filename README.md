# Bionic Beef Robotics, FRC Team 97

Website for the FIRST Robotics Competition team at Cambridge Rindge and Latin School.
Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui structure, exported as a
static site. Black-and-white design.

## Pages

- `app/page.tsx`: home. Full-bleed hero (TEAM 97 / BIONIC BEEF, two buttons, stats row),
  "Supported over the years by" strip, sponsor pitch
- `app/history/page.tsx`: who we are, milestones timeline, by-the-numbers, 2011–2014 photo archive
- `app/awards/page.tsx`: every FIRST award, Championship appearances, match record
- `app/sponsors/page.tsx`: current sponsors, memorable past sponsors, become a sponsor

The sidebar and footer live in `app/layout.tsx` and wrap every page.

## Components

`components/ui/` is the shadcn components folder (the shadcn CLI and the `@/components/ui/*`
imports expect it there):

- `bounce-sidebar.tsx`: the left navigation (beui.dev bounce sidebar, uses `motion`)
- `shadcnblocks-com-footer2.tsx`: the footer
- `flow-button.tsx`: the animated pill buttons. `href` makes it a link; `variant="light"` for dark backgrounds

`components/site-sidebar.tsx` wires the sidebar to the current route and adds the mobile menu.

## Content

All facts (stats, awards, sponsors, timeline, archive photos, contact links) are in
`lib/site-data.ts`. Edit that file to update the site. Keep `config.yaml` and
`public/llms.txt` in sync with it.

Photos and logos are in `public/assets/`.

## Run locally

Needs Node.js 20+.

```sh
npm install
npm run dev      # http://localhost:8097
```

## Build and deploy

```sh
npm run build    # writes the static site to out/
```

Upload `out/` to any static host (GitHub Pages, Netlify, Cloudflare Pages).

## Sources

- Results: https://frc-events.firstinspires.org/team/97 and https://www.thebluealliance.com/team/97/history
- Team names, lifetime record and playoff stats: https://www.brennanbibic.com/team/97
- Previous sponsors: 2008 from https://web.mit.edu/first/www/, 2011–2014 from logos visible in the season videos

`tools/` and `public/assets/cad/robot.glb` are from the old site's 3D robot animation and
aren't used by this version.
