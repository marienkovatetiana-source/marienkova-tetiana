import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StackCard } from "./StackCard";

const meta = {
  title: "Components/StackCard",
  component: StackCard,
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
A card with a number, title and text: the Approach cards and the call to action in the reviews stack.

**Props**
- \`number\`: optional number.
- \`title\`, \`text\`.
- \`tone\`: \`surface\` (default), \`accent\` for a call to action, \`ink\` for a dark accent card (\`surface-night\`).
- \`children\`: the action.

**Variants and states**
The card is not clickable; the button inside has the states.

**Tokens**
- \`surface\`, \`accent\`, \`line\`, \`ink\`, \`ink-muted\`; \`text-heading\`, \`text-display\`, \`text-body\`; \`rounded-card\`; \`p-8\`, \`gap-4\`.

**When to use**
For decisions in a row and for the call to action in a stack; the section makes it sticky.

**When not to use**
Not for reviews or projects.

**How to use in code**
\`\`\`tsx
<StackCard number="01" title="Research before screens" text="..." />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    number: { control: "text" },
    title: { control: "text" },
    text: { control: "text" },
    tone: { control: "inline-radio", options: ["surface", "accent", "ink"] },
    children: { control: false },
  },
  args: {
    number: "01",
    title: "Research before screens",
    text: "I move the design into code myself.",
    tone: "surface",
  },
} satisfies Meta<typeof StackCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
