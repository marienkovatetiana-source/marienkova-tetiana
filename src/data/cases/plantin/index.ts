// Texts of the Plantin Beauty Studio case study. Overview, Challenge, Process, Decisions,
// Solution (words) and UI Kit are written in the Keystatic admin (src/content/work/plantin-beauty.mdoc).
// The hero and the screens of the Solution scenes live in the files next to this one.
import type { CaseFromAdmin } from "../types";
import { heroImages, heroMotion } from "./scenes";

const demoHref = "https://marienkovatetiana-source.github.io/plantin-beauty/";

export const plantinCase: CaseFromAdmin = {
  demo: { href: demoHref },
  hero: {
    title: "Plantin Beauty Studio",
    lead: "A multi-page website for a beauty studio in Antwerp, built for online booking.",
    scene: {
      desktop: heroImages.desktop,
      mobile: heroImages.mobile,
      motion: heroMotion,
      caption:
        "Home page on desktop and mobile. Click the screens to pause or play.",
    },
  },
  sidebar: {
    facts: [
      { term: "Client", value: "Plantin Beauty Studio, Antwerp" },
      { term: "Year", value: "2026" },
      {
        term: "Status",
        value: "Real client and real brief. Demo, not launched: the studio has since closed.",
      },
      { term: "Role", value: "Research, UX/UI design, front-end" },
      { term: "Platform", value: "Responsive website" },
      { term: "Tools", value: "Figma, Claude Code" },
      {
        term: "Deliverables",
        value: "9 pages and flows, UI Kit, tokens, demo site",
      },
    ],
    siteName: "Storybook",
    siteHref: `${demoHref}storybook/`,
    sourceHref: "https://github.com/marienkovatetiana-source/plantin-beauty",
  },
  statement:
    "I designed it and coded it, so the coded site matches the Figma file.",
};
