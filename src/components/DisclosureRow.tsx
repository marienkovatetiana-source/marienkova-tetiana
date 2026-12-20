"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";

export interface DisclosureRowProps {
  /** Row title. */
  title: string;
  /** An extra note on the right, for example the duration. */
  meta?: string;
  /** The text that opens. */
  children: ReactNode;
  /**
   * Whether the row starts open.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * A disabled row: `aria-disabled`, stays focusable, does not open.
   * @default false
   */
  disabled?: boolean;
  /** The reason under a disabled row. */
  disabledReason?: string;
}

/**
 * A list row that opens. Each row opens on its own, so
 * several can be open.
 */
export function DisclosureRow({
  title,
  meta,
  children,
  defaultOpen = false,
  disabled = false,
  disabledReason,
}: DisclosureRowProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const panelId = `${id}-panel`;
  const reasonId = `${id}-reason`;
  const showReason = disabled && Boolean(disabledReason);
  const expanded = open && !disabled;

  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          aria-disabled={disabled || undefined}
          aria-describedby={showReason ? reasonId : undefined}
          onClick={() => {
            if (!disabled) setOpen((value) => !value);
          }}
          className={`group flex w-full items-center gap-4 py-4 text-left outline-ink focus-visible:outline-2 focus-visible:outline-offset-2 ${
            disabled
              ? "cursor-not-allowed text-ink-muted"
              : "cursor-pointer text-ink"
          }`}
        >
          <span
            className={`flex-1 font-display text-heading ${
              disabled ? "" : "group-hover:text-accent-deep"
            }`}
          >
            {title}
          </span>
          {meta ? (
            <span className="font-text text-caption text-ink-muted">
              {meta}
            </span>
          ) : null}
          <span
            aria-hidden="true"
            className={`grid h-8 w-8 flex-none place-items-center rounded-control ${
              disabled ? "bg-line text-ink-muted" : "bg-accent-deep text-accent"
            }`}
          >
            <svg viewBox="0 0 14 14" fill="none" className="h-4 w-4">
              <path
                d={expanded ? "M3 7h8" : "M3 7h8M7 3v8"}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </button>
      </h3>
      <div id={panelId} hidden={!expanded} className="pb-4">
        <div className="font-text text-body text-ink-muted">{children}</div>
      </div>
      {showReason ? (
        <p id={reasonId} className="pb-4 font-text text-caption text-ink-muted">
          {disabledReason}
        </p>
      ) : null}
    </div>
  );
}
