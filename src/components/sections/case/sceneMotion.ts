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

function frameKeyframes(
  index: number,
  count: number,
  boundaries: number[],
  lead: number,
): Keyframe[] {
  const points: [number, number][] = [];
  const first = index === 0;
  const last = index === count - 1;
  points.push([0, first ? 1 : 0]);
  if (!first) {
    const start = boundaries[index - 1] - lead;
    points.push([start, 0], [start + 1, 1]);
  }
  if (!last) {
    const start = boundaries[index] - lead;
    points.push([start, 1], [start + 1, 0]);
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
    at(appearAt, startX, startY, 1, 1),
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
    frames.push(at(click.press, click.x, click.y, 0.75, 1));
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
    const images = Array.from(screen.querySelectorAll<HTMLElement>("img"));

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
            frameKeyframes(
              index,
              images.length,
              motion.boundaries,
              motion.lead,
            ),
            {
              duration: motion.duration,
              iterations: Infinity,
              easing: "linear",
            },
          ),
        );
      });
      const cursor = screen.querySelector<HTMLElement>("[data-cursor]");
      if (cursor) {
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
