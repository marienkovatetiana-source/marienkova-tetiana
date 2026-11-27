import type { ReactNode } from "react";

export interface TagProps {
  /**
   * Текст тега.
   */
  children: ReactNode;
  /**
   * `light` — на світлому фоні (`canvas`, `surface`, `accent`),
   * `dark` — на темному (`ink`): текст і контур `canvas`.
   * @default "light"
   */
  tone?: "light" | "dark";
}

/**
 * Тег-пігулка без лаймової крапки. Не клікабельний.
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
