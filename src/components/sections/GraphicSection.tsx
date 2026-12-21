import Image, { type StaticImageData } from "next/image";
import inza from "@/assets/graphic/inza.jpg";
import jelly from "@/assets/graphic/jelly.jpg";
import okvada from "@/assets/graphic/okvada.jpg";
import plantin from "@/assets/graphic/plantin.jpg";
import pns from "@/assets/graphic/pns.jpg";
import vesta from "@/assets/graphic/vesta.jpg";
import { Tag } from "@/components/Tag";
import { CaseContact } from "./case/CaseContact";
import { Reveal } from "./Reveal";

interface Work {
  name: string;
  /** What I did. Without it the name is enough. */
  text?: string;
  image: StaticImageData;
  alt: string;
  tags: string[];
}

const works: Work[] = [
  {
    name: "PNS Belgium",
    text: "Logo design for a company with several lines of business: the mark, its colour versions and how it works on stationery.",
    image: pns,
    tags: ["Logo design", "Colour versions"],
    alt: "PNS Belgium logo on a mug, pen, notebook and letter on an office desk",
  },
  {
    name: "Okvada",
    text: "Brand design for a road freight company: logo, colour versions, typography, truck and workwear branding, and the website.",
    image: okvada,
    tags: [
      "Logo design",
      "Colour palette",
      "Typography",
      "Vehicle and workwear branding",
      "Web design",
    ],
    alt: "Okvada logo on a truck curtain, a work jacket, a polo shirt and a hi-vis vest",
  },
  {
    name: "Plantin Beauty",
    text: "Design for a beauty salon: price list and business cards, website, Google Ads banners and Instagram creatives.",
    image: plantin,
    tags: ["Price list", "Business cards", "Web design", "Ad creatives"],
    alt: "Plantin price list in an acrylic stand with business cards on a salon counter",
  },
  {
    name: "Jelly Gelly",
    text: "Flyers for the Belgian representative of the nail brand Jelly Gelly.",
    image: jelly,
    tags: ["Flyers"],
    alt: "Three Jelly Gelly flyers: a discount, a workshop and a masterclass",
  },
  {
    name: "Vesta PMU",
    text: "Light, minimal business cards for a permanent makeup artist in Munich.",
    image: vesta,
    tags: ["Business cards"],
    alt: "Vesta PMU business cards, front and back, on marble",
  },
  {
    name: "INZA",
    text: "Dark, minimal business cards for a permanent makeup studio in Aachen.",
    image: inza,
    tags: ["Business cards"],
    alt: "INZA business cards, front and back, on dark stone",
  },
];

// As in the reviews: each next card sits a little lower in the sticky stack.
const offsets = [
  "md:pb-8",
  "md:pt-2 md:pb-6",
  "md:pt-4 md:pb-4",
  "md:pt-6 md:pb-2",
  "md:pt-8",
  "md:pt-8",
];

// The same three sheets as the work cards, one after another.
const tones = [
  { sheet: "bg-surface text-ink", muted: "text-ink-muted", dark: false },
  { sheet: "bg-accent text-ink", muted: "text-ink/70", dark: false },
  { sheet: "bg-ink text-canvas", muted: "text-canvas/70", dark: true },
];

/**
 * Brand and print work: one stack of folded sheets, each with its own text.
 * The content is narrower than the sheet and the cards stick near the top, so a
 * whole card fits the screen of a laptop before the next one covers it.
 */
export function GraphicSection() {
  return (
    <>
      <div className="flex flex-col gap-8 py-8 md:py-section">
        <h1 className="font-display text-hero text-ink md:text-display">
          Brand and graphic design
        </h1>
        <ul className="flex flex-col gap-6 md:gap-8">
          {works.map((work, index) => {
            const tone = tones[index % tones.length];
            return (
              <li
                key={work.name}
                className={`md:sticky md:top-8 ${offsets[index]}`}
              >
                <Reveal>
                  {/* One shape from `lg`, so a card hides the one under it. */}
                  <article
                    className={`fold-corner relative rounded-card p-4 ${tone.sheet}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`fold-flap absolute right-0 top-0 ${tone.dark ? "bg-ink-muted" : "bg-line"}`}
                    />
                    {/* The content keeps to the middle of the wide sheet, so
                        the folded corner stays clear of it. */}
                    <div className="flex flex-col gap-4 lg:mx-auto lg:aspect-cover lg:w-5/6 lg:flex-row lg:gap-6">
                      <div className="flex flex-col gap-3 p-2 lg:w-1/3">
                        <h2 className="pr-8 lg:pr-0 font-display text-heading md:text-section">
                          {work.name}
                        </h2>
                        {work.text ? (
                          <p className={`font-text text-body ${tone.muted}`}>
                            {work.text}
                          </p>
                        ) : null}
                        <ul className="flex flex-wrap gap-2 pt-3 lg:mt-auto">
                          {work.tags.map((tag) => (
                            <li key={tag}>
                              <Tag tone={tone.dark ? "dark" : "light"}>
                                {tag}
                              </Tag>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col justify-center lg:w-2/3">
                        <Image
                          src={work.image}
                          alt={work.alt}
                          sizes="(min-width: 1024px) 55vw, 100vw"
                          placeholder="blur"
                          className="h-auto w-full rounded-card"
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
      <CaseContact />
    </>
  );
}
