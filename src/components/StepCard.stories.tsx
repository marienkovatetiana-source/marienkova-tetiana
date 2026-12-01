import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/plantin-cover.jpg";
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
- \`image\`: необов'язкова картинка між заголовком і текстом (\`src\`, \`alt\`; для адреси рядком ще \`width\` і \`height\`).
- \`code\` і \`codeLabel\`: необов'язковий блок коду й його доступна назва.
- \`tone\`: \`canvas\` (світла) або \`ink\` (темна, \`surface-night\`).

**Варіанти й стани**
- default: \`canvas\`, межа \`line\`; від \`lg\` з мишею текст прозорий.
- hover і focus: межа \`ink-muted\`, заголовок \`accent-deep\`, текст проявляється.
- менше \`lg\` і на дотикових пристроях: текст видно завжди.
- темна (\`tone="ink"\`): ролі кольорів перевернуті; при hover і focus заголовок \`accent\` (лайм), бо \`accent-deep\` на чорному не читається.
- disabled немає: картка не виконує дії.

**Токени**
- \`canvas\`, \`surface\` (блок коду), \`line\`, \`ink\`, \`ink-muted\`, \`accent-deep\`; \`text-caption\` (код); \`text-label\`, \`text-heading\`, \`text-body\`; \`rounded-card\`; \`p-6\`, \`gap-3\`.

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
    tone: { control: "inline-radio", options: ["canvas", "ink"] },
    code: { control: "text" },
    codeLabel: { control: "text" },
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

export const WithImage: Story = {
  args: {
    title: "Research",
    text: "Simulated interviews with five roles, built on my years inside the studio.",
    image: { src: cover, alt: "Cover of the Plantin Beauty Studio project" },
  },
};

export const DarkWithCode: Story = {
  args: {
    number: 5,
    title: "Code",
    tone: "ink",
    code: "/* tokens.css */\n--action-primary: #001965;",
    codeLabel: "Part of tokens.css",
    text: "HTML, CSS and JavaScript with Vite.",
  },
};
