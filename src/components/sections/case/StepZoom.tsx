"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";
import { Button } from "@/components/Button";
import { StepCard } from "@/components/StepCard";

type Step = Omit<ComponentProps<typeof StepCard>, "onOpen">;

/**
 * A process step whose picture opens larger in a window over the page, with the
 * number, title and text above it. The pictures are 1400 px wide, so the window
 * stays moderate and they stay sharp; on a phone the picture is swiped. A native
 * modal dialog: Escape or a click outside closes it, focus goes back to the card.
 */
export function StepZoom(step: Step) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { image, title, text, number } = step;

  // The page behind must not scroll while the picture is open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [open]);

  if (!image) return <StepCard {...step} />;

  return (
    <>
      <StepCard
        {...step}
        onOpen={() => {
          setOpen(true);
          ref.current?.showModal();
        }}
      />
      <dialog
        ref={ref}
        aria-label={title}
        onClose={() => setOpen(false)}
        // The backdrop belongs to the dialog itself; the content covers the rest.
        onClick={(event) => {
          if (event.target === ref.current) ref.current?.close();
        }}
        className="m-auto max-h-dvh w-full max-w-none bg-transparent p-4 text-ink backdrop:bg-ink/60 open:flex md:w-2/3"
      >
        {open ? (
          <div className="flex min-h-0 w-full flex-col gap-4 rounded-card bg-canvas p-4 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <p className="font-display text-heading text-ink">
                  {number}. {title}
                </p>
                <p className="font-text text-body text-ink-muted">{text}</p>
              </div>
              <Button
                variant="secondary"
                autoFocus
                onClick={() => ref.current?.close()}
              >
                Close
              </Button>
            </div>
            <div
              tabIndex={0}
              role="region"
              aria-label={`${title}: picture`}
              className="min-h-0 overflow-auto rounded-card border border-line outline-ink focus-visible:outline-2"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                unoptimized
                // Never narrower than this: on a phone it is swiped sideways.
                style={{ minWidth: 600 }}
                className="h-auto w-full"
              />
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
