"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Photos on scroll: each opens from top to bottom once, and project covers
 * also drift a little while the page moves. Portraits (tilt-card) and the
 * device scenes of the cases keep their own motion. Without JavaScript or with
 * reduced motion they only fade in (no curtain, no drift).
 */
export function ScrollPhotos() {
  const pathname = usePathname();

  useGSAP(
    () => {
      // Photos are touched only after the page is hydrated, or React sees
      // styles it did not render.
      let stop = () => {};
      let timer = 0;
      const onLoad = () => {
        timer = window.setTimeout(() => {
          stop = setup();
        }, 150);
      };
      if (document.readyState === "complete") onLoad();
      else window.addEventListener("load", onLoad, { once: true });
      return () => {
        window.removeEventListener("load", onLoad);
        window.clearTimeout(timer);
        stop();
      };
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}

function setup() {
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => run(false));
  // Reduced motion: photos only fade in (no curtain, no drift).
  mm.add("(prefers-reduced-motion: reduce)", () => run(true));
  return () => mm.revert();
}

function run(reduce: boolean) {
  const photos = document.querySelectorAll<HTMLElement>(
    "main .aspect-cover > img, main .laptop-screen > img, main img.h-auto.w-full.rounded-card",
  );
  photos.forEach((img) => {
    if (img.closest(".tilt-card")) return;
    const cover =
      img.parentElement?.classList.contains("aspect-cover") ||
      img.parentElement?.classList.contains("laptop-screen");
    const holder = cover ? img.parentElement! : img;

    if (holder.getBoundingClientRect().top >= window.innerHeight) {
      gsap.set(
        img,
        reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" },
      );
      ScrollTrigger.create({
        trigger: holder,
        start: "top 92%",
        once: true,
        onEnter: () =>
          gsap.to(
            img,
            reduce
              ? {
                  opacity: 1,
                  duration: 0.8,
                  ease: "power2.out",
                  clearProps: "opacity",
                }
              : {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 0.8,
                  ease: "power2.inOut",
                  clearProps: "clipPath",
                },
          ),
      });
    }

    if (cover && !reduce) {
      // The drift fades in (scale and shift grow from nothing), so covers
      // already on screen do not jump when it starts.
      const drift = { power: 0, progress: 0.5 };
      const apply = () =>
        gsap.set(img, {
          scale: 1 + 0.1 * drift.power,
          yPercent: (drift.progress * 2 - 1) * 4 * drift.power,
        });
      ScrollTrigger.create({
        trigger: holder,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          drift.progress = self.progress;
          apply();
        },
        onRefresh: (self) => {
          drift.progress = self.progress;
          apply();
        },
      });
      gsap.to(drift, {
        power: 1,
        duration: 0.8,
        ease: "power2.out",
        onUpdate: apply,
      });
    }
  });
}
