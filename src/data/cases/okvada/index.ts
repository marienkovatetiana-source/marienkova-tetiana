// Texts of the OKVADA case study. Scenes, process steps, Solution and UI Kit
// live in the files next to this one.
import viseori from "@/assets/viseori-cover.jpg";
import type { CaseStudy } from "../types";
import { processSteps } from "./process";
import { heroImages, heroMotion } from "./scenes";
import { solution } from "./solution";
import { uiKit } from "./uikit";

const demoHref = "https://marienkovatetiana-source.github.io/okvada/";

export const okvadaCase: CaseStudy = {
  demo: { label: "Visit online demo", href: demoHref },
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
  overview: {
    title: "A carrier with its own fleet, and two kinds of visitors",
    text: "OKVADA is a Lithuanian road freight company with its own Mercedes-Benz fleet of more than 60 trucks. Its site has to earn the trust of business clients and also bring in drivers. I designed it in Figma and built it in plain HTML, CSS and JavaScript.",
  },
  challenge: {
    title: "Five things the site had to get right",
    problems: [
      {
        number: "01",
        title: "Trust before price",
        text: "A business client checks the fleet, the insurance and the certificates before writing. The site shows them in the first screens and has no price calculator.",
      },
      {
        number: "02",
        title: "Two audiences",
        text: "Clients and drivers come with different questions, on different devices. Each gets a path of its own.",
      },
      {
        number: "03",
        title: "A vacancy list is one long block of text",
        text: "Once every benefit and every answer is written out, a list of requirements stops being readable, and most drivers read it on a phone.",
      },
      {
        number: "04",
        title: "One short way to get in touch",
        text: "One form, with a promise of a reply within two business hours. Outside working hours the thank-you page says so.",
      },
      {
        number: "05",
        title: "Two languages",
        text: "German-speaking clients are an important audience. The site is in English and German, and a native speaker reviewed the German.",
      },
    ],
  },
  process: { title: "From research to live code", steps: processSteps },
  decisions: {
    cells: [
      {
        label: "Decision 1",
        title: "A driver page, not a vacancy list",
        description:
          "A vacancy list becomes one block of text once every benefit is written out, and drivers rarely have a CV. A page of cards answers their questions one by one, pay first. They apply by messaging a Telegram bot, and a button to the manager is always close.",
      },
      {
        label: "Decision 2",
        title: "Trust first, not selling",
        description:
          "OKVADA needed trust more than new requests. So no price calculator, and Fleet became part of Services instead of a page of its own. The fleet, insurance and certificates sit near the top.",
      },
      {
        label: "Decision 3",
        title: "A map of lanes in motion",
        description:
          "The map shows the weekly lanes and a sample route with a moving truck, to show how a load travels. The real GPS link comes from the manager on request.",
      },
    ],
    checks: {
      title: "Interviews and testing",
      columns: 2,
      cells: [
        {
          label: "Interviews",
          title: "Before any design",
          description:
            "I interviewed people on both sides of the site before drawing anything.",
        },
        {
          label: "Usability test",
          title: "Three tasks, remotely",
          description:
            "On their own phones, people looked for what they need to start work, how a visa works and how to apply.",
        },
        {
          label: "Found",
          title: "Too much text",
          description: "The visa and relocation text was too long to read.",
        },
        {
          label: "Changed",
          title: "Visa became its own section",
          description: "Shorter wording, and short steps that catch the eye.",
        },
      ],
    },
  },
  solution,
  uiKit,
  statement:
    "I designed and coded one site for clients and for drivers, in two languages.",
  next: {
    title: "VISEORI",
    description: "Project for a digital agency",
    cover: viseori,
    href: "/work/viseori",
    tags: ["Digital agency", "Lead generation"],
    tone: "accent",
  },
};
