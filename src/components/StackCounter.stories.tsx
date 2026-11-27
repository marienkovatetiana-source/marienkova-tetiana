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
Лічильник стосу «01 / 03».

**Параметри**
- \`current\`: поточний номер.
- \`total\`: всього.

**Варіанти й стани**
Варіант один, не клікабельний. Прихований від скрінрідера.

**Токени**
- \`ink\`, \`ink-muted\`; \`text-display\`, \`font-display\`.

**Коли використовувати**
Поруч зі стосом від \`lg\`.

**Коли не використовувати**
Не як єдине джерело номера: номери мають бути в картках.

**Як брати в код**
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
