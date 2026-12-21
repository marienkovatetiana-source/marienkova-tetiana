"use client";

import { useEffect, useRef } from "react";
import type { ComponentProps } from "react";
import { Badge } from "@/components/Badge";
import { IntroWords } from "@/components/motion/IntroWords";
import { WorkCard } from "@/components/WorkCard";
import { Reveal } from "./Reveal";

type Work = Omit<ComponentProps<typeof WorkCard>, "layout"> & {
  href: string;
};

// How each card lies in the fan: turn in degrees, shift in pixels.
const fan = [
  { turn: -6, x: -48, y: 16 },
  { turn: 4, x: 32, y: -16 },
  { turn: 10, x: 64, y: 32 },
];

/**
 * Heading and work cards. From `lg` the cards first lie as a fan beside the
 * heading and spread into the grid while the page is scrolled. Narrower, with
 * reduced motion or without JavaScript the grid is just there.
 */
export function WorkStack({
  works,
  label = "Selected work",
  headingAs: Heading = "h2",
  fan: fanned = true,
}: {
  works: Work[];
  label?: string;
  headingAs?: "h1" | "h2";
  /** Off where the cards are the first screen: they stand in the grid at once. */
  fan?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const slot = slotRef.current;
    const grid = gridRef.current;
    if (!root || !slot || !grid) return;
    const cards = Array.from(grid.children) as HTMLElement[];
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    function update() {
      // Keyboard focus must never land on a card hidden in the fan.
      const spread = grid!.contains(document.activeElement);
      const start = window.innerHeight * 0.9;
      const end = window.innerHeight * 0.5;
      const top = grid!.getBoundingClientRect().top;
      const progress = Math.min(Math.max((start - top) / (start - end), 0), 1);
      const left = spread || !wide.matches || still.matches ? 0 : 1 - progress;

      cards.forEach((card, index) => {
        if (left === 0) {
          card.style.transform = "";
          return;
        }
        // Offsets ignore transforms, so they give the place in the grid.
        const { turn, x, y } = fan[index % fan.length];
        const scale = Math.min(
          (slot!.offsetWidth * 0.7) / card.offsetWidth,
          slot!.offsetHeight / card.offsetHeight,
        );
        const dx =
          slot!.offsetLeft +
          slot!.offsetWidth / 2 +
          x -
          (card.offsetLeft + card.offsetWidth / 2);
        const dy =
          slot!.offsetTop +
          slot!.offsetHeight / 2 +
          y -
          (card.offsetTop + card.offsetHeight / 2);
        card.style.transform = `translate(${dx * left}px, ${dy * left}px) rotate(${turn * left}deg) scale(${1 - (1 - scale) * left})`;
      });
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    grid.addEventListener("focusin", update);
    grid.addEventListener("focusout", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      grid.removeEventListener("focusin", update);
      grid.removeEventListener("focusout", update);
    };
  }, []);

  const grid = (
    <ul ref={gridRef} className="grid gap-6 lg:grid-cols-2">
      {works.map((work, index) => {
        // A last card without a pair takes the whole row.
        const alone = index === works.length - 1 && works.length % 2 === 1;
        return (
          <li
            key={work.title}
            // On /work the cards on the first screen come in with the page.
            data-intro={fanned ? undefined : "card"}
            // The first card lies on top of the fan.
            className={`relative ${["z-30", "z-20", "z-10"][index] ?? ""} ${alone ? "lg:col-span-2" : ""}`}
          >
            <WorkCard {...work} layout={alone ? "sheet-wide" : "sheet"} />
          </li>
        );
      })}
    </ul>
  );

  return (
    <div ref={rootRef} className="relative flex flex-col gap-6 lg:gap-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <Reveal className="flex flex-col gap-6 lg:w-1/2">
          {fanned ? (
            <Badge>{label}</Badge>
          ) : (
            <div data-intro="label">
              <Badge>{label}</Badge>
            </div>
          )}
          <Heading
            className={`font-display text-ink md:text-display ${
              Heading === "h1" ? "text-hero" : "text-section"
            }`}
          >
            {fanned ? (
              "From problem to website"
            ) : (
              <IntroWords>From problem to website</IntroWords>
            )}
          </Heading>
        </Reveal>
        {/* Empty room for the fan. */}
        {fanned ? (
          <div
            ref={slotRef}
            aria-hidden="true"
            className="hidden lg:block lg:aspect-cover lg:w-1/2"
          />
        ) : null}
      </div>
      {Heading === "h1" ? <h2 className="sr-only">Case studies</h2> : null}
      {/* The home page fan has its own scroll motion; the plain grid of /work
          brings its cards out one by one. */}
      {fanned ? grid : <Reveal>{grid}</Reveal>}
    </div>
  );
}
