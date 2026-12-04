// Texts of the VISEORI case study. Scenes, process steps, Solution and UI Kit
// live in the files next to this one.
import plantin from "@/assets/plantin-cover.jpg";
import type { CaseStudy } from "../types";
import { processSteps } from "./process";
import { heroImages, heroMotion } from "./scenes";
import { solution } from "./solution";
import { uiKit } from "./uikit";

const demoHref = "https://viseori.vercel.app/en/";

export const viseoriCase: CaseStudy = {
  demo: { label: "Visit online demo", href: demoHref },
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
      {
        term: "Industry",
        value: "Websites, SEO, Google and Meta ads, SMM, Amazon",
      },
      { term: "Year", value: "2026" },
      { term: "Role", value: "UX/UI design, front-end" },
      { term: "Platform", value: "Responsive website" },
      { term: "Languages", value: "English, Russian; Ukrainian in progress" },
      {
        term: "Deliverables",
        value: "Multi-page website, UI Kit, tokens, online demo",
      },
    ],
    siteName: "viseori",
    sourceHref: "https://github.com/marienkovatetiana-source/viseori",
  },
  overview: {
    title: "Six services that have to be understood at a glance",
    text: "VISEORI is a digital agency that builds websites, runs SEO, ads and SMM and supports sellers on Amazon. A visitor needs to see quickly what it does, find the right service and get in touch. I designed the site in Figma and built the front end. Part of the content, including case studies and figures, is demo material replaced to comply with NDA.",
  },
  challenge: {
    title: "Five things the site had to get right",
    problems: [
      {
        number: "01",
        title: "Many services at once",
        text: "Websites, SEO, Google Ads, Meta Ads, SMM and Amazon. A visitor has to find their own direction without reading about all six.",
      },
      {
        number: "02",
        title: "Cost is an early question",
        text: "Services need starting prices and ready-made packages that are easy to compare.",
      },
      {
        number: "03",
        title: "Trust without exposing clients",
        text: "Clients rarely want their story published in full. A new visitor who sees every detail of past clients may fear the same for their own. So reviews and case cards show the result without company names.",
      },
      {
        number: "04",
        title: "A way to get in touch everywhere",
        text: "Whatever page a visitor lands on, the next step has to be close.",
      },
      {
        number: "05",
        title: "Three languages, two first",
        text: "Three languages are planned. The MVP ships English and Russian, Ukrainian is in progress and marked as coming soon in the language menu. One layout has to hold texts of different length.",
      },
    ],
  },
  process: { title: "From structure to live code", steps: processSteps },
  decisions: {
    cells: [
      {
        label: "Decision 1",
        title: "Bold, but easy on the eyes",
        description:
          "The client wanted a site that catches the eye at once. With everything highlighted, nothing stood out. I found the middle ground: softer colours, more space, lime only for actions and a soft blue for information.",
      },
      {
        label: "Decision 2",
        title: "A service wheel in the first screen",
        description:
          "The six directions sit next to the promise, and each segment leads straight to its part of Services. The centre stands for the overall growth plan.",
      },
      {
        label: "Decision 3",
        title: "Prices as short rows",
        description:
          "Each service is a list of offers with a starting price. The details open on demand, so the page stays easy to scan and compare.",
      },
    ],
  },
  solution,
  uiKit,
  statement:
    "I designed and built one clear home for six services, in two languages.",
  next: {
    title: "Plantin Beauty Studio",
    description: "Multi-page website for a nail studio",
    cover: plantin,
    href: "/work/plantin-beauty",
    tags: ["Online booking", "FAQ"],
    tone: "ink",
  },
};
