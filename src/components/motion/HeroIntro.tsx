"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * First-screen entrance: label, heading by words, text, buttons, then the
 * photo opens from top to bottom. Marked elements: `data-intro="label"`,
 * `"text"`, `"actions"`, `"photo"`; words come from IntroWords.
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
        const part = (name: string) => `[data-intro="${name}"]`;
        const shown = { visibility: "visible" };
        // Reduced motion: the same order, but only a fade (no shifts, no curtain).
        const rise = reduce
          ? { autoAlpha: 0, duration: 0.5, ease: "power2.out" }
          : { autoAlpha: 0, y: 16, duration: 0.5, ease: "power2.out" };

        // Never leave anything hidden if a part is missing.
        gsap.set("[data-intro], [data-intro-word]", shown);

        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        tl.from(part("label"), rise, 0)
          .from(
            "[data-intro-word]",
            { ...rise, ...(reduce ? {} : { y: 24 }), stagger: 0.04 },
            0.1,
          )
          .from(part("text"), rise, 0.55)
          .from(part("actions"), rise, 0.75)
          .add(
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
