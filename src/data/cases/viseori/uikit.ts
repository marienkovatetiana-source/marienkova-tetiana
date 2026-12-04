// VISEORI's own UI Kit values: content of the case, not our design tokens.
// Colours are applied as inline styles, so they never become classes or tokens.
// The heading font is shown as an image (public/cases/viseori/uikit-type.webp),
// so the site does not load a font for one block.
export const viseoriColors = [
  { name: "bg", value: "#060b14" },
  { name: "surface", value: "#03060c" },
  { name: "line", value: "#273247" },
  { name: "line-strong", value: "#5a6a88" },
  { name: "text", value: "#f5f7fa" },
  { name: "text-soft", value: "#a3adbb" },
  { name: "accent", value: "#c9f559" },
  { name: "accent-alt", value: "#7e96e8" },
];

export const viseoriImages = {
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
