import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Tag } from "./Tag";

const meta = {
  title: "Components/Tag",
  component: Tag,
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
A pill tag without the lime dot.

**Props**
- \`children\`: text.
- \`tone\`: \`light\` (default) or \`dark\`.

**Variants and states**
\`light\`: \`canvas\` background, \`line\` border, \`ink\` text. \`dark\`: no fill, \`canvas\` border and text, for an \`ink\` background. Not clickable, so no hover, focus or disabled state.

**Tokens**
- \`canvas\`, \`line\`, \`ink\`; \`text-label\`, \`font-display\`; \`rounded-control\`; \`px-4 py-2\`.

**When to use**
Short notes on work cards.

**When not to use**
For section names use \`Badge\`.

**How to use in code**
\`\`\`tsx
<Tag>SEO</Tag>
<Tag tone="dark">Lead generation</Tag>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    children: { control: "text" },
    tone: { control: "inline-radio", options: ["light", "dark"] },
  },
  args: {
    children: "Corporate website",
    tone: "light",
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className={args.tone === "dark" ? "rounded-card bg-ink p-6" : "p-6"}>
      <Tag {...args} />
    </div>
  ),
};
