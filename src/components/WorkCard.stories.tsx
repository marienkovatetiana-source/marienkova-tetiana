import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/okvada-cover.jpg";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Картка роботи для списку проєктів: обкладинка, назва, короткий опис. Уся картка — одне посилання на сторінку кейсу.

**Параметри**
- \`title\`: назва роботи.
- \`description\`: короткий опис, тип проєкту одним рядком.
- \`cover\`: обкладинка. Картинка дизайну: імпорт з теки \`assets\`. Обкладинка кейсу з адмінки: об'єкт \`{ src, width, height }\` з реальними розмірами файла в \`public/images/work/\`.
- \`role\` і \`year\`: роль і рік; показуються одним рядком внизу картки, під тегами (\`UX/UI designer · 2026\`), необов'язкові.
- \`coverAlt\`: alt-текст обкладинки; за замовчуванням порожній, бо назва вже є в тексті посилання.
- \`href\`: адреса сторінки кейсу.
- \`layout\`: \`stacked\` (за замовчуванням), \`wide\`, \`sheet\` або \`sheet-wide\`.
- \`tone\`: фон «аркуша»: \`surface\`, \`accent\`, \`ink\`.
- \`tags\`: теги внизу «аркуша».
- \`mockup\`: показати обкладинку на екрані ноутбука. Обкладинка — звичайний скріншот сайту (близько 16:10), рамка ноутбука (\`src/assets/laptop-frame.webp\`) нерухома й лежить поверх. Діє з \`sheet\` і \`sheet-wide\`: картка не малює сіру підкладку, екран на ширину вмісту картки, основання (клавіатура) доходить до країв картки, картка стає трохи вищою. Скріншот усередині екрана дрейфує при скролі (збільшення на 10% і зсув), тому навколо вмісту скріншота потрібен запас (білі поля зверху й по боках близько 10%), інакше дрейф обріже хедер.

**Варіанти й стани**
Розкладка \`sheet\`: «аркуш» із загнутим кутом (\`fold-corner\`, \`fold-flap\`), великий заголовок, опис, обкладинка, теги \`Tag\` і стрілка; при hover і focus стрілка повертається, картка піднімається на крок \`2\`, контур фокусу навколо всієї картки. \`sheet-wide\` — такий самий «аркуш» для всієї ширини: від \`lg\` текст ліворуч, обкладинка праворуч, на вужчих екранах як \`sheet\`. Ще дві розкладки: \`stacked\` — обкладинка над текстом; \`wide\` — від \`lg\` обкладинка (2/3 ширини) й текст поруч, на вужчих екранах як \`stacked\`. Стани:
- default: заливка \`surface\`, межа \`line\`.
- hover: межа стає \`ink-muted\`, назва підкреслюється, іконка-стрілка на обкладинці повертається на 45° і міняє кольори (заливка \`accent-deep\`, стрілка \`accent\`).
- focus: контур \`ink\` з відступом, видно при навігації клавішею Tab; іконка поводиться як при hover.
- натискання (active): у \`sheet\` піднята картка опускається назад, у \`stacked\` і \`wide\` межа стає \`ink\`.
- Зміни стану тривають 200 мс (\`duration-200\`, \`ease-out\`); при зменшеному русі підйом вимкнений. Без GSAP, лише Tailwind.

**Токени**
- Кольори: \`surface\`, \`line\`, \`ink\`, \`ink-muted\`; опис і рядок «роль · рік» у «аркуші» приглушені: на \`surface\` \`ink-muted\`, на \`accent\` \`ink\` з прозорістю 70% (\`ink-muted\` на лаймі дає контраст лише близько 3,9:1), на \`ink\` \`canvas\` з прозорістю 70%; іконка: \`accent\` (скло), \`accent-deep\`, \`canvas\` (межа).
- Текст: назва \`text-heading\` (в «аркуші» від \`md\` \`text-section\`) з \`font-display\`; роль і рік \`text-label\` з \`font-text\`; опис \`text-body\` з \`font-text\`.
- Ефекти: \`backdrop-blur-glass\` (скло іконки).
- Кути: \`rounded-card\` (картка й обкладинка), \`rounded-control\` (іконка).
- Пропорція обкладинки: \`aspect-cover\`.
- Відступи: поле картки \`p-3\`, проміжок між обкладинкою й текстом \`gap-4\`, між назвою й описом \`gap-2\`, поля тексту \`px-2 pb-2\`.

**Коли використовувати**
У списку обраних робіт на головній і на сторінці «Роботи». На головній картки \`wide\` стоять одна під одною.

**Коли не використовувати**
Не став усередину картки інші кнопки чи посилання: уся картка вже є посиланням. Для іншого контенту (стаття, послуга) краще окремий компонент.

**Як брати в код**
\`\`\`tsx
import cover from "@/assets/okvada.jpg";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="OKVADA"
  description="Corporate website for a transport company"
  cover={cover}
  href="/work/okvada"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    role: { control: "text" },
    year: { control: "number" },
    href: { control: "text" },
    layout: {
      control: "inline-radio",
      options: ["stacked", "wide", "sheet", "sheet-wide"],
    },
    tone: { control: "inline-radio", options: ["surface", "accent", "ink"] },
    tags: { control: "object" },
    coverAlt: { control: "text" },
    mockup: { control: "boolean" },
    cover: { control: false },
  },
  args: {
    title: "OKVADA",
    description: "Corporate website for a transport company",
    role: "UX/UI designer, front-end developer",
    year: 2026,
    cover,
    coverAlt: "",
    href: "#",
    layout: "sheet",
    tone: "surface",
    tags: ["Corporate website", "Careers page", "SEO"],
    mockup: false,
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
