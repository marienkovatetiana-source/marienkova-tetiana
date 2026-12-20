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
A client review card: a large quote, the author name and role, the full text. For the reviews section.

**Props**
- \`highlight\`: the main thought, one or two sentences word for word from the review.
- \`quote\`: the full review.
- \`name\`: author name.
- \`role\`: author role (position and company or type of business).
- \`sourceHref\`: optional address where the review can be checked; it adds a "View on LinkedIn" link (\`Button\` ghost, new tab). Only for reviews that are really there.

**Variants and states**
One variant. The card is not clickable. Below \`md\` the full text is folded and opens with "Read full review" (\`Button\` secondary, \`aria-expanded\`; default, hover, focus). The open button says "Show less". From \`md\` the text is always visible. There is no disabled state: a card without text is not shown.

**Tokens**
- Colours: \`surface\` (fill), \`line\` (border), \`ink\`, \`ink-muted\`.
- Text: quote \`text-lead\` with \`font-display\`; review \`text-body\` with \`font-text\`; name \`text-label\`; role \`text-caption\`.
- Corners: \`rounded-card\`.
- Spacing: card \`p-6\`, \`gap-6\` between blocks, \`pt-6\` under the line above the full text, \`gap-2\` between name and role.

**When to use**
In the reviews section: from \`md\` the cards stack (the section makes them sticky), on small screens they follow one another. The card fills the height of its wrapper.

**When not to use**
Not for projects (use \`WorkCard\`). Add no other buttons or links besides the open button and the source link.

**How to use in code**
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
