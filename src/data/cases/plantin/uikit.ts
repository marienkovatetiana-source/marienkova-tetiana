// Plantin's own UI Kit values: content of the case, not our design tokens.
// Colours are applied as inline styles, so they never become classes or tokens.
// The heading font is shown as an image (public/cases/plantin/uikit-type.png),
// so the site does not load a font for one block.
export const plantinColors = [
  { name: "action-primary", value: "#001965" },
  { name: "accent-spark", value: "#c2188f" },
  { name: "decor-slab", value: "#8da4ef" },
  { name: "bg-inverse", value: "#2f3a5c" },
  { name: "text-primary", value: "#263241" },
  { name: "slab-light", value: "#f4f9ff" },
];

export const plantinImages = {
  type: {
    src: "/cases/plantin/uikit-type.png",
    width: 760,
    height: 200,
    alt: "Heading sample in Anonymous Pro: YOUR RITUALS. OUR EXPERTISE.",
  },
  buttons: {
    src: "/cases/plantin/uikit-buttons.webp",
    width: 768,
    height: 124,
    alt: "Book now buttons, primary and secondary",
  },
  helperRow: {
    src: "/cases/plantin/uikit-helper-row.webp",
    width: 1196,
    height: 492,
    alt: "Which one do I need row, default and hover states",
  },
};
