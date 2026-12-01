// Process steps of the Plantin case. Texts are copied from the case canvas.
// The code sample shows Plantin's own tokens: content of the case, not our tokens.
export const processSteps = [
  {
    title: "Research",
    text: "Simulated interviews with five roles, built on my years inside the studio. Five pain points, six design principles.",
    image: {
      src: "/cases/plantin/process-1-research.webp",
      width: 1400,
      height: 788,
      alt: "Figma frame: pain points mapped to design principles",
    },
  },
  {
    title: "User flow",
    text: "A sitemap with one template per treatment and per course. Six flows, each ending in a booking or an application.",
    image: {
      src: "/cases/plantin/process-2-user-flow.webp",
      width: 1400,
      height: 788,
      alt: "Figma frame: six user flows",
    },
  },
  {
    title: "Wireframes",
    text: "Grey boxes for every page, then a heuristic review. The structure was fixed before any colour.",
    image: {
      src: "/cases/plantin/process-3-wireframes.webp",
      width: 1400,
      height: 612,
      alt: "Wireframe of the Which one do I need block",
    },
  },
  {
    title: "UI",
    text: "Desktop and mobile for every page, plus states: menu, cookie banner, errors, 404.",
    image: {
      src: "/cases/plantin/process-4-ui.webp",
      width: 1400,
      height: 875,
      alt: "Final UI of the home page, first screen",
    },
  },
  {
    title: "Code",
    text: "HTML, CSS and JavaScript with Vite, hosted on GitHub Pages. Images in WebP and JPEG in several sizes.",
    tone: "ink" as const,
    codeLabel: "Part of tokens.css",
    code: [
      "/* tokens.css · names match Figma */",
      "--bg-inverse: #2f3a5c;",
      "--action-primary: #001965;",
      "--accent-spark: #c2188f;",
      "--decor-slab: #8da4ef;",
    ].join("\n"),
  },
];
