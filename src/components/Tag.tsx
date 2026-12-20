import type { ReactNode } from "react";

export interface TagProps {
  /**
   * Tag text.
   */
  children: ReactNode;
  /**
   * `light`: on a light background (`canvas`, `surface`, `accent`),
   * `dark`: on a dark one (`ink`): `canvas` text and outline.
   * @default "light"
   */
  tone?: "light" | "dark";
}

/**
 * A pill tag without the lime dot. Not clickable.
 */
export function Tag({ children, tone = "light" }: TagProps) {
  return (
    <span
      className={`inline-flex w-fit items-center whitespace-nowrap rounded-control border px-4 py-2 font-display text-label ${
        tone === "dark"
          ? "border-canvas text-canvas"
          : "border-line bg-canvas text-ink"
      }`}
    >
      {children}
    </span>
  );
}
