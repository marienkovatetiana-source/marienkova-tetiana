// Timing of a click path: frames cross-fade and the cursor clicks in them.
import type {
  Click,
  FlowMotion,
} from "@/components/sections/case/sceneMotion";

export interface FlowFrame {
  /** Where the cursor goes, % of the screen; null = no cursor target. */
  desktop: number[] | null;
  mobile: number[] | null;
  /** The cursor only rests on the target: the frame shows its hover state. */
  hover?: boolean;
  /** A click on a target that is already hovered when the frame appears. */
  onHover?: boolean;
  /** Length of the frame relative to the others. */
  weight?: number;
  /** The frame is a tall piece of a page that scrolls from top to bottom. */
  scroll?: boolean;
  /** Where a scroll takes a breath, as parts (0–1) of its distance. */
  stops?: { desktop: number[]; mobile: number[] };
}

type Screen = "desktop" | "mobile";
type Timing = Omit<Click, "x" | "y">;

// Where each frame starts and how long it lasts, % of the loop.
function spans(frames: FlowFrame[]) {
  const total = frames.reduce((sum, frame) => sum + (frame.weight ?? 1), 0);
  let start = 0;
  return frames.map((frame) => {
    const length = ((frame.weight ?? 1) / total) * 100;
    const span = { start, length };
    start += length;
    return span;
  });
}

// The click points come from the JSON of the path, in the order of its
// frames that have a target. The times are percents of the loop: each click
// happens inside its own frame, and the next frame fades in right after.
function clicks(frames: FlowFrame[], screen: Screen) {
  const times = spans(frames);
  const has = (index: number) => Boolean(frames[index]?.[screen]);
  const targets = frames
    .map((frame, index) => ({ frame, index }))
    .filter(({ index }) => has(index));
  // A phone has no hover, so a scene may give it no targets at all.
  if (targets.length === 0) return [];
  const first = targets[0].index;
  const last = targets[targets.length - 1].index;
  return targets.map(({ frame, index }): Click => {
    const [x, y] = frame[screen] as number[];
    const { start, length } = times[index];
    const at = (part: number) => start + length * part;
    const timing: Timing = {
      arrive: at(0.2),
      press: at(0.62),
      release: at(0.72),
    };
    // A phone has no hover, so there both kinds are ordinary taps.
    if (frame.hover && screen === "desktop") {
      Object.assign(timing, {
        hover: true,
        arrive: start + 0.4,
        press: at(0.55),
        release: at(0.65),
      });
    } else if (frame.onHover && screen === "desktop") {
      Object.assign(timing, {
        arrive: start + 0.4,
        press: at(0.55),
        release: at(0.68),
      });
    }
    // The cursor shows only around targets. When the next frame has none
    // (the page scrolls or loads by itself), it fades out after the click; and
    // when the previous frame had none, it fades in again before the next one.
    // A first target that comes late (a phone has no hover) fades in too.
    const reappears =
      index > 0 && !has(index - 1) && (index !== first || start > length);
    if (reappears) {
      timing.showAt = at(0.04);
      timing.arrive = Math.max(timing.arrive, timing.showAt + 1.5);
    }
    if (index < last && !has(index + 1)) timing.hideAt = at(0.8);
    return { x, y, ...timing };
  });
}

export function flow(frames: FlowFrame[], duration: number): FlowMotion {
  const times = spans(frames);
  const desktop = clicks(frames, "desktop");
  const mobile = clicks(frames, "mobile");
  const end = desktop[desktop.length - 1];
  const endLength = times[times.length - 1].length;
  return {
    type: "flow",
    duration,
    boundaries: times.slice(1).map((span) => span.start),
    lead: 0.5,
    // Hover states change as softly as on a real site: over 0.4 s.
    fades: frames
      .slice(1)
      .map((frame, index) =>
        frame.hover || frames[index].hover ? (400 / duration) * 100 : 1,
      ),
    scrolls: frames.flatMap((frame, index) =>
      frame.scroll
        ? [
            {
              index,
              from: times[index].start + times[index].length * 0.04,
              to: times[index].start + times[index].length * 0.9,
              stops: frame.stops,
            },
          ]
        : [],
    ),
    cursor: {
      desktop,
      mobile,
      appearAt: Math.max(desktop[0].arrive - 6, 1),
      hideAt: Math.min(end.release + endLength * 0.15, 99),
    },
  };
}
