// OKVADA's own UI Kit values: content of the case, not our design tokens.
// Colours are applied as inline styles, so they never become classes or tokens.
// The heading font is shown as an image (public/cases/okvada/uikit-type.webp),
// so the site does not load a font for one block.
export const okvadaColors = [
  { name: "navy", value: "#0b2545" },
  { name: "teal", value: "#00d1b2" },
  { name: "teal-text", value: "#00796b" },
  { name: "canvas", value: "#f5f7fa" },
  { name: "line", value: "#dce2ea" },
  { name: "danger", value: "#c8372d" },
];

export const okvadaImages = {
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
