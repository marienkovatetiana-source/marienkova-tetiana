"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { prepareLines } from "@/components/motion/borderLines";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";

// Reduced motion: the same soft fade, but nothing moves, grows or turns.
function look(reduce: boolean) {
  return {
    rise: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    shown: reduce
      ? { opacity: 1, duration: 0.6, ease: "power2.out" }
      : { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
  };
}

// Blocks that enter in the same moment come out one after another.
const queue: Array<(delay: number) => void> = [];
let scheduled = false;
function enqueue(run: (delay: number) => void) {
  queue.push(run);
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    queue.splice(0).forEach((fn, index) => fn(Math.min(index * 0.1, 0.4)));
  });
}

/**
 * Block that fades in and rises when it is scrolled into view, once. Inside
 * it: section headings come in word by word, list rows and the parts of the
 * block follow one by one, thin dividers are drawn. With reduced motion the
 * same order is kept but only fades (no shifts). Without JavaScript or when
 * already on screen, it is just visible.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => run(root, false));
      mm.add("(prefers-reduced-motion: reduce)", () => run(root, true));

      function run(root: HTMLElement, reduce: boolean) {
        const { rise, shown } = look(reduce);
        if (root.getBoundingClientRect().top < window.innerHeight) {
          // A grid already half on screen: the cards still below it come out
          // one by one as each reaches the screen.
          const rows = Array.from(
            root.querySelectorAll<HTMLElement>(":scope > ul > li"),
          ).filter(
            (li) => li.getBoundingClientRect().top >= window.innerHeight,
          );
          if (rows.length === 0) return;
          gsap.set(rows, rise);
          const settleRows = () =>
            gsap.set(rows, { clearProps: "opacity,transform" });
          rows.forEach((row) => {
            let started = false;
            const start = () => {
              if (started) return;
              started = true;
              enqueue((delay) =>
                gsap.to(row, {
                  ...shown,
                  delay,
                  onComplete: () =>
                    gsap.set(row, { clearProps: "opacity,transform" }),
                }),
              );
            };
            ScrollTrigger.create({
              trigger: row,
              start: "top 92%",
              end: "bottom top",
              onEnter: start,
              onLeave: start,
            });
            // Keyboard focus must never land on an invisible card.
            row.addEventListener("focusin", settleRows);
          });
          return () => {
            rows.forEach((row) =>
              row.removeEventListener("focusin", settleRows),
            );
            settleRows();
          };
        }

        const headings = Array.from(
          root.querySelectorAll<HTMLElement>('h2[class*="text-section"]'),
        );
        const lists = Array.from(
          root.querySelectorAll<HTMLElement>(":scope > ul, :scope > ol"),
        );
        const parts = headings.length > 0 || lists.length > 0;
        const items: HTMLElement[] = parts
          ? Array.from(root.children).flatMap((child) => {
              const el = child as HTMLElement;
              if (headings.includes(el)) return [];
              if (lists.includes(el))
                return Array.from(el.children) as HTMLElement[];
              return [el];
            })
          : [root];

        const splits = headings.map((heading) =>
          SplitText.create(heading, { type: "words", aria: "auto" }),
        );
        const words = splits.flatMap((split) => split.words as HTMLElement[]);
        const lines = prepareLines(root);

        gsap.set([...items, ...words], rise);
        // Dividers are drawn; with reduced motion they only fade in.
        const bars = [...lines.horizontal, ...lines.vertical];
        if (reduce) gsap.set(bars, { opacity: 0 });
        else {
          gsap.set(lines.horizontal, { scaleX: 0 });
          gsap.set(lines.vertical, { scaleY: 0 });
        }

        let timeline: gsap.core.Timeline | undefined;
        let settled = false;
        // Everything back to plain: used when the motion ends, on focus and on leave.
        const settle = () => {
          if (settled) return;
          settled = true;
          timeline?.kill();
          gsap.set([...items, ...words], { clearProps: "opacity,transform" });
          splits.forEach((split) => split.revert());
          lines.restore();
        };

        const play = (delay: number) => {
          if (settled) return;
          timeline = gsap
            .timeline({ delay, onComplete: settle })
            .to(items, { ...shown, stagger: 0.1 }, 0)
            .to(words, { ...shown, stagger: 0.05 }, 0.1)
            .to(
              reduce ? bars : lines.horizontal,
              reduce
                ? { opacity: 1, duration: 0.6, stagger: 0.1 }
                : {
                    scaleX: 1,
                    duration: 0.7,
                    ease: "power2.inOut",
                    stagger: 0.1,
                  },
              0.1,
            )
            .to(
              reduce ? [] : lines.vertical,
              { scaleY: 1, duration: 0.7, ease: "power2.inOut", stagger: 0.1 },
              0.1,
            );
        };

        // A block scrolled past in one jump still comes out.
        let started = false;
        const start = () => {
          if (started) return;
          started = true;
          enqueue(play);
        };
        const trigger = ScrollTrigger.create({
          trigger: root,
          start: "top 92%",
          end: "bottom top",
          onEnter: start,
          onLeave: start,
        });
        // Keyboard focus must never land on an invisible block.
        root.addEventListener("focusin", settle);

        return () => {
          root.removeEventListener("focusin", settle);
          trigger.kill();
          settle();
        };
      }
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
