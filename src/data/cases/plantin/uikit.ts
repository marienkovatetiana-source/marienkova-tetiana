// Plantin's own UI Kit values: content of the case, not our design tokens.
// Colours are applied as inline styles, so they never become classes or tokens.
// The heading font is shown as an image (public/cases/plantin/uikit-type.webp),
// so the site does not load a font for one block.
import type { UiKit } from "../types";

const images = {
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

export const uiKit: UiKit = {
  lead: "The working pieces with their states. Token names are the same in Figma and in the code.",
  colors: [
    { name: "action-primary", value: "#001965" },
    { name: "accent-spark", value: "#c2188f" },
    { name: "decor-slab", value: "#8da4ef" },
    { name: "bg-inverse", value: "#2f3a5c" },
    { name: "text-primary", value: "#263241" },
    { name: "slab-light", value: "#f4f9ff" },
  ],
  colorColumns: 3,
  type: {
    image: images.type,
    headingNote: "Anonymous Pro · headings",
    sample: "Manicure, gel polish, BIAB and gel extensions that last.",
    textNote: "Inter · text",
  },
  pieces: [
    {
      label: "Buttons: primary and secondary",
      image: images.buttonStates,
      caption: "Default, hover, pressed, focus, disabled. Large and medium.",
    },
    {
      label: "Helper row: default and hover",
      image: images.helperRow,
    },
    {
      label: "Text field",
      image: images.fieldStates,
      caption:
        "Default, focus, filled, error, disabled. On the demo site the border also darkens on hover.",
      wide: true,
      scrollLabel: "Text field states, scrolls sideways",
    },
  ],
  accessibility: [
    {
      label: "Contrast",
      title: "WCAG AA",
      description:
        "Body text is 13:1 on white, secondary text 7:1, the error red 6.5:1.",
    },
    {
      label: "Focus and touch",
      title: "Easy to see and tap",
      description:
        "A 2 px focus outline on every interactive element, white on dark blocks. Buttons and fields are 48 px high; FAQ rows, checkboxes and links are at least 44 px.",
    },
    {
      label: "Keyboard",
      title: "Works without a mouse",
      description:
        "A skip link and landmarks on every page. Menus, the cookie dialog and the course application close with Escape; the application keeps focus inside and gives it back.",
    },
    {
      label: "Errors",
      title: "Said in words",
      description:
        "A red border and a text message under the field, so colour is not the only signal. The field is marked invalid for screen readers.",
    },
  ],
};
