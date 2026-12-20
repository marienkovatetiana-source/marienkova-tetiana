import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ServiceCell } from "./ServiceCell";

const meta = {
  title: "Components/ServiceCell",
  component: ServiceCell,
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
A cell of the services grid: label, title, description and optional tags.

**Props**
- \`label\`: a label (shown in capitals).
- \`title\`: the title.
- \`description\`: one line.
- \`tags\`: optional list of tags (\`Tag\`) at the bottom of the cell.

**Variants and states**
One variant, not clickable, no interactive states.

**Tokens**
- \`canvas\`, \`ink\`, \`ink-muted\`; \`text-label\`, \`text-heading\`, \`text-body\`; \`p-6\`, \`gap-3\`; tags: \`gap-2\`, \`pt-3\`.

**When to use**
In the "What I do" grid: the grid draws the lines and the frame.

**When not to use**
Not for clickable cards.

**How to use in code**
\`\`\`tsx
<ServiceCell label="Design" title="UI/UX design" description="Interfaces built around a clear user path." tags={["Figma", "Storybook"]} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    title: { control: "text" },
    description: { control: "text" },
    tags: { control: "object" },
  },
  args: {
    label: "Design",
    title: "UI/UX design",
    description: "Interfaces built around a clear user path.",
    tags: ["Figma", "Storybook"],
  },
} satisfies Meta<typeof ServiceCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
