"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * First-screen entrance: label, heading by words, text, buttons, then the
 * photo opens from top to bottom. Marked elements: `data-intro="label"`,
 * `"text"`, `"actions"`, `"photo"`, `"card"`; words come from IntroWords.
 * Any part may be missing: each page marks only what its first screen has.
 * The elements are hidden in CSS (globals.css) before the first paint, so the
 * screen does not flash. With reduced motion or without JavaScript they are
 * simply visible. The whole entrance takes about 1.4 s.
 */
export function HeroIntro({
  children,
  id,
  className,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => run(false));
      mm.add("(prefers-reduced-motion: reduce)", () => run(true));

      function run(reduce: boolean) {
        const scope = root.current;
        if (!scope) return;
        // Only the parts this page has: pages differ (no photo, no buttons).
        const part = (name: string) =>
          gsap.utils.toArray<HTMLElement>(`[data-intro="${name}"]`, scope);
        const words = gsap.utils.toArray<HTMLElement>(
          "[data-intro-word]",
          scope,
        );
        // Cards already on screen come out here; the ones below are brought
        // in by Reveal when they are scrolled to.
        const cards = part("card").filter(
          (card) => card.getBoundingClientRect().top < window.innerHeight,
        );
        // Reduced motion: the same order, but only a fade (no shifts, no curtain).
        const rise = reduce
          ? { autoAlpha: 0, duration: 0.5, ease: "power2.out" }
          : { autoAlpha: 0, y: 16, duration: 0.5, ease: "power2.out" };

        // Never leave anything hidden if a part is missing.
        gsap.set(scope.querySelectorAll("[data-intro], [data-intro-word]"), {
          visibility: "visible",
        });

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          onComplete: () =>
            gsap.set(
              scope.querySelectorAll("[data-intro], [data-intro-word]"),
              {
                clearProps: "opacity,transform",
              },
            ),
        });
        if (part("label").length) tl.from(part("label"), rise, 0);
        if (words.length)
          tl.from(
            words,
            { ...rise, ...(reduce ? {} : { y: 24 }), stagger: 0.04 },
            0.1,
          );
        if (part("text").length) tl.from(part("text"), rise, 0.55);
        if (part("actions").length) tl.from(part("actions"), rise, 0.75);
        if (cards.length) tl.from(cards, { ...rise, stagger: 0.12 }, 0.5);
        if (part("photo").length)
          tl.add(
            reduce
              ? gsap.from(part("photo"), { autoAlpha: 0, duration: 0.9 })
              : gsap.fromTo(
                  part("photo"),
                  { clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 1 },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    duration: 0.9,
                    ease: "power3.inOut",
                    clearProps: "clipPath",
                  },
                ),
            0.2,
          );
      }
    },
    { scope: root },
  );

  return (
    <section ref={root} id={id} className={className}>
      <noscript>
        <style>
          {"[data-intro],[data-intro-word]{visibility:visible!important}"}
        </style>
      </noscript>
      {children}
    </section>
  );
}
