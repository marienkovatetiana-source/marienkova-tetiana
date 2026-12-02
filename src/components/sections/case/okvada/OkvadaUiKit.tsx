import Image from "next/image";
import type { ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { okvadaColors, okvadaImages } from "@/data/cases/okvada/uikit";
import { Reveal } from "../../Reveal";
import { CaseCells } from "../CaseCells";

const result = [
  {
    label: "Mobile",
    title: "99 · 100 · 100 · 100",
    description:
      "Lighthouse on Home and Careers: performance, accessibility, best practices, SEO. The largest content paints in 2.1 s and nothing shifts.",
  },
  {
    label: "Desktop",
    title: "100 · 97–100 · 100 · 100",
    description:
      "The same pages. Home shows 97 for accessibility because the tool reads the service cards while they are still fading in. Once they settle, the colours pass. Measured on the live site on 2 December 2026.",
  },
];

const accessibility = [
  {
    label: "Phone first",
    title: "Made for the small screen",
    description:
      "The layout starts at 375 px. Body text is 16 px, and the driver page speaks in plain words: pay, schedule, truck, visa.",
  },
  {
    label: "Touch and focus",
    title: "Easy to tap, easy to see",
    description:
      "Buttons are 48 px high. Small links and icons get a 44 px tap area without changing the layout. Every control shows a focus ring, and the menu and cookie dialogs keep focus inside and close with Escape.",
  },
  {
    label: "Errors",
    title: "Said in words",
    description:
      "A red border and a message under the field, tied to the field for screen readers. Focus moves to the first field with an error.",
  },
  {
    label: "Motion",
    title: "Off when asked",
    description:
      "Reveals, overlapping sections and the stack of cards switch off for visitors who prefer reduced motion.",
  },
];

function KitCard({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <Reveal className={`h-full ${wide ? "md:col-span-2" : ""}`}>
      <div className="flex h-full flex-col gap-4 rounded-card border border-line p-6">
        <p className="font-display text-label text-ink-muted">{label}</p>
        {children}
      </div>
    </Reveal>
  );
}

// Images that are wider than a phone scroll sideways below `md`.
function Scrolling({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={label}
      className="overflow-x-auto outline-ink focus-visible:outline-2 focus-visible:outline-offset-2 md:overflow-visible"
    >
      {children}
    </div>
  );
}

export function OkvadaUiKit() {
  const { type, buttonStates, fieldStates, formStates } = okvadaImages;
  return (
    <article id="uikit" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>06 · UI Kit & accessibility</Badge>
        <h2 className="font-display text-heading text-ink md:text-display">
          The key pieces
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          The working pieces with their states. Token names are the same in
          Figma and in the code.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <KitCard label="Colour">
          <ul className="grid grid-cols-3 gap-x-3 gap-y-4">
            {okvadaColors.map((color) => (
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
              className="h-auto w-full"
            />
            <p className="font-text text-caption text-ink-muted">
              Barlow · headings
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-text text-body text-ink">
              Modern Mercedes-Benz trucks. Salary on the 10th, every month.
            </p>
            <p className="font-text text-caption text-ink-muted">
              Inter · text. JetBrains Mono for labels and data.
            </p>
          </div>
        </KitCard>
        <KitCard label="Pill button" wide>
          <Scrolling label="Button states, scrolls sideways">
            <Image
              src={buttonStates.src}
              width={buttonStates.width}
              height={buttonStates.height}
              alt={buttonStates.alt}
              className="h-auto w-max max-w-none md:w-full md:max-w-full"
            />
          </Scrolling>
          <p className="font-text text-caption text-ink-muted">
            Default, hover and loading, in navy and as an outline. A disabled
            button uses aria-disabled, so it stays in the focus order.
          </p>
        </KitCard>
        <KitCard label="Text field" wide>
          <Scrolling label="Text field states, scrolls sideways">
            <Image
              src={fieldStates.src}
              width={fieldStates.width}
              height={fieldStates.height}
              alt={fieldStates.alt}
              className="h-auto w-max max-w-none md:w-full md:max-w-full"
            />
          </Scrolling>
          <p className="font-text text-caption text-ink-muted">
            Default, focus, error with a text message, disabled.
          </p>
        </KitCard>
        <KitCard label="Lead form: default, error, sending, not sent" wide>
          <Scrolling label="Lead form states, scrolls sideways">
            <Image
              src={formStates.src}
              width={formStates.width}
              height={formStates.height}
              alt={formStates.alt}
              className="h-auto w-max max-w-none md:w-full md:max-w-full"
            />
          </Scrolling>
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
