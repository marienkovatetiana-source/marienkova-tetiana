"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ReviewCard } from "@/components/ReviewCard";
import { StackCard } from "@/components/StackCard";
import { StackCounter } from "@/components/StackCounter";
import { Reveal } from "./Reveal";

// TODO: replace with real client reviews before publishing.
const reviews = [
  {
    quote:
      "Tetiana turned a messy brief into a clear, fast website. Our services finally make sense to visitors, and the enquiries we get are far more relevant.",
    name: "Daniel Brooks",
    role: "Operations Manager, logistics company",
  },
  {
    quote:
      "Design and code came from one person, so nothing got lost between the mockup and the live site. Communication was easy and deadlines were kept.",
    name: "Sofia Marin",
    role: "Marketing Lead, digital agency",
  },
  {
    quote:
      "Our new site looks premium and is simple to use on a phone. Clients now book online without calling us first.",
    name: "Irina Volkova",
    role: "Owner, beauty studio",
  },
];

// Each next card sits a little lower in the stack. Top and bottom padding add
// up to the same height, so the steps stay when the stack scrolls away.
const offsets = ["md:pb-8", "md:pt-4 md:pb-4", "md:pt-6 md:pb-2", "md:pt-8"];
// All cards have one shape from `md`, so the upper one covers the lower one.
const cardBox = "md:flex md:aspect-cover md:flex-col";

export function ReviewsStack() {
  const listRef = useRef<HTMLOListElement>(null);
  // Index of the card that is now in front.
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    function onScroll() {
      const cards = Array.from(
        listRef.current?.querySelectorAll("figure, article") ?? [],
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

  const onCallToAction = current >= reviews.length;

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
      <div className="lg:w-1/3">
        {/* From `lg` the heading stays beside the cards, with the counter. */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-section">
          <Reveal className="flex flex-col gap-6">
            <Badge as="h2">Client reviews</Badge>
          </Reveal>
          <div
            className={`hidden lg:block ${onCallToAction ? "lg:invisible" : ""}`}
          >
            <StackCounter
              current={Math.min(current + 1, reviews.length)}
              total={reviews.length}
            />
          </div>
        </div>
      </div>
      <ol ref={listRef} className="flex w-full flex-col gap-6 md:gap-8 lg:w-2/3">
        {reviews.map((review, index) => (
          <li
            key={review.name}
            className={`md:sticky md:top-section ${offsets[index]}`}
          >
            <div className={cardBox}>
              <Reveal className="flex flex-1 flex-col">
                <ReviewCard {...review} />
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
