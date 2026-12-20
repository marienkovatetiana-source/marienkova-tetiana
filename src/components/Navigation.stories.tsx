import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="flex justify-end">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "padded",
    // `usePathname` works in a story only with the App Router turned on.
    nextjs: { appDirectory: true, navigation: { pathname: "/about" } },
    docs: {
      description: {
        component: `
Site menu: Work, About, Contact. A row on wide screens, a button with an icon on small ones.

**Props**
- \`items\`: a list of \`{ id, label, href }\`; by default Work (\`/work\`), About (\`/about\`), Contact (\`/contact\`).
- \`menuActions\`: actions under the items in the collapsed menu; hidden from \`lg\`.
- \`activeId\`: \`id\` of an item that is active whatever the address (a case page marks Work).

The component finds the active item by the current address (\`usePathname\`). On \`/\` no item is active: the name in \`Header\` marks the home page.

**Variants and states**
An item has these states:
- default: \`ink-muted\` text.
- hover: \`accent-deep\` (green) text, no fill.
- focus: an \`ink\` outline, visible when moving with Tab.
- active: \`ink\` fill, \`accent\` text, \`aria-current="page"\`.

Small screens (below \`lg\`): the items are hidden and a button named "Menu" is shown; its icon follows \`aria-expanded\`. The open menu is a \`canvas\` panel with a \`line\` border and \`rounded-card\` corners over the content; the page under it does not scroll. It closes with Escape (focus returns to the button), a click outside, choosing an item, a change of address or the button again. No \`menu\` roles: it is a disclosure as in the W3C APG.

**Tokens**
- Colours: \`ink\`, \`ink-muted\`, \`accent-deep\`, \`accent\`, \`canvas\`, \`line\`.
- Text: \`text-label\` with \`font-display\`.
- Corners: \`rounded-control\` (items, button), \`rounded-card\` (open menu).
- Spacing: button \`p-4\` (target at least 44×44), item \`px-4 py-4\` (\`py-2\` on wide screens), a \`border-line\` rule above the actions with \`pt-2\`, gap \`gap-2\`, panel \`p-3\`.

**When to use**
For the main menu in the header. One menu per page. The menu button sits on the right: the open menu aligns to its right edge.

**When not to use**
Do not make actions such as "Resume" menu items: pass buttons to \`menuActions\`. No more than five items.

**How to use in code**
\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation />
\`\`\`

See small screens in Storybook with Viewport in the toolbar.
`,
      },
    },
  },
  argTypes: {
    items: { control: false },
    menuActions: { control: false },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

const onPage = (pathname: string) => ({
  nextjs: { appDirectory: true, navigation: { pathname } },
});
const narrow = { viewport: { value: "mobile1" } };

export const Playground: Story = {};

export const ActiveHome: Story = { parameters: onPage("/") };
export const ActiveAbout: Story = { parameters: onPage("/about") };
export const ActiveContact: Story = { parameters: onPage("/contact") };
// A page of a section that has its own address: the item is set by `activeId`.
export const ActiveById: Story = {
  args: { activeId: "work" },
  parameters: onPage("/work/plantin-beauty"),
};

export const MenuClosed: Story = { globals: narrow };

export const MenuOpen: Story = {
  globals: narrow,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Menu" });
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
  },
};
