"use client";

import Image from "next/image";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createAnimations } from "./sceneMotion";
import type { SceneMotion } from "./sceneMotion";

interface SceneImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** A sticky header kept on top of a frame that scrolls. */
  header?: { src: string; width: number; height: number };
}

export interface DeviceSceneProps {
  /** One image for a scroll scene, the frames in order for a click path. */
  desktop: SceneImage[];
  mobile: SceneImage[];
  caption: string;
  /** Bold title above the caption text (for the Solution scenes). */
  title?: string;
  /**
   * `clip`: the screens are a fixed window onto the top of a long page
   * (hero). `viewport`: the images are whole viewport screenshots, so the
   * screens take the shape of the image.
   */
  fit?: "clip" | "viewport";
  /** With `viewport`: the laptop and the phone keep the sizes of `clip`. */
  smallPhone?: boolean;
  /** What moves. Without it, or with reduced motion, the scene stands still. */
  motion?: SceneMotion;
}

function Frames({
  images,
  priority,
  fill = false,
}: {
  images: SceneImage[];
  priority: boolean;
  /** Every frame fills the screen (a phone has a fixed shape). */
  fill?: boolean;
}) {
  return (
    <>
      {images.map((image, index) => (
        <Fragment key={image.src}>
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            aria-hidden={image.alt ? undefined : true}
            unoptimized
            priority={priority && index === 0}
            // The first frame sets the size and shows when nothing moves; the
            // others lie on top, hidden.
            className={
              index === 0 && !fill
                ? "block h-auto w-full"
                : `absolute inset-0 block h-full w-full object-cover object-top ${
                    index === 0 ? "" : "opacity-0"
                  }`
            }
          />
          {image.header ? (
            <Image
              src={image.header.src}
              width={image.header.width}
              height={image.header.height}
              alt=""
              aria-hidden="true"
              unoptimized
              data-overlay={index}
              className="absolute inset-x-0 top-0 block h-auto w-full opacity-0"
            />
          ) : null}
        </Fragment>
      ))}
    </>
  );
}

function Cursor({ kind }: { kind: "arrow" | "touch" }) {
  return (
    <span
      aria-hidden="true"
      data-cursor=""
      className="pointer-events-none absolute left-1/2 top-1/2 opacity-0 origin-top-left"
    >
      {kind === "arrow" ? (
        <svg
          viewBox="0 0 22 26"
          className="h-6 w-5 fill-ink stroke-canvas"
          strokeWidth="1.6"
          strokeLinejoin="round"
        >
          <path d="M2 2 2 21 7.5 16 11 24 14.5 22.5 11 15 18 15Z" />
        </svg>
      ) : (
        <span className="-ml-3 -mt-3 block h-6 w-6 rounded-control border-2 border-canvas bg-ink/35" />
      )}
    </span>
  );
}

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const media = window.matchMedia(reducedQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Laptop and phone side by side. While the scene is on screen, both screens
 * run the same motion in step (a scroll or a click path). It starts from the
 * beginning as soon as the scene appears and goes back to the first frame
 * when it leaves. A click on the screens pauses it, the next click plays it
 * again; there is no drawn button, a hidden one serves the keyboard.
 */
export function DeviceScene({
  desktop,
  mobile,
  caption,
  title,
  fit = "clip",
  smallPhone = false,
  motion,
}: DeviceSceneProps) {
  const clip = fit === "clip";
  const small = clip || smallPhone;
  const figureRef = useRef<HTMLElement>(null);
  const animationsRef = useRef<Animation[]>([]);
  const pausedRef = useRef(false);
  // The scene moves only without reduced motion (and never before hydration).
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => true,
  );
  const animated = Boolean(motion) && !reduced;
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const figure = figureRef.current;
    if (!figure || !motion || reduced) return;

    let visible = false;

    function stop() {
      animationsRef.current.forEach((animation) => animation.cancel());
      animationsRef.current = [];
      // The next appearance starts from the beginning, playing.
      pausedRef.current = false;
      setPaused(false);
    }
    function start(time = 0) {
      animationsRef.current.forEach((animation) => animation.cancel());
      if (!figure || !motion) return;
      animationsRef.current = createAnimations(figure, motion);
      animationsRef.current.forEach((animation) => {
        animation.currentTime = time;
        if (pausedRef.current) animation.pause();
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.1 },
    );
    observer.observe(figure);

    // A scroll depends on the size of the images: rebuild it when they change.
    let resizer: ResizeObserver | undefined;
    if (motion.type === "scroll") {
      resizer = new ResizeObserver(() => {
        if (!visible) return;
        start(Number(animationsRef.current[0]?.currentTime ?? 0));
      });
      figure
        .querySelectorAll("img")
        .forEach((image) => resizer?.observe(image));
    }

    return () => {
      observer.disconnect();
      resizer?.disconnect();
      stop();
    };
  }, [motion, reduced]);

  function toggle() {
    if (!animated) return;
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    animationsRef.current.forEach((animation) =>
      next ? animation.pause() : animation.play(),
    );
  }

  return (
    <figure ref={figureRef} className="flex flex-col gap-4">
      <div
        onClick={toggle}
        className={`relative rounded-card pb-6 outline-ink focus-within:outline-2 focus-within:outline-offset-2 ${
          animated ? "cursor-pointer" : ""
        }`}
      >
        {animated ? (
          <button
            type="button"
            aria-pressed={paused}
            onClick={(event) => event.stopPropagation()}
            onKeyUp={(event) => {
              if (event.key === " " || event.key === "Enter") toggle();
            }}
            className="sr-only"
          >
            Pause animation: {title ?? "home page"}
          </button>
        ) : null}
        <div className={`hidden md:block ${small ? "w-11/12" : "w-5/6"}`}>
          <div className="rounded-card bg-ink p-3">
            <div
              data-screen="desktop"
              className={`relative overflow-hidden bg-canvas ${clip ? "aspect-cover" : ""}`}
            >
              <Frames images={desktop} priority={clip} />
              {desktop.length > 1 ? <Cursor kind="arrow" /> : null}
            </div>
          </div>
          <div
            aria-hidden="true"
            className="mx-auto h-3 w-full rounded-control bg-line"
          />
        </div>
        {/* Below `md` only the phone is shown, in the middle. */}
        <div
          data-screen="mobile"
          className={`relative mx-auto aspect-phone w-1/2 overflow-hidden rounded-card border-8 border-ink bg-canvas md:absolute md:bottom-0 md:right-0 md:mx-0 ${
            small ? "md:w-1/5" : "md:w-1/4"
          }`}
        >
          <Frames images={mobile} priority={clip} fill={!clip} />
          {mobile.length > 1 ? <Cursor kind="touch" /> : null}
        </div>
      </div>
      <figcaption className="flex flex-col gap-1">
        {title ? (
          <strong className="font-display text-heading text-ink">
            {title}
          </strong>
        ) : null}
        <span
          className={
            title
              ? "font-text text-body text-ink-muted"
              : "font-text text-caption text-ink-muted"
          }
        >
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}
