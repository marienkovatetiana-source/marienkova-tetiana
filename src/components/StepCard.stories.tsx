import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StepCard } from "./StepCard";

const meta = {
  title: "Components/StepCard",
  component: StepCard,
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
Картка кроку процесу.

**Параметри**
- \`number\`: номер.
- \`title\`: заголовок.
- \`text\`: текст, завжди є в розмітці.

**Варіанти й стани**
- default: \`canvas\`, межа \`line\`; від \`lg\` з мишею текст прозорий.
- hover і focus: межа \`ink-muted\`, заголовок \`accent-deep\`, текст проявляється.
- менше \`lg\` і на дотикових пристроях: текст видно завжди.
- disabled немає: картка не виконує дії.

**Токени**
- \`canvas\`, \`line\`, \`ink\`, \`ink-muted\`, \`accent-deep\`; \`text-label\`, \`text-heading\`, \`text-body\`; \`rounded-card\`; \`p-6\`, \`gap-3\`.

**Коли використовувати**
Для кроків у «How I work».

**Коли не використовувати**
Не для посилань і кнопок.

**Як брати в код**
\`\`\`tsx
<StepCard number={1} title="Competitor research" text="I start with competitor analysis to understand the market." />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    number: { control: "number" },
    title: { control: "text" },
    text: { control: "text" },
  },
  args: {
    number: 1,
    title: "Competitor research",
    text: "I start with competitor analysis to understand the market.",
  },
} satisfies Meta<typeof StepCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
