"use client";

import { useEffect, useState } from "react";

interface ContentsItem {
  id: string;
  label: string;
}

const focusRing =
  "outline-ink focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Contents of the page. The section that is on screen is marked: the last
 * one whose top has come up to 40% of the window height.
 */
export function CaseContents({ items }: { items: ContentsItem[] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    function update() {
      let active: string | null = null;
      for (const item of items) {
        const element = document.getElementById(item.id);
        if (
          element &&
          element.getBoundingClientRect().top <= window.innerHeight * 0.4
        ) {
          active = item.id;
        }
      }
      setCurrent(active);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav aria-label="On this page" className="hidden px-8 py-2 lg:block">
      <ol className="flex flex-col gap-2">
        {items.map((item) => {
          const active = item.id === current;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={`inline-flex items-center gap-3 rounded-control py-1 font-display text-label transition-colors hover:text-accent-deep ${focusRing} ${
                  active ? "text-ink" : "text-ink-muted"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 flex-none rounded-control border transition-colors ${
                    active ? "border-accent-deep bg-accent" : "border-line"
                  }`}
                />
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
