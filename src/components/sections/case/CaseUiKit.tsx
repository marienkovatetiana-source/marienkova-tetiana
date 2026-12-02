import Image from "next/image";
import type { ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { plantinColors, plantinImages } from "@/data/cases/plantin/uikit";
import { Reveal } from "../Reveal";
import { CaseCells } from "./CaseCells";

const accessibility = [
  {
    label: "Contrast",
    title: "WCAG AA",
    description:
      "Body text is 13:1 on white, secondary text 7:1, the error red 6.5:1.",
  },
  {
    label: "Focus and touch",
    title: "Easy to see and tap",
    description:
      "A 2 px focus outline on every interactive element, white on dark blocks. Buttons and fields are 48 px high; FAQ rows, checkboxes and links are at least 44 px.",
  },
  {
    label: "Keyboard",
    title: "Works without a mouse",
    description:
      "A skip link and landmarks on every page. Menus, the cookie dialog and the course application close with Escape; the application keeps focus inside and gives it back.",
  },
  {
    label: "Errors",
    title: "Said in words",
    description:
      "A red border and a text message under the field, so colour is not the only signal. The field is marked invalid for screen readers.",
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

export function CaseUiKit() {
  return (
    <article id="uikit" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>06 · UI Kit & accessibility</Badge>
        <h2 className="font-display text-section text-ink md:text-display">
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
            {plantinColors.map((color) => (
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
              src={plantinImages.type.src}
              width={plantinImages.type.width}
              height={plantinImages.type.height}
              alt={plantinImages.type.alt}
              className="h-auto w-full"
            />
            <p className="font-text text-caption text-ink-muted">
              Anonymous Pro · headings
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <p className="font-text text-body text-ink">
              Manicure, gel polish, BIAB and gel extensions that last.
            </p>
            <p className="font-text text-caption text-ink-muted">
              Inter · text
            </p>
          </div>
        </KitCard>
        <KitCard label="Buttons: primary and secondary">
          <Image
            src={plantinImages.buttonStates.src}
            width={plantinImages.buttonStates.width}
            height={plantinImages.buttonStates.height}
            alt={plantinImages.buttonStates.alt}
            className="h-auto w-full"
          />
          <p className="font-text text-caption text-ink-muted">
            Default, hover, pressed, focus, disabled. Large and medium.
          </p>
        </KitCard>
        <KitCard label="Helper row: default and hover">
          <Image
            src={plantinImages.helperRow.src}
            width={plantinImages.helperRow.width}
            height={plantinImages.helperRow.height}
            alt={plantinImages.helperRow.alt}
            className="h-auto w-full"
          />
        </KitCard>
        <KitCard label="Text field" wide>
          {/* Five fields side by side: scrolls sideways on a phone. */}
          <div
            tabIndex={0}
            role="region"
            aria-label="Text field states, scrolls sideways"
            className="overflow-x-auto outline-ink focus-visible:outline-2 focus-visible:outline-offset-2 md:overflow-visible"
          >
            <Image
              src={plantinImages.fieldStates.src}
              width={plantinImages.fieldStates.width}
              height={plantinImages.fieldStates.height}
              alt={plantinImages.fieldStates.alt}
              className="h-auto w-max max-w-none md:w-full md:max-w-full"
            />
          </div>
          <p className="font-text text-caption text-ink-muted">
            Default, focus, filled, error, disabled. On the demo site the
            border also darkens on hover.
          </p>
        </KitCard>
      </div>
      <Reveal className="flex flex-col gap-4">
        <h3 className="font-display text-heading text-ink">Accessibility</h3>
      </Reveal>
      <CaseCells cells={accessibility} columns={2} />
    </article>
  );
}
