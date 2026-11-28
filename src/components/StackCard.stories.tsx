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
Картка з номером, заголовком і текстом: картки секції «Approach» і картка-заклик у стосі відгуків.

**Параметри**
- \`number\`: номер, необов'язковий.
- \`title\`, \`text\`.
- \`tone\`: \`surface\` (за замовчуванням) або \`accent\` для картки-заклику, \`ink\` для темної картки-акценту (\`surface-night\`).
- \`children\`: дія.

**Варіанти й стани**
Два фони. Сама не клікабельна; стани має кнопка всередині.

**Токени**
- \`surface\`, \`accent\`, \`line\`, \`ink\`, \`ink-muted\`; \`text-heading\`, \`text-display\`, \`text-body\`; \`rounded-card\`; \`p-8\`, \`gap-4\`.

**Коли використовувати**
Для рішень у ряд і для картки-заклику в стосі; липкість задає секція.

**Коли не використовувати**
Не для відгуків і робіт.

**Як брати в код**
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
