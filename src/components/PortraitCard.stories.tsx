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
A portrait card for the first screen: photo, tilt, a name plate and, if needed, a role.

**Props**
- \`image\`: the portrait, an image from \`assets\`.
- \`alt\`: alt text of the portrait.
- \`name\`: name on the plate.
- \`role\`: optional role under the name. Not passed on the home page: the \`Badge\` already says it.
- \`tilt\`: card tilt, on by default.

**Variants and states**
With or without tilt (\`tilt\`); no interactive states (the card is not clickable).

**Tokens**
- Colours: \`surface\` (while the photo loads), \`line\`, \`canvas\` with transparency (plate), \`ink\`, \`ink-muted\`.
- Tilt: \`tilt-card\` (token \`--tilt-card\`).
- Effects: \`backdrop-blur-glass\` (\`--blur-glass\`).
- Ratio: \`aspect-portrait\`.
- Corners: \`rounded-card\`.
- Text: name \`text-heading\` with \`font-display\`, role \`text-caption\` with \`font-text\`.
- Spacing: plate \`px-4 py-3\`, \`gap-2\`, offset \`inset-x-3 bottom-3\`.

**When to use**
With tilt: once on the first screen next to the heading; leave room around it, because a tilted card goes past its frame. Without tilt: several photos in a row (About page).

**When not to use**
Not for a list of projects (use \`WorkCard\`).

**How to use in code**
\`\`\`tsx
import portrait from "@/assets/portrait.jpg";
import { PortraitCard } from "@/components/PortraitCard";

<PortraitCard
  image={portrait}
  alt="Tetiana Marienkova"
  name="Tetiana Marienkova"
  role="UI/UX Designer & Web Developer"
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
    alt: "Tetiana Marienkova, UI/UX designer and web developer",
    name: "Tetiana Marienkova",
    role: "UI/UX Designer & Web Developer",
    tilt: true,
  },
} satisfies Meta<typeof PortraitCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
