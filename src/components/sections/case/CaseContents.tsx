"use client";

import { useEffect, useRef, useState } from "react";

interface ContentsItem {
  id: string;
  label: string;
}

// Drawn inside the link: the window of the list would cut an outer ring.
const focusRing =
  "outline-ink focus-visible:outline-2 focus-visible:-outline-offset-2";

/**
 * Contents of the page. The section that is on screen is marked: the last
 * one whose top has come up to 40% of the window height. Three rows of the
 * list are in view under the project card: the passed sections move up and
 * hide under the card, with the current one in the middle.
 */
export function CaseContents({ items }: { items: ContentsItem[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const [shift, setShift] = useState(0);
  const nav = useRef<HTMLElement>(null);
  const list = useRef<HTMLOListElement>(null);

  const view = useRef<HTMLDivElement>(null);

  // How far the item is from the top of the list.
  function itemTop(index: number) {
    const rows = list.current?.children as HTMLCollectionOf<HTMLElement>;
    return rows?.[index] ? rows[index].offsetTop - rows[0].offsetTop : 0;
  }

  // The shift nearest to `wanted` that leaves the item wholly in view.
  function showing(index: number, wanted: number) {
    const row = list.current?.children[index] as HTMLElement | undefined;
    if (!row || !view.current) return 0;
    const lowest =
      itemTop(index) + row.offsetHeight - view.current.clientHeight;
    return Math.max(0, Math.min(Math.max(wanted, lowest), itemTop(index)));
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

      // One passed section stays above the current one; at the end of the
      // list the last three are in view.
      const box = view.current;
      const aside = box?.closest("aside");
      if (!box || !aside) return;
      const end = Math.max(
        0,
        (list.current?.offsetHeight ?? 0) - box.clientHeight,
      );
      const middle = showing(
        index,
        Math.min(end, itemTop(Math.max(0, index - 1))),
      );
      // On a low screen the window reaches below the edge: the current
      // section goes to the top, where it is still seen.
      const top = parseFloat(getComputedStyle(aside).top) || 0;
      const cut = window.innerHeight < top + box.offsetTop + box.clientHeight;
      setShift(cut ? itemTop(index) : middle);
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
      className="hidden px-6 py-2 lg:block"
    >
      <div ref={view} className="max-h-25 overflow-clip">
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
                  // A link reached with the keyboard comes into view.
                  onFocus={() => setShift((value) => showing(index, value))}
                  className={`inline-flex items-center gap-3 rounded-control px-2 py-1 font-display text-label transition-colors hover:text-accent-deep ${focusRing} ${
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
      </div>
    </nav>
  );
}
