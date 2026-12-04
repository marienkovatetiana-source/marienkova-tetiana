import type { ReactNode } from "react";
import { Reveal } from "../Reveal";

export function KitCard({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <Reveal className={`h-full ${wide ? "md:col-span-2" : ""}`}>
      <div className="flex h-full flex-col gap-4 rounded-card border border-line p-6">
        <p className="font-display text-label text-ink-muted">{label}</p>
        {children}
      </div>
    </Reveal>
  );
}

// Images that are wider than a phone scroll sideways below `md`.
export function Scrolling({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={label}
      className="overflow-x-auto outline-ink focus-visible:outline-2 focus-visible:outline-offset-2 md:overflow-visible"
    >
      {children}
    </div>
  );
}
