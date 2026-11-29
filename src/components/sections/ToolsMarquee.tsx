"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

const tools = [
  "Figma",
  "FigJam",
  "Photoshop",
  "Illustrator",
  "Canva",
  "HTML",
  "CSS",
  "JavaScript",
  "Git & GitHub",
  "VS Code",
  "Storybook",
  "Vercel",
  "WordPress",
  "Webflow",
  "Framer",
  "Claude Code",
];

function ToolList({ copy = false }: { copy?: boolean }) {
  return (
    // The second copy only fills the loop: hidden from screen readers.
    <ul
      aria-hidden={copy || undefined}
      className={`flex flex-none items-center motion-reduce:flex-wrap motion-reduce:gap-y-2 ${
        copy ? "motion-reduce:hidden" : ""
      }`}
    >
      {tools.map((tool) => (
        <li
          key={tool}
          className="flex items-center gap-4 whitespace-nowrap pr-4 font-display text-heading text-ink"
        >
          {tool}
          <span
            aria-hidden="true"
            className="h-3 w-3 flex-none rounded-control border border-line bg-accent"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * The tools as a slow running line. It stops on hover and with the button.
 * With reduced motion it is a still list that wraps.
 */
export function ToolsMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="flex items-center gap-4">
      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className={`flex w-max animate-marquee hover:marquee-paused motion-reduce:w-auto motion-reduce:animate-none ${
            paused ? "marquee-paused" : ""
          }`}
        >
          <ToolList />
          <ToolList copy />
        </div>
      </div>
      <div className="flex-none motion-reduce:hidden">
        <Button variant="secondary" onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"}
          <span className="sr-only"> the list of tools</span>
        </Button>
      </div>
    </div>
  );
}
