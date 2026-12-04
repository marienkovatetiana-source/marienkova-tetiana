// Texts of the Plantin Beauty Studio case study. Scenes, process steps, Solution and UI Kit
// live in the files next to this one.
import okvada from "@/assets/okvada-cover.jpg";
import type { CaseStudy } from "../types";
import { processSteps } from "./process";
import { heroImages, heroMotion } from "./scenes";
import { solution } from "./solution";
import { uiKit } from "./uikit";

const demoHref = "https://marienkovatetiana-source.github.io/plantin-beauty/";

export const plantinCase: CaseStudy = {
  demo: { label: "Visit demo site", href: demoHref },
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
      {
        term: "Industry",
        value: "Beauty: nails, lashes, permanent make-up, academy",
      },
      { term: "Year", value: "2026" },
      { term: "Role", value: "Research, UX/UI design, front-end" },
      { term: "Platform", value: "Responsive website" },
      {
        term: "Deliverables",
        value: "9 pages and flows, UI Kit, tokens, demo site",
      },
    ],
    siteName: "plantin-beauty",
    sourceHref: "https://github.com/marienkovatetiana-source/plantin-beauty",
  },
  overview: {
    title: "A studio with no website of its own",
    text: "Nails, lashes and brows, face care, permanent make-up and an academy on Plantinkaai. Clients booked through a marketplace or called the admin. I designed and built a site where they pick a treatment, see the price and book in a few taps. The studio has since closed, so the site stays a demo.",
  },
  challenge: {
    title: "Five problems the site had to solve",
    problems: [
      {
        number: "01",
        title: "Wrong bookings",
        text: "Clients mixed up gel polish, BIAB and a refill. The answer: “Which one do I need?” and a photo on WhatsApp.",
      },
      {
        number: "02",
        title: "Routine calls",
        text: "The admin answered the same questions all day. On the new site every line shows the price and time, with an FAQ below.",
      },
      {
        number: "03",
        title: "Marketplace commission",
        text: "Treatwell charges a salon commission when a new client first books through its marketplace. Bookings from the salon's own site carry none, so every Book now button there opens the Treatwell widget.",
      },
      {
        number: "04",
        title: "No-shows",
        text: "Clients learned the cancellation rule after a missed visit. The new site puts the rule next to the button.",
      },
      {
        number: "05",
        title: "Courses felt too expensive",
        text: "A €400 course had no clear outcome. The new course page shows what you will be able to do and when it pays for itself.",
      },
    ],
  },
  process: { title: "From research to live code", steps: processSteps },
  decisions: {
    cells: [
      {
        label: "Decision 1",
        title: "Treatwell, not our own booking",
        description:
          "A booking system inside the site would run next to Treatwell, and every booking would have to be copied between the two. So the Treatwell widget opens from every Book now button: one calendar, and no new-client commission on bookings that start on the studio's site.",
      },
      {
        label: "Decision 2",
        title: "A course application in 4 steps",
        description:
          "Courses cannot go through Treatwell, so they get their own application: course, start date, details, sent. The studio confirms within one working day.",
      },
      {
        label: "Decision 3",
        title: "A helper and a person, not guessing",
        description:
          "A gel polish takes about an hour, extensions about two and a half. A wrong choice leaves empty hours in the schedule. So a helper describes each treatment by the client's situation, the FAQ answers the rest, and a photo on WhatsApp lets the studio pick the service.",
      },
    ],
    checks: {
      title: "Checked before any UI",
      cells: [
        {
          label: "Tasks",
          title: "Six tasks",
          description:
            "A walkthrough of the clickable mobile wireframes, before any UI: find a price and book, choose a refill, book without an account, check the cancellation rule, apply for the course, find parking.",
        },
        {
          label: "Found",
          title: "What got in the way",
          description:
            "Booking let you pick a time but not a date. It needed a Treatwell account, and the alternative was hidden. Gel polish, BIAB or refill was the hardest choice.",
        },
        {
          label: "Changed",
          title: "What I changed",
          description:
            "A date picker before the time slots. “Prefer not to create an account? Call or WhatsApp us” under the price list. A “Which one do I need?” helper with “Send a photo”. “Where can I park?” in the FAQ.",
        },
      ],
    },
  },
  solution,
  uiKit,
  statement:
    "I designed it and coded it, so the coded site matches the Figma file.",
  next: {
    title: "OKVADA",
    description: "Corporate website for a transport company",
    cover: okvada,
    href: "/work/okvada",
    tags: ["Corporate website", "Careers page", "SEO"],
    tone: "accent",
  },
};
