// Motion of the device scenes. Pure DOM code: no React, no styles.
// All times are percents of one loop, as on the case canvas.

export interface Click {
  /** Centre of the target, % of the screen (from the JSON of the path). */
  x: number;
  y: number;
  /** The cursor arrives, optionally holds, presses, releases, optionally waits. */
  arrive: number;
  hold?: number;
  press: number;
  release: number;
  leave?: number;
  /** The cursor only rests on the target, without pressing. */
  hover?: boolean;
  /**
   * The cursor is hidden until this time, then fades in beside the target.
   * For a click after a stretch where the page changes without a click.
   */
  showAt?: number;
  /** The cursor fades out at this time, after the click. */
  hideAt?: number;
}

export interface ScrollMotion {
  type: "scroll";
  /** Loop length, ms. */
  duration: number;
  /** Where each screen stops: % of the image height (from the JSON of stops). */
  stops: { desktop: number[]; mobile: number[] };
}

export interface FlowMotion {
  type: "flow";
  duration: number;
  /** Where one frame gives way to the next, % of the loop. */
  boundaries: number[];
  /** The cross-fade starts this many percents before a boundary. */
  lead: number;
  /** Length of the fade at each boundary, % of the loop. 1 if not given. */
  fades?: number[];
  /** Frames that are tall pieces of a page and scroll between two times. */
  scrolls?: {
    index: number;
    from: number;
    to: number;
    /** Short breaths on the way, as parts (0–1) of the distance. */
    stops?: { desktop: number[]; mobile: number[] };
  }[];
  cursor: {
    desktop: Click[];
    mobile: Click[];
    /** The cursor appears at this percent, from a spot near the first target. */
    appearAt: number;
    /** The cursor disappears at this percent. */
    hideAt: number;
  };
}

export type SceneMotion = ScrollMotion | FlowMotion;

function scrollKeyframes(
  image: HTMLElement,
  screen: HTMLElement,
  stops: number[],
): Keyframe[] {
  const imageHeight = image.getBoundingClientRect().height;
  const screenHeight = screen.clientHeight;
  const bottom = Math.max(imageHeight - screenHeight, 0);
  const y = (percent: number) =>
    `translateY(${-Math.min((percent / 100) * imageHeight, bottom)}px)`;
  const ease = "ease-in-out";

  // Continuous: no rest at the start, only a short breath at each section.
  // The page is passed in equal steps down to the footer; then the loop
  // starts again from the top, with no scroll back up.
  const targets = [...stops, 100];
  const step = 100 / targets.length;
  const breath = 1.2;
  const frames: Keyframe[] = [{ offset: 0, transform: y(0), easing: ease }];
  targets.forEach((target, index) => {
    const leave = step * (index + 1);
    const value = y(target);
    frames.push({
      offset: (leave - breath) / 100,
      transform: value,
      easing: ease,
    });
    frames.push({ offset: leave / 100, transform: value, easing: ease });
  });
  return frames;
}

// A frame fades in on top of the one before, which stays opaque under it until
// the fade is over: the screen never shows through, so nothing blinks.
function frameKeyframes(
  index: number,
  count: number,
  { boundaries, lead, fades }: FlowMotion,
): Keyframe[] {
  const points: [number, number][] = [];
  const first = index === 0;
  const last = index === count - 1;
  points.push([0, first ? 1 : 0]);
  if (!first) {
    const start = boundaries[index - 1] - lead;
    points.push([start, 0], [start + (fades?.[index - 1] ?? 1), 1]);
  }
  if (!last) {
    const end = boundaries[index] - lead + (fades?.[index] ?? 1);
    points.push([end, 1], [end + 0.01, 0]);
  }
  points.push([100, last ? 1 : 0]);
  return points.map(([time, opacity]) => ({ offset: time / 100, opacity }));
}

function cursorKeyframes(
  clicks: Click[],
  appearAt: number,
  hideAt: number,
): Keyframe[] {
  const ease = "ease-in-out";
  const at = (
    time: number,
    x: number,
    y: number,
    scale: number,
    opacity: number,
  ): Keyframe => ({
    offset: time / 100,
    left: `${x}%`,
    top: `${y}%`,
    transform: `scale(${scale})`,
    opacity,
    easing: ease,
  });

  const first = clicks[0];
  const startX = first.x + 8;
  const startY = first.y + 12;
  const frames: Keyframe[] = [
    at(0, startX, startY, 1, 0),
    at(appearAt, startX, startY, 1, first.showAt === undefined ? 1 : 0),
  ];
  const fade = 1.2;
  for (const click of clicks) {
    if (click.showAt !== undefined) {
      frames.push(at(click.showAt, click.x + 8, click.y + 12, 1, 0));
      frames.push(at(click.showAt + fade, click.x + 8, click.y + 12, 1, 1));
    }
    frames.push(at(click.arrive, click.x, click.y, 1, 1));
    if (click.hold !== undefined)
      frames.push(at(click.hold, click.x, click.y, 1, 1));
    frames.push(at(click.press, click.x, click.y, click.hover ? 1 : 0.75, 1));
    frames.push(at(click.release, click.x, click.y, 1, 1));
    if (click.leave !== undefined)
      frames.push(at(click.leave, click.x, click.y, 1, 1));
    if (click.hideAt !== undefined) {
      frames.push(at(click.hideAt, click.x, click.y, 1, 1));
      frames.push(at(click.hideAt + fade, click.x, click.y, 1, 0));
    }
  }
  const end = clicks[clicks.length - 1];
  frames.push(at(hideAt, end.x, end.y, 1, 0));
  frames.push(at(100, end.x, end.y, 1, 0));
  return frames;
}

/**
 * Creates the animations of a scene, all running from the start.
 * Desktop and mobile always share the duration and the key points, so they
 * stay in step.
 */
export function createAnimations(
  figure: HTMLElement,
  motion: SceneMotion,
): Animation[] {
  const animations: Animation[] = [];
  const screens = ["desktop", "mobile"] as const;

  for (const name of screens) {
    const screen = figure.querySelector<HTMLElement>(`[data-screen="${name}"]`);
    if (!screen) continue;
    const images = Array.from(
      screen.querySelectorAll<HTMLElement>("img:not([data-overlay])"),
    );

    if (motion.type === "scroll") {
      const image = images[0];
      if (!image) continue;
      animations.push(
        image.animate(scrollKeyframes(image, screen, motion.stops[name]), {
          duration: motion.duration,
          iterations: Infinity,
        }),
      );
    } else {
      images.forEach((image, index) => {
        animations.push(
          image.animate(
            frameKeyframes(index, images.length, motion),
            {
              duration: motion.duration,
              iterations: Infinity,
              easing: "linear",
            },
          ),
        );
      });
      // A sticky header lies on a scrolling frame and fades with it.
      screen
        .querySelectorAll<HTMLElement>("img[data-overlay]")
        .forEach((overlay) => {
          animations.push(
            overlay.animate(
              frameKeyframes(Number(overlay.dataset.overlay), images.length, motion),
              { duration: motion.duration, iterations: Infinity },
            ),
          );
        });
      for (const scroll of motion.scrolls ?? []) {
        const image = images[scroll.index];
        if (!image) continue;
        const targets = [...(scroll.stops?.[name] ?? []), 1];
        const step = (scroll.to - scroll.from) / targets.length;
        const breath = targets.length > 1 ? step * 0.2 : 0;
        const at = (time: number, part: number): Keyframe => ({
          offset: time / 100,
          objectPosition: `50% ${part * 100}%`,
          easing: "ease-in-out",
        });
        const keyframes = [at(0, 0), at(scroll.from, 0)];
        targets.forEach((part, order) => {
          const arrive = scroll.from + step * (order + 1);
          keyframes.push(at(arrive - breath, part), at(arrive, part));
        });
        keyframes.push(at(100, 1));
        animations.push(
          image.animate(keyframes, {
            duration: motion.duration,
            iterations: Infinity,
          }),
        );
      }
      const cursor = screen.querySelector<HTMLElement>("[data-cursor]");
      if (cursor && motion.cursor[name].length) {
        animations.push(
          cursor.animate(
            cursorKeyframes(
              motion.cursor[name],
              motion.cursor.appearAt,
              motion.cursor.hideAt,
            ),
            { duration: motion.duration, iterations: Infinity },
          ),
        );
      }
    }
  }
  return animations;
}
