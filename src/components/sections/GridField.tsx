"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const base = 64; // wanted size of a grid square, px
const reach = 150; // how far from the pointer the lines react, px
const shift = 18; // how far a line bends away at most, px
const piece = 8; // length of the straight pieces a bent line is made of, px

/**
 * Gray grid behind the first screen. Its lines bend away from the pointer.
 * The squares are sized so that the content starts and ends on a line.
 * Without a mouse or with reduced motion it stands still.
 */
export function GridField() {
  const ref = useRef<HTMLCanvasElement>(null);
  // The grid stays between pages, so it is redrawn for each page's content.
  const pathname = usePathname();

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const color = getComputedStyle(canvas).getPropertyValue("--color-ink");
    const moving = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    // `target` is the pointer, `point` follows it smoothly.
    const target = { x: -999, y: -999 };
    const point = { x: -999, y: -999 };
    let frame = 0;

    function draw() {
      const ratio = window.devicePixelRatio;
      const width = canvas!.clientWidth;
      const height = canvas!.clientHeight;
      if (
        canvas!.width !== width * ratio ||
        canvas!.height !== height * ratio
      ) {
        canvas!.width = width * ratio;
        canvas!.height = height * ratio;
      }
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      context!.clearRect(0, 0, width, height);
      context!.strokeStyle = color;
      context!.globalAlpha = 0.08;
      context!.lineWidth = 1;

      // A line through `at(0)` to `at(length)`, pushed away from the pointer.
      function line(length: number, at: (s: number) => [number, number]) {
        context!.beginPath();
        for (let s = 0; s <= length + piece; s += piece) {
          const [x, y] = at(s);
          const dx = x - point.x;
          const dy = y - point.y;
          const distance = Math.hypot(dx, dy) || 1;
          const force = Math.exp(-(distance * distance) / (reach * reach));
          context!.lineTo(
            x + (dx / distance) * force * shift,
            y + (dy / distance) * force * shift,
          );
        }
        context!.stroke();
      }

      // The content box of the page and the top of its first element.
      const page = canvas!.parentElement!.querySelector("main")!;
      const style = getComputedStyle(page);
      const box = canvas!.getBoundingClientRect();
      const left =
        page.getBoundingClientRect().left -
        box.left +
        parseFloat(style.paddingLeft);
      const inner =
        page.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
      const first = page.querySelector("#top > div > *, #contact-intro > *");
      const top = first ? first.getBoundingClientRect().top - box.top : 0;
      // A whole number of squares fits the content width.
      const cell = inner / Math.round(inner / base);

      for (let y = top % cell; y <= height; y += cell) {
        line(width, (s) => [s, y]);
      }
      for (let x = left % cell; x <= width; x += cell) {
        line(height, (s) => [x, s]);
      }
    }

    function follow() {
      point.x += (target.x - point.x) * 0.12;
      point.y += (target.y - point.y) * 0.12;
      draw();
      // Stop once the grid has caught up: no work while the mouse rests.
      const near = Math.hypot(target.x - point.x, target.y - point.y) < 0.5;
      frame = near ? 0 : requestAnimationFrame(follow);
    }

    function onMove(event: PointerEvent) {
      if (!moving.matches) return;
      const box = canvas!.getBoundingClientRect();
      if (box.bottom < 0) return;
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      if (!frame) frame = requestAnimationFrame(follow);
    }

    draw();
    // The text moves a little once the fonts have loaded.
    document.fonts.ready.then(draw);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", draw);
    };
  }, [pathname]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="fade-down pointer-events-none absolute left-0 top-0 -z-10 h-screen w-full"
    />
  );
}
