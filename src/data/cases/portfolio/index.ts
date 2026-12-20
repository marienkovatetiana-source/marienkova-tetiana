// The case of this portfolio site. The words of the blocks are written in the
// Keystatic admin (src/content/work/portfolio.mdoc).
import type { CaseFromAdmin } from "../types";

const storybookHref = "https://www.bytetiana.com/storybook/";
const images = "/images/work/portfolio";

export const portfolioCase: CaseFromAdmin = {
  // The visitor is already on the site, so the buttons open its Storybook.
  demo: { href: storybookHref, label: "Visit Storybook" },
  hero: {
    title: "My portfolio",
    lead: "A portfolio site with its own design system, built to help me get hired.",
    scene: {
      desktop: [
        {
          src: `${images}/hero-tokens.webp`,
          width: 1440,
          height: 800,
          alt: "Storybook: the tokens page",
        },
        {
          src: `${images}/hero-button.webp`,
          width: 1440,
          height: 800,
          alt: "Storybook: the button with its controls",
        },
        {
          src: `${images}/hero-field.webp`,
          width: 1440,
          height: 800,
          alt: "Storybook: the form field with its controls",
        },
      ],
      mobile: [
        {
          src: `${images}/phone-tokens.webp`,
          width: 780,
          height: 1688,
          alt: "Storybook on a phone: the tokens page",
        },
        {
          src: `${images}/phone-button.webp`,
          width: 780,
          height: 1688,
          alt: "Storybook on a phone: the button with its controls",
        },
        {
          src: `${images}/phone-field.webp`,
          width: 780,
          height: 1688,
          alt: "Storybook on a phone: the form field with its controls",
        },
      ],
      // Whole screenshots: nothing is cut, the cursor hits the exact row.
      fit: "viewport",
      smallPhone: true,
      // A click in the list of components opens the next one.
      motion: {
        type: "flow",
        duration: 12000,
        boundaries: [33, 66],
        lead: 2,
        fades: [3, 3],
        cursor: {
          desktop: [
            { x: 5, y: 34, arrive: 25, press: 29, release: 31 },
            { x: 5, y: 48, arrive: 58, press: 62, release: 64 },
            { x: 5, y: 21, arrive: 90, press: 94, release: 96 },
          ],
          mobile: [],
          appearAt: 8,
          hideAt: 99,
        },
      },
      caption:
        "Tokens and components in Storybook. Click the screens to pause or play.",
    },
  },
  sidebar: {
    facts: [
      { term: "Client", value: "My own portfolio" },
      { term: "Year", value: "2026" },
      { term: "Status", value: "Live at bytetiana.com." },
      { term: "Role", value: "UX/UI design, front-end" },
      { term: "Platform", value: "Responsive website" },
      { term: "Tools", value: "Figma, Claude Code" },
      { term: "Deliverables", value: "Website, case pages, design system, admin" },
    ],
    siteName: "Storybook",
    sourceHref: "https://github.com/marienkovatetiana-source/marienkova-tetiana",
  },
  statement: "I planned it, shaped the design and launched it.",
};
