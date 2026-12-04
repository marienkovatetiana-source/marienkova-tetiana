import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { DisclosureRow } from "./DisclosureRow";

const meta = {
  title: "Components/DisclosureRow",
  component: DisclosureRow,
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
Рядок списку, що розкривається.

**Параметри**
- \`title\`, \`meta\`, \`children\` (текст).
- \`defaultOpen\`.
- \`disabled\`, \`disabledReason\`.

**Варіанти й стани**
- default: назва \`ink\`, значок «+».
- hover: назва \`accent-deep\`.
- focus: контур \`ink\`.
- відкритий: значок «−», текст видно, \`aria-expanded\`.
- disabled: \`aria-disabled\`, текст \`ink-muted\`, пояснення під рядком.

**Токени**
- \`line\`, \`ink\`, \`ink-muted\`, \`accent-deep\`, \`accent\`; \`text-heading\`, \`text-caption\`, \`text-body\`; \`rounded-control\`; \`py-4\`, \`gap-4\`.

**Коли використовувати**
Список досвіду в «Experience». Можна відкрити кілька рядків.

**Коли не використовувати**
Не для важливого тексту, який має бути видно одразу.

**Як брати в код**
\`\`\`tsx
<DisclosureRow title="Content and SMM" meta="~4 years">Content and social media for a beauty salon.</DisclosureRow>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    meta: { control: "text" },
    children: { control: "text" },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    defaultOpen: { control: "boolean" },
  },
  args: {
    title: "Web and UI/UX design",
    meta: "1 year",
    children:
      "Multi-page websites from scratch for companies that had no site.",
    defaultOpen: false,
    disabled: false,
    disabledReason: "Details are coming soon.",
  },
} satisfies Meta<typeof DisclosureRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <DisclosureRow key={String(args.defaultOpen)} {...args} />,
};
