import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/plantin-cover.jpg";
import { StepCard } from "./StepCard";

const meta = {
  title: "Components/StepCard",
  component: StepCard,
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
A process step card.

**Props**
- \`number\`: the number.
- \`title\`: the title.
- \`text\`: the text, always in the markup.
- \`image\`: optional picture between title and text (\`src\`, \`alt\`; for a string address also \`width\` and \`height\`).
- \`code\` and \`codeLabel\`: optional code block and its accessible name.
- \`onOpen\`: with a picture, the card opens it larger: the picture is a button with an icon, a click anywhere on the card does the same.
- \`tone\`: \`canvas\` (light) or \`ink\` (dark, \`surface-night\`).

**Variants and states**
- default: \`canvas\`, \`line\` border; from \`lg\` with a mouse the text is transparent.
- hover and focus: \`ink-muted\` border, \`accent-deep\` title, the text appears.
- below \`lg\` and on touch devices: the text is always visible.
- dark (\`tone="ink"\`): colour roles are swapped; on hover and focus the title turns \`accent\` (lime), because \`accent-deep\` is unreadable on black.
- with \`onOpen\`: \`cursor-zoom-in\`; the keyboard focuses the picture button, and the text appears with it.
- no disabled state.

**Tokens**
- \`canvas\`, \`surface\` (code block), \`line\`, \`ink\`, \`ink-muted\`, \`accent-deep\`; \`text-caption\` (code); \`text-label\`, \`text-heading\`, \`text-body\`; \`rounded-card\`; \`p-6\`, \`gap-3\`.

**When to use**
For the steps in "How I work".

**When not to use**
Not for links. The only action is opening its own picture.

**How to use in code**
\`\`\`tsx
<StepCard number={1} title="Competitor research" text="I start with competitor analysis to understand the market." />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    number: { control: "number" },
    title: { control: "text" },
    text: { control: "text" },
    tone: { control: "inline-radio", options: ["canvas", "ink"] },
    code: { control: "text" },
    codeLabel: { control: "text" },
  },
  args: {
    number: 1,
    title: "Competitor research",
    text: "I start with competitor analysis to understand the market.",
  },
} satisfies Meta<typeof StepCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const WithImage: Story = {
  args: {
    title: "Research",
    text: "Simulated interviews with five roles, built on my years inside the studio.",
    image: { src: cover, alt: "Cover of the Plantin Beauty Studio project" },
  },
};

export const OpensPicture: Story = {
  args: { ...WithImage.args, onOpen: () => {} },
};

export const DarkWithCode: Story = {
  args: {
    number: 5,
    title: "Code",
    tone: "ink",
    code: "/* tokens.css */\n--action-primary: #001965;",
    codeLabel: "Part of tokens.css",
    text: "HTML, CSS and JavaScript with Vite.",
  },
};
