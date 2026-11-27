"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { StackCard } from "@/components/StackCard";
import { StackCounter } from "@/components/StackCounter";
import { Reveal } from "./Reveal";

const decisions = [
  {
    number: "01",
    title: "Research before screens",
    text: "Most companies list vacancies as a plain list of requirements. For OKVADA I designed a separate page that answers every question drivers have. It is easy to track in SEO and to promote with ads.",
  },
  {
    number: "02",
    title: "Answer the main doubt",
    text: "Clients of Plantin Beauty Studio often didn't know which service to choose. A block of answers and a WhatsApp button close that doubt.",
  },
  {
    number: "03",
    title: "One person from design to code",
    text: "I move the design into code myself, so nothing gets lost between the designer and the developer.",
  },
];

// Each next card sits a little lower in the stack. Top and bottom padding add
// up to the same height, so the steps stay when the stack scrolls away.
const offsets = ["md:pb-8", "md:pt-4 md:pb-4", "md:pt-6 md:pb-2", "md:pt-8"];
// All cards have one shape from `md`, so the upper one covers the lower one.
const cardBox = "md:flex md:aspect-cover md:flex-col";

export function ApproachStack() {
  const listRef = useRef<HTMLOListElement>(null);
  // Index of the card that is now in front.
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    function onScroll() {
      const cards = Array.from(
        listRef.current?.querySelectorAll("article") ?? [],
      );
      let reached = 0;
      cards.forEach((card, index) => {
        // A card is current once it has come up to the middle of the screen.
        if (card.getBoundingClientRect().top <= window.innerHeight / 2) {
          reached = index;
        }
      });
      setCurrent(reached);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const onCallToAction = current >= decisions.length;

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
      <div className="lg:w-1/3">
        {/* From `lg` the heading stays beside the cards, with the counter. */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-section">
          <Reveal className="flex flex-col gap-6">
            <Badge>Approach</Badge>
            <h2 className="font-display text-heading text-ink md:text-display">
              Decisions that shape every site
            </h2>
          </Reveal>
          <div
            className={`hidden lg:block ${onCallToAction ? "lg:invisible" : ""}`}
          >
            <StackCounter
              current={Math.min(current + 1, decisions.length)}
              total={decisions.length}
            />
          </div>
        </div>
      </div>
      <ol ref={listRef} className="flex w-full flex-col gap-6 md:gap-8 lg:w-2/3">
        {decisions.map((decision, index) => (
          <li
            key={decision.number}
            className={`md:sticky md:top-section ${offsets[index]}`}
          >
            <div className={cardBox}>
              <Reveal className="flex flex-1 flex-col">
                <StackCard {...decision} />
              </Reveal>
            </div>
          </li>
        ))}
        <li className={`md:sticky md:top-section ${offsets[3]}`}>
          <div className={cardBox}>
            <Reveal className="flex flex-1 flex-col">
              <StackCard
                tone="accent"
                title="Looking for a UI/UX designer who codes?"
              >
                <Button href="#contact" variant="secondary" arrow className="w-full md:w-auto">
                  Contact me about a role
                </Button>
              </StackCard>
            </Reveal>
          </div>
        </li>
        {/* Room to scroll, so the call to action stays on top for a moment. */}
        <li aria-hidden="true" className="hidden md:block md:py-section" />
      </ol>
    </div>
  );
}
