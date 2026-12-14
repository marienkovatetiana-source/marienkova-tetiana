// The page of the OKVADA case: hero, project card and closing statement. The words of
// Overview, Challenge, Process, Decisions, Solution and UI Kit are written in the
// Keystatic admin (src/content/work/okvada.mdoc); the screens of the Solution scenes
// are in solution.ts.
import type { CaseFromAdmin } from "../types";
import { heroImages, heroMotion } from "./scenes";

const demoHref = "https://marienkovatetiana-source.github.io/okvada/";

export const okvadaCase: CaseFromAdmin = {
  demo: { href: demoHref },
  hero: {
    title: "OKVADA",
    lead: "A website for a road freight company that wins the trust of business clients and recruits drivers.",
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
      { term: "Client", value: "OKVADA, road freight, Kaunas" },
      {
        term: "Industry",
        value: "Full truck loads and groupage across Europe",
      },
      { term: "Year", value: "2026" },
      { term: "Role", value: "UX/UI design, front-end" },
      { term: "Platform", value: "Responsive website" },
      { term: "Languages", value: "English, German" },
      {
        term: "Deliverables",
        value: "10 pages, a driver page, design system, online demo",
      },
    ],
    siteName: "okvada",
    sourceHref: "https://github.com/marienkovatetiana-source/okvada",
  },
  statement:
    "I designed and coded one site for clients and for drivers, in two languages.",
};
