import Image from "next/image";
import { Badge } from "@/components/Badge";
import { viseoriColors, viseoriImages } from "@/data/cases/viseori/uikit";
import { Reveal } from "../../Reveal";
import { CaseCells } from "../CaseCells";
import { KitCard, Scrolling } from "../KitCard";

const result = [
  {
    label: "Lighthouse",
    title: "100 · 100 · 100",
    description:
      "Performance, best practices and SEO on seven pages of the live site, mobile and desktop. The largest content paints within 1.2 s.",
  },
  {
    label: "Lighthouse",
    title: "96–100",
    description: "Accessibility on the same pages.",
  },
];

const accessibility = [
  {
    label: "Contrast",
    title: "Readable on dark",
    description:
      "On the page background, main text is 18:1, secondary text 8.7:1, lime 15.7:1 and blue 7:1.",
  },
  {
    label: "Small screens",
    title: "Works from 320 px",
    description: "Body text is 16 px, with no sideways scroll of the page.",
  },
  {
    label: "Touch and focus",
    title: "Easy to tap and see",
    description:
      "Main buttons are at least 48 px high, and keyboard focus is visible.",
  },
  {
    label: "Errors",
    title: "Said in words",
    description:
      "A red border and a message under the field, tied to it for screen readers.",
  },
  {
    label: "Motion",
    title: "Off when asked",
    description: "Scroll animations switch off for reduced motion.",
  },
];

export function ViseoriUiKit() {
  const { type, buttonStates, formStates } = viseoriImages;
  return (
    <article id="uikit" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>06 · UI Kit & accessibility</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
          The key pieces
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          Eight colour tokens, two typefaces, buttons and the request form with
          their states.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <KitCard label="Colour">
          <ul className="grid grid-cols-2 gap-x-3 gap-y-4">
            {viseoriColors.map((color) => (
              <li key={color.name} className="flex flex-col gap-2">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: color.value }}
                  className="block h-12 rounded-control border border-line"
                />
                <span className="font-text text-caption text-ink">
                  {color.name}
                </span>
              </li>
            ))}
          </ul>
        </KitCard>
        <KitCard label="Type">
          <div className="flex flex-col gap-2">
            <Image
              src={type.src}
              width={type.width}
              height={type.height}
              alt={type.alt}
              className="h-auto w-full rounded-card"
            />
            <p className="font-text text-caption text-ink-muted">
              Manrope · headings
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-text text-body text-ink">
              We build websites and online stores and promote them on Google.
            </p>
            <p className="font-text text-caption text-ink-muted">
              Inter · text
            </p>
          </div>
        </KitCard>
        <KitCard label="Button" wide>
          <Scrolling label="Button states, scrolls sideways">
            <Image
              src={buttonStates.src}
              width={buttonStates.width}
              height={buttonStates.height}
              alt={buttonStates.alt}
              className="h-auto w-max max-w-none rounded-card md:w-full md:max-w-full"
            />
          </Scrolling>
          <p className="font-text text-caption text-ink-muted">
            Primary and secondary, large and small: default, hover, focus,
            disabled.
          </p>
        </KitCard>
        <KitCard label="Request form: default, errors" wide>
          <Scrolling label="Request form states, scrolls sideways">
            <Image
              src={formStates.src}
              width={formStates.width}
              height={formStates.height}
              alt={formStates.alt}
              className="h-auto w-max max-w-none rounded-card md:w-full md:max-w-full"
            />
          </Scrolling>
          <p className="font-text text-caption text-ink-muted">
            Name is required, plus a phone number or an email.
          </p>
        </KitCard>
      </div>
      <Reveal className="flex flex-col gap-4">
        <h3 className="font-display text-heading text-ink">Result</h3>
      </Reveal>
      <CaseCells cells={result} columns={2} />
      <Reveal className="flex flex-col gap-4">
        <h3 className="font-display text-heading text-ink">Accessibility</h3>
      </Reveal>
      <CaseCells cells={accessibility} columns={2} />
    </article>
  );
}
