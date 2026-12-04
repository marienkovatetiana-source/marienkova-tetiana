// OKVADA's own UI Kit values: content of the case, not our design tokens.
// Colours are applied as inline styles, so they never become classes or tokens.
// The heading font is shown as an image (public/cases/okvada/uikit-type.webp),
// so the site does not load a font for one block.
import type { UiKit } from "../types";

const images = {
  type: {
    src: "/cases/okvada/uikit-type.webp",
    width: 600,
    height: 290,
    alt: "Heading sample in Barlow: Drive modern Mercedes trucks. Get paid on time.",
  },
  buttonStates: {
    src: "/cases/okvada/uikit-button.webp",
    width: 961,
    height: 84,
    alt: "Contact us pill buttons: loading, default, hover, outline",
  },
  fieldStates: {
    src: "/cases/okvada/uikit-field.webp",
    width: 1600,
    height: 138,
    alt: "Text field in five states: default, focus, filled, error with the text Please fill in this field, disabled",
  },
  formStates: {
    src: "/cases/okvada/uikit-form-states.webp",
    width: 1600,
    height: 1003,
    alt: "Lead form in four states: default, error, sending, not sent",
  },
};

export const uiKit: UiKit = {
  lead: "The working pieces with their states. Token names are the same in Figma and in the code.",
  colors: [
    { name: "navy", value: "#0b2545" },
    { name: "teal", value: "#00d1b2" },
    { name: "teal-text", value: "#00796b" },
    { name: "canvas", value: "#f5f7fa" },
    { name: "line", value: "#dce2ea" },
    { name: "danger", value: "#c8372d" },
  ],
  colorColumns: 3,
  type: {
    image: images.type,
    headingNote: "Barlow · headings",
    sample: "Modern Mercedes-Benz trucks. Salary on the 10th, every month.",
    textNote: "Inter · text. JetBrains Mono for labels and data.",
  },
  pieces: [
    {
      label: "Pill button",
      image: images.buttonStates,
      caption:
        "Default, hover and loading, in navy and as an outline. A disabled button uses aria-disabled, so it stays in the focus order.",
      wide: true,
      scrollLabel: "Button states, scrolls sideways",
    },
    {
      label: "Text field",
      image: images.fieldStates,
      caption: "Default, focus, error with a text message, disabled.",
      wide: true,
      scrollLabel: "Text field states, scrolls sideways",
    },
    {
      label: "Lead form: default, error, sending, not sent",
      image: images.formStates,
      wide: true,
      scrollLabel: "Lead form states, scrolls sideways",
    },
  ],
  result: [
    {
      label: "Mobile",
      title: "99 · 100 · 100 · 100",
      description:
        "Lighthouse on Home and Careers: performance, accessibility, best practices, SEO. The largest content paints in 2.1 s.",
    },
    {
      label: "Desktop",
      title: "100 · 97–100 · 100 · 100",
      description:
        "Home shows 97 because the tool reads the service cards while they fade in. The largest content paints in 0.5 s.",
    },
  ],
  accessibility: [
    {
      label: "Small screens",
      title: "Works from 320 px",
      description:
        "Body text is 16 px, and the driver page speaks in plain words.",
    },
    {
      label: "Touch and focus",
      title: "Easy to tap and see",
      description:
        "Buttons are 48 px high, small links get a 44 px tap area, and every control shows a focus ring.",
    },
    {
      label: "Errors",
      title: "Said in words",
      description:
        "A red border and a message under the field, tied to it for screen readers.",
    },
    {
      label: "Motion",
      title: "Off when asked",
      description: "Reveals and card stacks switch off for reduced motion.",
    },
  ],
};
