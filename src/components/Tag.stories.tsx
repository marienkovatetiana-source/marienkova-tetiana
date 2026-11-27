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
Тег-пігулка без лаймової крапки.

**Параметри**
- \`children\`: текст.
- \`tone\`: \`light\` (за замовчуванням) або \`dark\`.

**Варіанти й стани**
\`light\`: фон \`canvas\`, межа \`line\`, текст \`ink\`. \`dark\`: без заливки, межа й текст \`canvas\`, для фону \`ink\`. Не клікабельний, тому станів hover, focus, disabled немає.

**Токени**
- \`canvas\`, \`line\`, \`ink\`; \`text-label\`, \`font-display\`; \`rounded-control\`; \`px-4 py-2\`.

**Коли використовувати**
Короткі позначки на картках робіт.

**Коли не використовувати**
Для назв секцій є \`Badge\`.

**Як брати в код**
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
