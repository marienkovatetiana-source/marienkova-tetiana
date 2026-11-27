"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

const hidden = ["opacity-0", "translate-y-4"];

/**
 * Block that fades in and rises when it is scrolled into view. Without
 * JavaScript, with reduced motion, or when already on screen, it is just
 * visible.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.classList.add(...hidden);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove(...hidden);
      observer.disconnect();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      element.classList.remove(...hidden);
    };
  }, []);

  return (
    <div
      ref={ref}
      // Keyboard focus must never land on an invisible block.
      onFocus={(event) => event.currentTarget.classList.remove(...hidden)}
      className={`transition-all duration-500 ${className}`}
    >
      {children}
    </div>
  );
}
