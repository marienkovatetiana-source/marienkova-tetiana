import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";
import { QuoteCard } from "./QuoteCard";

const meta = {
  title: "Components/QuoteCard",
  component: QuoteCard,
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
A quote card with an action.

**Props**
- \`quote\`: the text.
- \`children\`: the action.

**Variants and states**
One variant; the card is not clickable, the button has the states.

**Tokens**
- \`surface\`, \`line\`, \`ink\`; \`text-lead\`; \`rounded-card\`; \`p-8\`, \`gap-6\`.

**When to use**
In the experience section.

**When not to use**
For reviews use \`ReviewCard\`.

**How to use in code**
\`\`\`tsx
<QuoteCard quote="..."><Button href="#" variant="soft">Resume</Button></QuoteCard>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    quote: { control: "text" },
    children: { control: false },
  },
  args: {
    quote: "I design and code interfaces that turn visitors into customers.",
  },
} satisfies Meta<typeof QuoteCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <QuoteCard {...args}>
      <Button href="#" variant="soft">
        Resume
      </Button>
    </QuoteCard>
  ),
};
