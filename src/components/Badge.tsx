import type { ReactNode } from "react";

export interface BadgeProps {
  /**
   * Badge text.
   */
  children: ReactNode;
  /**
   * HTML element: `p` for a plain label, `h2` when the badge names a section.
   * The look is the same.
   * @default "p"
   */
  as?: "p" | "h2" | "span";
}

/**
 * Badge: a pill label with a lime dot. For section names and short
 * notes. One look everywhere.
 */
export function Badge({ children, as: Tag = "p" }: BadgeProps) {
  return (
    <Tag className="inline-flex w-fit items-center gap-2 rounded-control border border-line bg-canvas py-2 pl-3 pr-4 font-display text-label text-ink">
      <span
        aria-hidden="true"
        className="h-3 w-3 flex-none rounded-control border border-line bg-accent"
      />
      {children}
    </Tag>
  );
}
