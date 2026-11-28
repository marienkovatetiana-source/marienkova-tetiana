"use client";

import { useEffect, useRef } from "react";
import type { StaticImageData } from "next/image";
import { PortraitCard } from "@/components/PortraitCard";

interface Photo {
  image: StaticImageData;
  name: string;
  alt: string;
}

// How each photo lies in the fan: turn in degrees, shift in pixels.
const fan = [
  { turn: -8, x: -48, y: 16 },
  { turn: 2, x: 0, y: -16 },
  { turn: 9, x: 48, y: 24 },
];

/**
 * Photos in a row. From `lg` they first lie as a fan in the middle and spread
 * apart while the page is scrolled, like the work cards on the homepage.
 * Narrower, with reduced motion or without JavaScript the row is just there.
 */
export function AboutPhotoFan({ photos }: { photos: Photo[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const cards = Array.from(list.children) as HTMLElement[];
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    function update() {
      const start = window.innerHeight * 0.9;
      const end = window.innerHeight * 0.3;
      const top = list!.getBoundingClientRect().top;
      const progress = Math.min(Math.max((start - top) / (start - end), 0), 1);
      const left = !wide.matches || still.matches ? 0 : 1 - progress;

      cards.forEach((card, index) => {
        if (left === 0) {
          card.style.transform = "";
          return;
        }
        // Offsets ignore transforms, so they give the place in the row.
        const { turn, x, y } = fan[index % fan.length];
        const dx =
          list!.clientWidth / 2 + x - (card.offsetLeft + card.offsetWidth / 2);
        card.style.transform = `translate(${dx * left}px, ${y * left}px) rotate(${turn * left}deg)`;
      });
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <ul ref={listRef} className="relative grid gap-6 md:grid-cols-3">
      {photos.map((photo) => (
        <li key={photo.name} className="relative">
          <PortraitCard {...photo} tilt={false} />
        </li>
      ))}
    </ul>
  );
}
