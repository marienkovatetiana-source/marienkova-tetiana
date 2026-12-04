"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ReviewCard } from "@/components/ReviewCard";
import { StackCard } from "@/components/StackCard";
import { StackCounter } from "@/components/StackCounter";
import { linkedinRecommendationsHref } from "./links";
import { Reveal } from "./Reveal";

// Real reviews, approved by the business owners and quoted as written.
const reviews = [
  {
    quote: [
      "We had no website at all. We also had no time to sit down and figure out what it should look like. Tatiana understood that and took the process into her own hands. We filled in the brief together, and she worked out the rest herself. She looked at competitors and asked questions whenever something didn't add up.",
      "We mostly work with long-term partners, so we don't need a site that pushes sales. We needed a site that shows people they can rely on us. Tatiana got that the first time.",
      "We didn't have a logo either. All I had were pictures in my head of how I wanted it to look. Tatiana drew exactly what I had imagined.",
      "What surprised me most was that instead of pictures, she showed us a working site we could open and scroll through. It made it much easier to see what we'd end up with.",
    ].join("\n\n"),
    name: "Andrius",
    highlight:
      "We needed a site that shows people they can rely on us. Tatiana got that the first time.",
    role: "Director of UAB Okvada",
  },
  {
    quote: [
      "I wanted the website to feel like the salon itself. Calm, with no loud buttons and no stock photos. Tatiana took photos of our real work and built the design around them.",
      "I liked that she thought about our clients: how they could quickly find the right service and book it. She was easy to talk to and always quick with changes.",
      "Unfortunately, because of a move, I had to close the salon in Antwerp. I'm now getting a new studio ready in Germany, and this project will be really useful. The layout is beautiful and every detail is thought through, so I can rebuild it under a new name and launch it again.",
    ].join("\n\n"),
    name: "Vesta",
    highlight: "The layout is beautiful and every detail is thought through.",
    role: "Owner of Plantin Beauty Studio",
  },
  {
    quote: [
      "I've been working with Tanya for a while now, and we've done more than one project together. She's always easy and comfortable to work with, and she's always willing to meet me halfway. If she disagrees with one of my decisions, she suggests another way and explains why.",
      "For a long time I had this idea of a homepage built around a wheel, where every part of it leads somewhere. I just couldn't figure out how to make it look good and keep it strict, so it wouldn't turn into a wheel of fortune or a casino. Huge thanks to Tanya for finding that balance and designing every page of the site for us.",
      "Tanya works hard and comes up with ideas I wouldn't have thought of myself. You can hand her creatives, a logo or the code of a website, and she'll handle it. If a task is new to her, she learns it very quickly. I'm really happy to have design and development in one pair of hands, so we didn't have to hire two separate people.",
    ].join("\n\n"),
    name: "Alexander",
    highlight:
      "I'm really happy to have design and development in one pair of hands.",
    role: "Founder of VISEORI",
    sourceHref: linkedinRecommendationsHref,
  },
];

// Each next card sits a little lower in the stack. Top and bottom padding add
// up to the same height, so the steps stay when the stack scrolls away.
const offsets = ["md:pb-8", "md:pt-4 md:pb-4", "md:pt-6 md:pb-2", "md:pt-8"];
// The shape of a card from `md`; a long text makes it taller.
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

  // Texts differ in length: give every card the height of the tallest, so the
  // upper card always covers the lower one.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const boxes = Array.from(list.querySelectorAll<HTMLElement>("[data-card]"));
    const wide = window.matchMedia("(min-width: 768px)");

    function equalize() {
      boxes.forEach((box) => {
        box.style.height = "";
        box.style.aspectRatio = "";
      });
      if (!wide.matches) return;
      const tallest = Math.max(...boxes.map((box) => box.offsetHeight));
      boxes.forEach((box) => {
        // With the ratio kept, a taller box would also get wider.
        box.style.aspectRatio = "auto";
        box.style.height = `${tallest}px`;
      });
    }

    equalize();
    document.fonts.ready.then(equalize);
    window.addEventListener("resize", equalize);
    return () => window.removeEventListener("resize", equalize);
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
      <ol
        ref={listRef}
        className="flex w-full flex-col gap-6 md:gap-8 lg:w-2/3"
      >
        {reviews.map((review, index) => (
          <li
            key={review.name}
            className={`md:sticky md:top-section ${offsets[index]}`}
          >
            <div data-card className={cardBox}>
              <Reveal className="flex flex-1 flex-col">
                <ReviewCard {...review} />
              </Reveal>
            </div>
          </li>
        ))}
        <li className={`md:sticky md:top-section ${offsets[3]}`}>
          <div data-card className={cardBox}>
            <Reveal className="flex flex-1 flex-col">
              <StackCard
                tone="accent"
                title="Looking for a UI/UX designer who codes?"
              >
                <div className="flex flex-col gap-2">
                  <p className="font-display text-lead text-ink">
                    Full-time roles
                  </p>
                  <p className="font-text text-body text-ink">
                    Remote worldwide, any time zone
                    <br />
                    Hybrid in Kaunas or Vilnius
                  </p>
                </div>
                <p className="font-display text-lead text-ink">
                  Also open to short projects
                </p>
                {/* `Button` has its own wrapper, so the position is set here. */}
                <div className="mt-auto flex w-full flex-col md:w-auto">
                  <Button
                    href="#contact"
                    variant="secondary"
                    arrow
                    className="w-full md:w-auto"
                  >
                    Let&apos;s work together
                  </Button>
                </div>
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
