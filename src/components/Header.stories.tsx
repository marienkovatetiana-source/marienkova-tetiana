import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import avatar from "@/assets/avatar.jpg";
import { Button } from "./Button";
import { Header } from "./Header";

const meta = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true, navigation: { pathname: "/" } },
    docs: {
      description: {
        component: `
Site header: brand (avatar and name), navigation and action buttons. Sticky, with a frosted glass effect.

**Props**
- \`id\`: header \`id\` for an anchor.
- \`brandName\`: name of the person or brand.
- \`avatar\`: an image from the \`assets\` folder.
- \`brandHref\`: where the brand links (\`/\` by default; on that page the brand gets \`aria-current="page"\`).
- \`actions\`: buttons on the right, for example two \`Button\` with \`href\`.

**Variants and states**
One variant. The brand has hover (underline) and focus (\`ink\` outline). Menu items and buttons have their own states. Below \`lg\` the avatar and name stay, the menu collapses into a button and \`actions\` move into the open menu. The header hides on scroll down and returns on scroll up or on focus. See small screens with Viewport in the toolbar.

**Tokens**
- Colours: \`canvas\` with transparency (glass), \`line\`, \`ink\`.
- Effects: \`backdrop-blur-glass\` (token \`--blur-glass\`).
- Text: \`text-label\`, \`font-display\`.
- Corners: \`rounded-card\` (header), \`rounded-control\` (avatar).
- Avatar ratio: \`aspect-avatar\`.
- Spacing: \`px-3 py-2\`, gaps \`gap-3\`, \`gap-6\`.

**When to use**
One header per page, at the top. Sticky: it returns as soon as you scroll up.

**When not to use**
No more than two action buttons and five menu items.

**How to use in code**
\`\`\`tsx
import avatar from "@/assets/avatar.jpg";
import { Header } from "@/components/Header";

<Header
  brandName="Tetiana Marienkova"
  avatar={avatar}
  actions={<Button href="#" variant="secondary">LinkedIn</Button>}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    id: { control: "text" },
    brandName: { control: "text" },
    brandHref: { control: "text" },
    avatar: { control: false },
    actions: { control: false },
  },
  args: {
    brandName: "Tetiana Marienkova",
    avatar,
    brandHref: "/",
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Header
      {...args}
      actions={
        <>
          <Button href="#" variant="secondary">
            LinkedIn
          </Button>
          <Button href="#">Resume</Button>
        </>
      }
    />
  ),
};
