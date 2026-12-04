// Process steps of the VISEORI case. The site map and the user flow are redrawn
// large from the Figma frames; wireframes come from Figma, UI from the live
// site. All in public/cases/viseori. The code sample
// shows VISEORI's own tokens: content of the case, not our tokens.
export const processSteps = [
  {
    title: "Structure",
    text: "Ten page types. The header carries the main path, secondary pages live in the footer, and the contact block is shared.",
    image: {
      src: "/cases/viseori/process-1-site-map.webp",
      width: 1200,
      height: 1294,
      alt: "Site map: Home; in the header Services, Case studies, About and Contact; in the footer Service area and Privacy policy",
    },
  },
  {
    title: "User flow",
    text: "One visitor compares services and prices, another looks for proof first. Both paths end with an enquiry.",
    image: {
      src: "/cases/viseori/process-2-paths.webp",
      width: 1200,
      height: 1536,
      alt: "Two paths to an enquiry. Compares prices: search or ad, Home, Services, Contact. Wants proof: search, Case studies, case page, contact block.",
    },
  },
  {
    title: "Wireframes",
    text: "Grey layouts of the main pages at 1440 and 390: the order of blocks without colour.",
    image: {
      src: "/cases/viseori/process-3-wireframes-form.webp",
      width: 1400,
      height: 575,
      alt: "Wireframes of Home, Services, Case studies, a case page and Contact",
    },
  },
  {
    title: "UI",
    text: "A dark interface for desktop and mobile, with Manrope for headings and Inter for text.",
    image: {
      src: "/cases/viseori/process-4-ui.webp",
      width: 1400,
      height: 875,
      alt: "Final UI of the Services page, first screen",
    },
  },
  {
    title: "Code",
    text: "Vite, Handlebars partials, CSS custom properties and plain JavaScript, hosted on Vercel.",
    tone: "ink" as const,
    codeLabel: "Part of tokens.css",
    code: [
      "/* tokens.css */",
      "--bg: #060b14;",
      "--accent: #c9f559;",
      "--accent-alt: #7e96e8;",
      "--radius-card: 20px;",
    ].join("\n"),
  },
];
