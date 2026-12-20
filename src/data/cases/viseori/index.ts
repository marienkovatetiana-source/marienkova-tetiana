// The page of the VISEORI case: hero, project card and closing statement. The words of
// Overview, Challenge, Process, Decisions, Solution and UI Kit are written in the
// Keystatic admin (src/content/work/viseori.mdoc); the screens of the Solution scenes
// are in solution.ts.
import type { CaseFromAdmin } from "../types";
import { heroImages, heroMotion } from "./scenes";

const demoHref = "https://viseori.vercel.app/en/";

export const viseoriCase: CaseFromAdmin = {
  demo: { href: demoHref },
  hero: {
    title: "VISEORI",
    lead: "A website for a digital agency that brings six service areas, their prices and case studies into one clear structure.",
    scene: {
      desktop: heroImages.desktop,
      mobile: heroImages.mobile,
      motion: heroMotion,
      caption:
        "The segments and the centre of the wheel light up under the cursor, then the home page scrolls to the footer. Click the screens to pause or play.",
    },
  },
  sidebar: {
    facts: [
      { term: "Client", value: "VISEORI, digital agency" },
      { term: "Year", value: "2026" },
      {
        term: "Status",
        value: "Real client and real brief. Demo, not launched. Some content is temporary.",
      },
      { term: "Role", value: "UX/UI design, front-end" },
      { term: "Platform", value: "Responsive website" },
      { term: "Tools", value: "Figma, Claude Code" },
      {
        term: "Deliverables",
        value: "Multi-page website, UI Kit, tokens, online demo",
      },
    ],
    siteName: "viseori",
    sourceHref: "https://github.com/marienkovatetiana-source/viseori",
  },
  statement:
    "I designed and built one clear home for six services, in two languages.",
};
