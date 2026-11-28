import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import portrait from "@/assets/portrait.jpg";
import { PortraitCard } from "./PortraitCard";

const meta = {
  title: "Components/PortraitCard",
  component: PortraitCard,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full p-8 md:w-1/3">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Картка з портретом для головного екрана: фото, нахил, плашка з іменем і, за потреби, роллю.

**Параметри**
- \`image\`: портрет, картинка з теки \`assets\`.
- \`alt\`: alt-текст портрета.
- \`name\`: ім'я на плашці.
- \`role\`: роль під іменем, необов'язкова. На головній її не передають: роль уже є в \`Badge\`.
- \`tilt\`: нахил картки, за замовчуванням увімкнений.

**Варіанти й стани**
З нахилом і без (\`tilt\`), інтерактивних станів немає (картка не клікабельна).

**Токени**
- Кольори: \`surface\` (поки фото завантажується), \`line\`, \`canvas\` з прозорістю (плашка), \`ink\`, \`ink-muted\`.
- Нахил: \`tilt-card\` (токен \`--tilt-card\`).
- Ефекти: \`backdrop-blur-glass\` (\`--blur-glass\`).
- Пропорція: \`aspect-portrait\`.
- Кути: \`rounded-card\`.
- Текст: ім'я \`text-heading\` з \`font-display\`, роль \`text-caption\` з \`font-text\`.
- Відступи: плашка \`px-4 py-3\`, \`gap-2\`, відступ від краю \`inset-x-3 bottom-3\`.

**Коли використовувати**
З нахилом: один раз на першому екрані поруч із заголовком; дай навколо запас місця, бо нахилена картка виступає за свою рамку. Без нахилу: кілька фото в ряд (сторінка «Про мене»).

**Коли не використовувати**
Не для списку проєктів (там \`WorkCard\`).

**Як брати в код**
\`\`\`tsx
import portrait from "@/assets/portrait.jpg";
import { PortraitCard } from "@/components/PortraitCard";

<PortraitCard
  image={portrait}
  alt="Tetiana Marienkova"
  name="Tetiana Marienkova"
  role="UI/UX Designer & Front-end Developer"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    name: { control: "text" },
    role: { control: "text" },
    alt: { control: "text" },
    image: { control: false },
    tilt: { control: "boolean" },
  },
  args: {
    image: portrait,
    alt: "Tetiana Marienkova, UI/UX designer and front-end developer",
    name: "Tetiana Marienkova",
    role: "UI/UX Designer & Front-end Developer",
    tilt: true,
  },
} satisfies Meta<typeof PortraitCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
