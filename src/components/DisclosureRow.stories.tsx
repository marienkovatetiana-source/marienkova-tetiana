import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DisclosureRow } from "./DisclosureRow";

const meta = {
  title: "Components/DisclosureRow",
  component: DisclosureRow,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full md:w-1/2">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
A list row that opens.

**Props**
- \`title\`, \`meta\`, \`children\` (text).
- \`defaultOpen\`.
- \`disabled\`, \`disabledReason\`.

**Variants and states**
- default: \`ink\` title, "+" sign.
- hover: \`accent-deep\` title.
- focus: an \`ink\` outline.
- open: "−" sign, the text is visible, \`aria-expanded\`.
- disabled: \`aria-disabled\`, \`ink-muted\` text, the reason under the row.

**Tokens**
- \`line\`, \`ink\`, \`ink-muted\`, \`accent-deep\`, \`accent\`; \`text-heading\`, \`text-caption\`, \`text-body\`; \`rounded-control\`; \`py-4\`, \`gap-4\`.

**When to use**
A list of experience. Several rows can be open.

**When not to use**
Not for important text that must be visible at once.

**How to use in code**
\`\`\`tsx
<DisclosureRow title="Content and SMM" meta="~4 years">Content and social media for a beauty salon.</DisclosureRow>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    meta: { control: "text" },
    children: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    defaultOpen: { control: "boolean" },
  },
  args: {
    title: "Web and UI/UX design",
    meta: "1 year",
    children:
      "Multi-page websites from scratch for companies that had no site.",
    defaultOpen: false,
    disabled: false,
    disabledReason: "Details are coming soon.",
  },
} satisfies Meta<typeof DisclosureRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <DisclosureRow key={String(args.defaultOpen)} {...args} />,
};
