import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Текстове поле з підписом для форм: ім'я, пошта, повідомлення. Підпис завжди над полем, текст помилки під ним.

**Параметри**
- \`label\`: підпис над полем (обов'язковий).
- \`multiline\`: багаторядкове поле (\`textarea\`), висота за \`rows\` (за замовчуванням 6), можна розтягнути по вертикалі.
- \`hint\`: підказка під полем (наприклад, лічильник); у стані помилки її замінює текст помилки.
- \`id\`: власний \`id\` поля для посилань зі зведення помилок.
- \`autoComplete\`: автозаповнення браузера.
- \`defaultValue\`: значення поля; непорожнє значення — це стан «заповнене».
- \`error\`: стан помилки.
- \`errorText\`: текст помилки під полем, показується разом з \`error\`.
- \`disabled\`: вимкнене поле.
- решта атрибутів звичайного \`input\` (\`name\`, \`type\`, \`placeholder\`, \`onChange\`) передаються далі.

**Варіанти й стани**
- default: межа \`ink-muted\`, фон \`canvas\`, текст \`ink\`, підказка в полі \`ink-muted\`.
- hover: межа стає \`ink\`.
- focus: контур \`ink\` з відступом, видно при навігації клавішею Tab; межа лишається \`ink\`, поки поле у фокусі.
- натискання (active): межа \`ink\`.
- Зміни стану тривають 200 мс (\`duration-200\`, \`ease-out\`); без GSAP, лише Tailwind.
- заповнене: те саме, що default, але з текстом \`ink\`.
- помилка: межа \`danger\`, під полем іконка помилки й текст \`danger\` (для скрінрідерів із префіксом «Error:»), підказка ховається; поле позначено \`aria-invalid\` і зв'язане з текстом помилки через \`aria-describedby\`.
- disabled: заливка \`surface\`, текст \`ink-muted\`, курсор «заборонено», підпис \`ink-muted\`; фокус на поле не переходить.

Однорядкове й багаторядкове поле мають однакові стани.

**Токени**
- Кольори: \`ink\`, \`ink-muted\`, \`canvas\`, \`surface\`, \`danger\`.
- Текст: підпис \`text-label\` з \`font-display\`; значення \`text-body\` з \`font-text\`; підказка й помилка \`text-caption\`.
- Кути: \`rounded-control\`; багаторядкове поле \`rounded-card\`.
- Відступи: поле \`px-4 py-3\`, проміжок між підписом, полем, підказкою й помилкою \`gap-2\`.

**Коли використовувати**
Для введення тексту в формі: ім'я, пошта, тема; \`multiline\` для повідомлення. Кожне поле має підпис.

**Коли не використовувати**
Не заміняй підпис підказкою всередині поля: вона зникає, коли користувач починає писати. Помилку завжди супроводжуй текстом, а не лише кольором.

**Як брати в код**
\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Name" name="name" placeholder="Your name" />
<FormField label="Email" type="email" error errorText="Enter a valid email." />
<FormField label="Message" multiline hint="0 / 1000" />
<FormField label="Name" disabled defaultValue="Tetiana" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    defaultValue: { control: "text", name: "defaultValue (значення)" },
    multiline: { control: "boolean" },
    hint: { control: "text" },
    id: { control: "text" },
    autoComplete: { control: "text" },
    error: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Name",
    placeholder: "Your name",
    defaultValue: "",
    multiline: false,
    hint: "",
    error: false,
    errorText: "Enter your name.",
    disabled: false,
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

// key makes the field redraw when the value is changed in Controls:
// an uncontrolled input ignores later changes of defaultValue.
export const Playground: Story = {
  render: (args) => <FormField key={String(args.defaultValue)} {...args} />,
};
