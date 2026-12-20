import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
A button for the main actions on a page: "View work", "Resume", "Write to me".

**Props**
- \`variant\`: \`primary\` (default), \`secondary\`, \`ghost\` or \`soft\`.
- \`size\`: \`md\` (default) or \`lg\`.
- \`disabled\`: a disabled button (off by default).
- \`disabledReason\`: the explanation under a disabled button.
- \`arrow\`: a round arrow icon after the text (\`accent-deep\` circle, \`accent\` arrow; on the primary button the colours swap on hover). It turns 45° on hover and focus.
- other button or link attributes (\`onClick\`, \`type\`, \`aria-*\`) are passed on.

**Variants**
- \`primary\`: \`accent\` fill, \`ink\` text. One per block, the main action.
- \`secondary\`: no fill, \`ink-muted\` border, \`ink\` text. For second actions next to the main one.
- \`ghost\`: \`ink-muted\` text only, no border or fill. For third actions.
- \`soft\`: \`surface\` fill with the soft \`shadow-soft\`. For an action in the header (Resume).

**States**
- default: the colours of the variant.
- hover: primary turns \`accent-deep\` with \`accent\` text; secondary, ghost and soft get an \`accent\` fill.
- focus: an \`ink\` outline with an offset, visible when moving with Tab.
- active: the button shrinks to 95% for a moment (\`active:scale-95\`); off with reduced motion.
- State changes take 200 ms (\`duration-200\`, \`ease-out\`), the arrow turns in the same time. No GSAP, Tailwind only.
- disabled: \`aria-disabled\`, \`surface\` fill, \`line\` border, \`ink-muted\` text. The button stays focusable, a click does nothing, and the reason is linked with \`aria-describedby\`.

**Tokens**
- Colours: \`accent\`, \`accent-deep\`, \`ink\`, \`ink-muted\`, \`canvas\`, \`surface\`, \`line\`.
- Shadow: \`shadow-soft\` (variant \`soft\`).
- Text: \`text-button\`, \`font-display\`; the reason: \`text-caption\`, \`font-text\`.
- Corners: \`rounded-control\`.
- Spacing: \`md\` is \`px-6 py-3\`, \`lg\` is \`px-8 py-4\`, gap to the reason \`gap-2\`.

**When to use**
For an action: open, send. One primary button per screen or block. To go to a page or an anchor pass \`href\`: it is a link that looks like a button.

**When not to use**
Do not put several primary buttons side by side. Never disable a button without a reason: always add \`disabledReason\`.

**How to use in code**
\`\`\`tsx
import { Button } from "@/components/Button";

<Button variant="primary" size="lg">View work</Button>
<Button variant="secondary">Resume</Button>
<Button href="#work" size="lg" arrow>View work</Button>
<Button disabled disabledReason="Fill in the form to send it.">Send</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "ghost", "soft"],
    },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    arrow: { control: "boolean" },
    href: {
      control: "text",
      description: "Empty: a button; with an address: a link.",
    },
  },
  args: {
    children: "View work",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "Fill in the form to send it.",
    arrow: false,
    href: "",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
