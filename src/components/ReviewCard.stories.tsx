import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ReviewCard } from "./ReviewCard";

const meta = {
  title: "Components/ReviewCard",
  component: ReviewCard,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-full md:w-1/3">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Картка відгуку замовника: крупна цитата, ім'я й роль автора, повний текст. Для секції відгуків.

**Параметри**
- \`highlight\`: головна думка, одна-дві фрази дослівно з відгуку.
- \`quote\`: повний текст відгуку.
- \`name\`: ім'я автора.
- \`role\`: роль автора (посада й компанія чи тип бізнесу).
- \`sourceHref\`: необов'язкова адреса, де відгук можна перевірити; під роллю (від \`md\` праворуч від автора) з'являється посилання «View on LinkedIn» (\`Button\` ghost, у новій вкладці). Лише для відгуків, які там справді є.

**Варіанти й стани**
Варіант один. Сама картка не клікабельна. Менше \`md\` повний текст згорнутий, його відкриває кнопка «Read full review» (\`Button\` secondary, \`aria-expanded\`; стани default, hover, focus). Відкрита кнопка має назву «Show less». Від \`md\` текст видно завжди, кнопки немає. Вимкненого стану немає: картка без тексту не показується.

**Токени**
- Кольори: \`surface\` (заливка), \`line\` (межа), \`ink\`, \`ink-muted\`.
- Текст: цитата \`text-lead\` з \`font-display\`; відгук \`text-body\` з \`font-text\`; ім'я \`text-label\` з \`font-display\`; роль \`text-caption\` з \`font-text\`.
- Кути: \`rounded-card\`.
- Відступи: поле картки \`p-6\`, проміжок \`gap-6\` між блоками, \`pt-6\` під лінією над повним текстом, \`gap-2\` між іменем і роллю.

**Коли використовувати**
У секції відгуків: від \`md\` картки складаються стосом (липкість задає секція), на вузькому екрані йдуть одна під одною. Картка займає всю висоту обгортки.

**Коли не використовувати**
Не для проєктів (там \`WorkCard\`). Крім кнопки розкриття й посилання на джерело, не додавай у картку інших кнопок чи посилань.

**Як брати в код**
\`\`\`tsx
import { ReviewCard } from "@/components/ReviewCard";

<ReviewCard
  highlight="Clear, fast and easy to work with."
  quote="Clear, fast and easy to work with."
  name="Name Surname"
  role="Marketing Lead, Agency"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    highlight: { control: "text" },
    quote: { control: "text" },
    name: { control: "text" },
    role: { control: "text" },
    sourceHref: { control: "text" },
  },
  args: {
    highlight: "Our services finally make sense to visitors.",
    quote:
      "Tetiana turned a messy brief into a clear, fast website. Our services finally make sense to visitors.",
    name: "Daniel Brooks",
    role: "Operations Manager, logistics company",
  },
} satisfies Meta<typeof ReviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
