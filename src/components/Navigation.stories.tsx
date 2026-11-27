import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="flex justify-end">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
Меню сайту: Work, Services, Process, Experience, Contact. На широкому екрані пункти в ряд, на вузькому меню згортається в кнопку.

**Параметри**
- \`items\`: список пунктів \`{ id, label, href }\`; за замовчуванням п'ять пунктів сайту.
- \`activeId\`: \`id\` активного пункту; порожнє значення — активного немає.
- \`menuActions\`: дії під пунктами у згорнутому меню; від \`lg\` не показуються.

**Варіанти й стани**
Пункт має стани:
- default: текст \`ink-muted\`.
- hover: текст \`accent-deep\` (зелений), без заливки.
- focus: контур \`ink\` з відступом, видно при навігації клавішею Tab.
- активний: заливка \`ink\`, текст \`accent\`, атрибут \`aria-current="page"\`.

Вузький екран (менше брейкпоінта \`lg\`): пункти сховані, видно кнопку «Menu». Відкрите меню — плашка \`canvas\` з межею \`line\` і кутами \`rounded-card\`, вона лежить поверх контенту й не зсуває сторінку; сторінка під ним не прокручується. Закривається клавішею Escape (фокус повертається на кнопку), кліком поза меню, вибором пункту або повторним натисненням кнопки. Кнопка має \`aria-expanded\` і \`aria-controls\`.

**Токени**
- Кольори: \`ink\`, \`ink-muted\`, \`accent-deep\`, \`accent\`, \`canvas\`, \`line\`.
- Текст: \`text-label\` з \`font-display\`.
- Кути: \`rounded-control\` (пункти, кнопка), \`rounded-card\` (відкрите меню).
- Відступи: пункт \`px-4 py-3\` (на широкому \`py-2\`), риска над діями \`border-line\` і \`pt-2\`, проміжок між пунктами \`gap-2\`, поле плашки \`p-3\`.

**Коли використовувати**
Для головного меню сайту в шапці. Одне меню на сторінку. Кнопка згорнутого меню стоїть праворуч у шапці: відкрите меню вирівнюється по її правому краю.

**Коли не використовувати**
Дії на кшталт «Resume» чи «LinkedIn» не роби пунктами меню: передавай кнопки в \`menuActions\`. Не став більше п'яти пунктів.

**Як брати в код**
\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation activeId="work" />
\`\`\`

Вузький екран дивись у Storybook через Viewport у тулбарі.
`,
      },
    },
  },
  argTypes: {
    activeId: {
      control: "select",
      options: ["", "work", "services", "process", "experience", "contact"],
      name: "activeId (активний пункт)",
    },
    items: { control: false },
    menuActions: { control: false },
  },
  args: {
    activeId: "work",
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
