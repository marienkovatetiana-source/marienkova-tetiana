import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge } from "./Badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Badge: a pill label with a lime dot. It names a section ("Selected work") or adds a short note ("UI/UX Designer & Web Developer"). One look, so all section names match.

**Props**
- \`children\`: badge text.
- \`as\`: HTML element, \`p\` (default), \`h2\` or \`span\`. Use \`h2\` when the badge names a section: the look stays the same.

**Variants and states**
One variant. The badge is not interactive, so it has no hover, focus or disabled state.

**Tokens**
- Colours: \`canvas\` (fill), \`line\` (border and dot ring), \`accent\` (dot), \`ink\` (text).
- Text: \`text-label\` with \`font-display\`.
- Corners: \`rounded-control\`.
- Spacing: \`py-2 pl-3 pr-4\`, gap \`gap-2\`, dot \`h-3 w-3\`.

**When to use**
As the name of every page section and as the role next to the hero heading. Do not restyle it for one section.

**When not to use**
Not for buttons or links (use \`Button\`), not for long text.

**How to use in code**
\`\`\`tsx
import { Badge } from "@/components/Badge";

<Badge>UI/UX Designer & Web Developer</Badge>
<Badge as="h2">Selected work</Badge>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    children: { control: "text" },
    as: { control: "select", options: ["p", "h2", "span"] },
  },
  args: {
    children: "Selected work",
    as: "p",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
