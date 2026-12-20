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
A work card for a list of projects: cover, title, short description. The whole card is one link to the case page.

**Props**
- \`title\`: project title.
- \`description\`: short description, the type of project in one line.
- \`cover\`: the cover. A design image: import from \`assets\`. A cover from the admin: \`{ src, width, height }\` with the real size of the file in \`public/images/work/\`.
- \`role\` and \`year\`: optional, shown in one line at the bottom (\`UX/UI designer · 2026\`).
- \`coverAlt\`: alt text of the cover; empty by default, because the title is already in the link text.
- \`href\`: address of the case page.
- \`layout\`: \`stacked\` (default), \`wide\`, \`sheet\` or \`sheet-wide\`.
- \`tone\`: background of the sheet: \`surface\`, \`accent\`, \`ink\`.
- \`tags\`: tags at the bottom of the sheet.
- \`mockup\`: show the cover on a laptop screen. The cover is a normal screenshot (about 16:10), the laptop frame stands still on top. Works with \`sheet\` and \`sheet-wide\`. The screenshot drifts on scroll, so leave about 10% of white space around its content.

**Variants and states**
\`sheet\`: a card with a folded corner, large title, description, cover, tags and arrow; on hover and focus the arrow turns and the card lifts. \`sheet-wide\`: the same for full width, text left and cover right from \`lg\`. \`stacked\`: cover above the text. \`wide\`: cover and text side by side from \`lg\`. States:
- default: \`surface\` fill, \`line\` border.
- hover: \`ink-muted\` border, underlined title, the arrow turns 45° and swaps colours.
- focus: an \`ink\` outline, visible when moving with Tab; the icon acts as on hover.
- active: in \`sheet\` the lifted card goes back down, in \`stacked\` and \`wide\` the border turns \`ink\`.
- State changes take 200 ms (\`duration-200\`, \`ease-out\`); the lift is off with reduced motion. No GSAP, Tailwind only.

**Tokens**
- Colours: \`surface\`, \`line\`, \`ink\`, \`ink-muted\`; muted text on a sheet: \`ink-muted\` on \`surface\`, 70% \`ink\` on \`accent\` (\`ink-muted\` on lime gives only about 3.9:1), 70% \`canvas\` on \`ink\`; icon: \`accent\`, \`accent-deep\`, \`canvas\`.
- Text: title \`text-heading\` (\`text-section\` on a sheet from \`md\`) with \`font-display\`; role and year \`text-label\`; description \`text-body\`.
- Effects: \`backdrop-blur-glass\` (icon glass).
- Corners: \`rounded-card\` (card and cover), \`rounded-control\` (icon).
- Cover ratio: \`aspect-cover\`.
- Spacing: card \`p-3\`, \`gap-4\` between cover and text, \`gap-2\` between title and description, text \`px-2 pb-2\`.

**When to use**
In the selected work list on the home page and on the Work page.

**When not to use**
No other buttons or links inside: the whole card is already a link. For other content use another component.

**How to use in code**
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
