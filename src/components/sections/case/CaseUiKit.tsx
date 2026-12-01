import Image from "next/image";
import type { ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { plantinColors, plantinImages } from "@/data/cases/plantin/uikit";
import { Reveal } from "../Reveal";

function KitCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal className="h-full">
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
        <Badge>05 · UI Kit</Badge>
        <h2 className="font-display text-heading text-ink md:text-display">
          The key pieces
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          About 45 components and their tokens. The same names in Figma and in
          the code.
        </p>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2">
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
            src={plantinImages.buttons.src}
            width={plantinImages.buttons.width}
            height={plantinImages.buttons.height}
            alt={plantinImages.buttons.alt}
            className="h-auto w-full"
          />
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
      </div>
    </article>
  );
}
