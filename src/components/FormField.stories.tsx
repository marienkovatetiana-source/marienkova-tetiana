import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
A text field with a label for forms: name, email, message. The label is always above the field, the error text below it.

**Props**
- \`label\`: the label above the field (required).
- \`multiline\`: a multi-line field (\`textarea\`), height from \`rows\` (6 by default), can be resized vertically.
- \`hint\`: a hint under the field (for example a counter); in the error state the error text replaces it.
- \`id\`: your own field \`id\` for links from an error summary.
- \`autoComplete\`: browser autofill.
- \`defaultValue\`: the field value; a non-empty value is the "filled" state.
- \`error\`: the error state.
- \`errorText\`: the error text under the field, shown together with \`error\`.
- \`disabled\`: a disabled field.
- other \`input\` attributes (\`name\`, \`type\`, \`placeholder\`, \`onChange\`) are passed on.

**Variants and states**
- default: \`ink-muted\` border, \`canvas\` background, \`ink\` text, \`ink-muted\` placeholder.
- hover: the border turns \`ink\`.
- focus: an \`ink\` outline with an offset, visible when moving with Tab; the border stays \`ink\` while the field has focus.
- active: \`ink\` border.
- State changes take 200 ms (\`duration-200\`, \`ease-out\`); no GSAP, Tailwind only.
- filled: the same as default, with \`ink\` text.
- error: \`danger\` border, an error icon and \`danger\` text under the field (screen readers hear "Error:"), the hint is hidden; the field gets \`aria-invalid\` and is linked to the error with \`aria-describedby\`.
- disabled: \`surface\` fill, \`ink-muted\` text, "not allowed" cursor, \`ink-muted\` label; the field does not take focus.

Single-line and multi-line fields have the same states.

**Tokens**
- Colours: \`ink\`, \`ink-muted\`, \`canvas\`, \`surface\`, \`danger\`.
- Text: label \`text-label\` with \`font-display\`; value \`text-body\` with \`font-text\`; hint and error \`text-caption\`.
- Corners: \`rounded-control\`; the multi-line field \`rounded-card\`.
- Spacing: field \`px-4 py-3\`, gap between label, field, hint and error \`gap-2\`.

**When to use**
For text in a form: name, email, subject; \`multiline\` for a message. Every field has a label.

**When not to use**
Do not replace the label with a placeholder: it disappears when typing starts. Always explain an error in words, not by colour only.

**How to use in code**
\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Name" name="name" placeholder="Your name" />
<FormField label="Email" type="email" error errorText="Enter a valid email." />
<FormField label="Message" multiline hint="0 / 1000" />
<FormField label="Name" disabled defaultValue="Tetiana" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    defaultValue: { control: "text", name: "defaultValue" },
    multiline: { control: "boolean" },
    hint: { control: "text" },
    id: { control: "text" },
    autoComplete: { control: "text" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Name",
    placeholder: "Your name",
    defaultValue: "",
    multiline: false,
    hint: "",
    error: false,
    errorText: "Enter your name.",
    disabled: false,
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

// key makes the field redraw when the value is changed in Controls:
// an uncontrolled input ignores later changes of defaultValue.
export const Playground: Story = {
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
};
