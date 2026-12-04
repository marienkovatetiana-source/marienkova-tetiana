// VISEORI's own UI Kit values: content of the case, not our design tokens.
// Colours are applied as inline styles, so they never become classes or tokens.
// The heading font is shown as an image (public/cases/viseori/uikit-type.webp),
// so the site does not load a font for one block.
import type { UiKit } from "../types";

const images = {
  type: {
    src: "/cases/viseori/uikit-type.webp",
    width: 660,
    height: 288,
    alt: "Heading sample in Manrope: Web development, SEO and ads for business",
  },
  formStates: {
    src: "/cases/viseori/uikit-form-states.webp",
    width: 1312,
    height: 913,
    alt: "Request form in two states: default, and with error messages under the name, phone and email fields",
  },
  buttonStates: {
    src: "/cases/viseori/uikit-button.webp",
    width: 1076,
    height: 420,
    alt: "Contact us buttons: primary and secondary, large and small, in default, hover, focus and disabled states",
  },
};

export const uiKit: UiKit = {
  lead: "Eight colour tokens, two typefaces, buttons and the request form with their states.",
  colors: [
    { name: "bg", value: "#060b14" },
    { name: "surface", value: "#03060c" },
    { name: "line", value: "#273247" },
    { name: "line-strong", value: "#5a6a88" },
    { name: "text", value: "#f5f7fa" },
    { name: "text-soft", value: "#a3adbb" },
    { name: "accent", value: "#c9f559" },
    { name: "accent-alt", value: "#7e96e8" },
  ],
  colorColumns: 2,
  type: {
    image: images.type,
    rounded: true,
    headingNote: "Manrope · headings",
    sample: "We build websites and online stores and promote them on Google.",
    textNote: "Inter · text",
  },
  pieces: [
    {
      label: "Button",
      image: images.buttonStates,
      caption:
        "Primary and secondary, large and small: default, hover, focus, disabled.",
      wide: true,
      scrollLabel: "Button states, scrolls sideways",
      rounded: true,
    },
    {
      label: "Request form: default, errors",
      image: images.formStates,
      caption: "Name is required, plus a phone number or an email.",
      wide: true,
      scrollLabel: "Request form states, scrolls sideways",
      rounded: true,
    },
  ],
  result: [
    {
      label: "Lighthouse",
      title: "100 · 100 · 100",
      description:
        "Performance, best practices and SEO on seven pages of the live site, mobile and desktop. The largest content paints within 1.2 s.",
    },
    {
      label: "Lighthouse",
      title: "96–100",
      description: "Accessibility on the same pages.",
    },
  ],
  accessibility: [
    {
      label: "Contrast",
      title: "Readable on dark",
      description:
        "On the page background, main text is 18:1, secondary text 8.7:1, lime 15.7:1 and blue 7:1.",
    },
    {
      label: "Small screens",
      title: "Works from 320 px",
      description: "Body text is 16 px, with no sideways scroll of the page.",
    },
    {
      label: "Touch and focus",
      title: "Easy to tap and see",
      description:
        "Main buttons are at least 48 px high, and keyboard focus is visible.",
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
      description: "Scroll animations switch off for reduced motion.",
    },
  ],
};
