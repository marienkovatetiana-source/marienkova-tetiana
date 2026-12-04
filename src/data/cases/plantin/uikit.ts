// Plantin's own UI Kit values: content of the case, not our design tokens.
// Colours are applied as inline styles, so they never become classes or tokens.
// The heading font is shown as an image (public/cases/plantin/uikit-type.webp),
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
    src: "/cases/plantin/uikit-type.webp",
    width: 760,
    height: 200,
    alt: "Heading sample in Anonymous Pro: YOUR RITUALS. OUR EXPERTISE.",
  },
  buttonStates: {
    src: "/cases/plantin/uikit-button-states.webp",
    width: 1120,
    height: 400,
    alt: "Book now buttons, primary and secondary, large and medium, in five states: default, hover, pressed, focus, disabled",
  },
  fieldStates: {
    src: "/cases/plantin/uikit-field-states.webp",
    width: 1911,
    height: 143,
    alt: "Text field Full name in five states: default, focus, filled, error with the text Please enter your name, disabled",
  },
  helperRow: {
    src: "/cases/plantin/uikit-helper-row.webp",
    width: 1196,
    height: 492,
    alt: "Which one do I need row, default and hover states",
  },
};
