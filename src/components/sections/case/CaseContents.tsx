"use client";

import { useEffect, useRef, useState } from "react";

interface ContentsItem {
  id: string;
  label: string;
}

const focusRing =
  "outline-ink focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Contents of the page. The section that is on screen is marked: the last
 * one whose top has come up to 40% of the window height. When the list does
 * not fit under the project card, the passed sections move up and hide under
 * the card, so the next ones come into view.
 */
export function CaseContents({ items }: { items: ContentsItem[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const [shift, setShift] = useState(0);
  const nav = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);

  // How far the item is from the top of the list.
  function itemTop(index: number) {
    const rows = list.current?.children as HTMLCollectionOf<HTMLElement>;
    return rows?.[index] ? rows[index].offsetTop - rows[0].offsetTop : 0;
  }

  useEffect(() => {
    function update() {
      let active: string | null = null;
      let index = 0;
      for (const [position, item] of items.entries()) {
        const element = document.getElementById(item.id);
        if (
          element &&
          element.getBoundingClientRect().top <= window.innerHeight * 0.4
        ) {
          active = item.id;
          index = position;
        }
      }
      setCurrent(active);

      // Measured against the place where the sidebar sticks, so the list
      // does not move back while the sidebar leaves the screen.
      const box = nav.current;
      const aside = box?.parentElement;
      if (!box || !aside) return;
      const top = parseFloat(getComputedStyle(aside).top) || 0;
      const room = window.innerHeight - top - box.offsetTop;
      const overflow = Math.max(0, box.offsetHeight - room);
      setShift(Math.min(overflow, itemTop(index)));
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
    <nav
      ref={nav}
      aria-label="On this page"
      className="hidden overflow-clip px-8 py-2 lg:block"
    >
      <ol
        ref={list}
        className="flex flex-col gap-2 transition-transform duration-200 ease-out motion-reduce:transition-none"
        style={{ transform: `translateY(${-shift}px)` }}
      >
        {items.map((item, index) => {
          const active = item.id === current;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                // A link reached with the keyboard comes out from under the card.
                onFocus={() =>
                  setShift((value) => Math.min(value, itemTop(index)))
                }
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
