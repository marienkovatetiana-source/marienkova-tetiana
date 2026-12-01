import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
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
    // `usePathname` works in a story only with the App Router turned on.
    nextjs: { appDirectory: true, navigation: { pathname: "/about" } },
    docs: {
      description: {
        component: `
Меню сайту: Work, About, Contact. На широкому екрані пункти в ряд, на вузькому меню згортається в кнопку з іконкою.

**Параметри**
- \`items\`: список пунктів \`{ id, label, href }\`; за замовчуванням Work (\`/#work\`), About (\`/about\`), Contact (\`/contact\`).
- \`menuActions\`: дії під пунктами у згорнутому меню; від \`lg\` не показуються.
- \`activeId\`: \`id\` пункту, який активний незалежно від адреси (сторінка кейсу позначає Work).

Активний пункт компонент визначає сам за поточною адресою (\`usePathname\`). На \`/\` активного пункту в меню немає: головну позначає ім'я в \`Header\`.

**Варіанти й стани**
Пункт має стани:
- default: текст \`ink-muted\`.
- hover: текст \`accent-deep\` (зелений), без заливки.
- focus: контур \`ink\` з відступом, видно при навігації клавішею Tab.
- активний: заливка \`ink\`, текст \`accent\`, атрибут \`aria-current="page"\`.

Вузький екран (менше брейкпоінта \`lg\`): пункти сховані повністю, видно кнопку з іконкою й доступною назвою «Menu»; іконка міняється за \`aria-expanded\`. Відкрите меню — плашка \`canvas\` з межею \`line\` і кутами \`rounded-card\`, вона лежить поверх контенту й не зсуває сторінку; сторінка під ним не прокручується. Закривається клавішею Escape (фокус повертається на кнопку), кліком поза меню, вибором пункту, зміною адреси або повторним натисненням кнопки (Enter і пробіл теж працюють). Ролей \`menu\` і \`menuitem\` немає: це disclosure за W3C APG. Кнопка має \`aria-expanded\` і \`aria-controls\`.

**Токени**
- Кольори: \`ink\`, \`ink-muted\`, \`accent-deep\`, \`accent\`, \`canvas\`, \`line\`.
- Текст: \`text-label\` з \`font-display\`.
- Кути: \`rounded-control\` (пункти, кнопка), \`rounded-card\` (відкрите меню).
- Відступи: кнопка \`p-4\` (поле натискання не менше 44×44), пункт \`px-4 py-4\` (на широкому \`py-2\`), риска над діями \`border-line\` і \`pt-2\`, проміжок між пунктами \`gap-2\`, поле плашки \`p-3\`.

**Коли використовувати**
Для головного меню сайту в шапці. Одне меню на сторінку. Кнопка згорнутого меню стоїть праворуч у шапці: відкрите меню вирівнюється по її правому краю.

**Коли не використовувати**
Дії на кшталт «Resume» чи «LinkedIn» не роби пунктами меню: передавай кнопки в \`menuActions\`. Не став більше п'яти пунктів.

**Як брати в код**
\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation />
\`\`\`

Вузький екран дивись у Storybook через Viewport у тулбарі.
`,
      },
    },
  },
  argTypes: {
    items: { control: false },
    menuActions: { control: false },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const onPage = (pathname: string) => ({
  nextjs: { appDirectory: true, navigation: { pathname } },
});
const narrow = { viewport: { value: "mobile1" } };

export const Playground: Story = {};

export const ActiveHome: Story = { parameters: onPage("/") };
export const ActiveAbout: Story = { parameters: onPage("/about") };
export const ActiveContact: Story = { parameters: onPage("/contact") };
// A page of a section that has its own address: the item is set by `activeId`.
export const ActiveById: Story = {
  args: { activeId: "work" },
  parameters: onPage("/work/plantin-beauty"),
};

export const MenuClosed: Story = { globals: narrow };

export const MenuOpen: Story = {
  globals: narrow,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Menu" });
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
  },
};
