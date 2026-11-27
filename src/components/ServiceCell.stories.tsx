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
Клітинка сітки сервісів: мітка, назва, опис.

**Параметри**
- \`label\`: мітка (показується великими літерами).
- \`title\`: назва.
- \`description\`: один рядок.

**Варіанти й стани**
Варіант один, не клікабельна, інтерактивних станів немає.

**Токени**
- \`canvas\`, \`ink\`, \`ink-muted\`; \`text-label\`, \`text-heading\`, \`text-body\`; \`p-6\`, \`gap-3\`.

**Коли використовувати**
У сітці секції «What I do»: лінії між клітинками й рамку задає сітка.

**Коли не використовувати**
Не для клікабельних карток.

**Як брати в код**
\`\`\`tsx
<ServiceCell label="Design" title="UI/UX design" description="Interfaces built around a clear user path." />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    title: { control: "text" },
    description: { control: "text" },
  },
  args: {
    label: "Design",
    title: "UI/UX design",
    description: "Interfaces built around a clear user path.",
  },
} satisfies Meta<typeof ServiceCell>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
