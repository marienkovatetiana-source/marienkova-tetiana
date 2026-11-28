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
Картка-цитата з дією.

**Параметри**
- \`quote\`: текст.
- \`children\`: дія.

**Варіанти й стани**
Варіант один, сама не клікабельна; стани має кнопка.

**Токени**
- \`surface\`, \`line\`, \`ink\`; \`text-lead\`; \`rounded-card\`; \`p-8\`, \`gap-6\`.

**Коли використовувати**
У секції «Experience».

**Коли не використовувати**
Для відгуків є \`ReviewCard\`.

**Як брати в код**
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
