import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StackCounter } from "./StackCounter";

const meta = {
  title: "Components/StackCounter",
  component: StackCounter,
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
A stack counter "01 / 03".

**Props**
- \`current\`: the current number.
- \`total\`: how many in all.

**Variants and states**
One variant, not clickable. Hidden from screen readers.

**Tokens**
- \`ink\`, \`ink-muted\`; \`text-display\`, \`font-display\`.

**When to use**
Next to a stack from \`lg\`.

**When not to use**
Not as the only source of the number: the cards must have numbers.

**How to use in code**
\`\`\`tsx
<StackCounter current={1} total={3} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    current: { control: { type: "number", min: 1 } },
    total: { control: { type: "number", min: 1 } },
  },
  args: {
    current: 1,
    total: 3,
  },
} satisfies Meta<typeof StackCounter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
