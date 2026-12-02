// Process steps of the OKVADA case. Texts are mine; images are frames from the
// Figma file, copied to public/cases/okvada. The code sample shows OKVADA's own
// tokens: content of the case, not our tokens.
export const processSteps = [
  {
    title: "Research",
    text: "It began with a brief and interviews, then a review of eight competitor sites. Out of that came personas and a customer journey for a business client and for a driver.",
    image: {
      src: "/cases/okvada/process-1-research.webp",
      width: 1400,
      height: 850,
      alt: "Figma frame: customer journey maps for a business client and for a driver",
    },
  },
  {
    title: "User flow",
    text: "A sitemap of ten pages and the key flows. The driver flow runs from a shared link to the Careers page, then to a messenger or a short form.",
    image: {
      src: "/cases/okvada/process-2-user-flow.webp",
      width: 1400,
      height: 1228,
      alt: "Figma frame: sitemap and key flows",
    },
  },
  {
    title: "Wireframes",
    text: "Grey boxes for every page at 1440 and 375, before any colour. The order of the blocks was fixed first.",
    image: {
      src: "/cases/okvada/process-3-wireframes.webp",
      width: 1400,
      height: 875,
      alt: "Wireframe of the Careers page, first screen",
    },
  },
  {
    title: "UI",
    text: "Desktop and mobile for every page, plus states: cookie banner, menus, form errors, sending, not sent, outside working hours.",
    image: {
      src: "/cases/okvada/process-4-ui.webp",
      width: 1400,
      height: 922,
      alt: "Final UI of the Careers page: what you get, six cards and a photo of a truck",
    },
  },
  {
    title: "Code",
    text: "Plain HTML, CSS and JavaScript, bundled with Vite and hosted on GitHub Pages. The tokens come from the Figma variables.",
    tone: "ink" as const,
    codeLabel: "Part of tokens.css",
    code: [
      "/* tokens.css · from Figma variables */",
      "--color-navy: #0b2545;",
      "--color-teal: #00d1b2;",
      "--color-canvas: #f5f7fa;",
      "--text-h1: 56px;",
    ].join("\n"),
  },
];
