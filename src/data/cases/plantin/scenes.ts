import checkout from "./checkout-path.json";
import heroStops from "./hero-home-stops.json";
import nails from "./nails-path.json";
import type {
  Click,
  FlowMotion,
  ScrollMotion,
} from "@/components/sections/case/sceneMotion";

const base = "/cases/plantin";

export interface SceneImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

// ---------- Hero: the home page scrolls from block to block ----------

// Stops are the tops of the sections after the first one, as % of the page.
function stops(screen: "desktop" | "mobile") {
  const { pageHeight, sections } = heroStops[screen];
  return sections.slice(1).map((section) => (section.top / pageHeight) * 100);
}

export const heroMotion: ScrollMotion = {
  type: "scroll",
  duration: 24000,
  stops: { desktop: stops("desktop"), mobile: stops("mobile") },
};

export const heroImages = {
  desktop: [
    {
      src: "/cases/plantin/hero-home-desktop.webp",
      width: 2200,
      height: 12856,
      alt: "Home page of the Plantin Beauty Studio website on a laptop, scrolling from the first screen to the footer",
    },
  ],
  mobile: [
    {
      src: "/cases/plantin/hero-home-mobile.webp",
      width: 700,
      height: 16333,
      alt: "The same home page on a phone, scrolling in step with the laptop",
    },
  ],
};

// ---------- Click paths ----------

type Timing = Omit<Click, "x" | "y">;

// The click points come from the JSON of the path, in the order of its
// frames that have a click. The times are percents of the loop.
function clicks(
  frames: { desktop: number[] | null; mobile: number[] | null }[],
  timings: Timing[],
) {
  const withClick = frames.filter((frame) => frame.desktop && frame.mobile);
  const build = (screen: "desktop" | "mobile"): Click[] =>
    withClick.map((frame, index) => {
      const [x, y] = frame[screen] as number[];
      return { x, y, ...timings[index] };
    });
  return { desktop: build("desktop"), mobile: build("mobile") };
}

const nailsTimings: Timing[] = [
  { arrive: 6, hold: 7.5, press: 8, release: 8.8 },
  { arrive: 14, hold: 17.5, press: 18, release: 18.8 },
  { arrive: 24, hold: 27.5, press: 28, release: 28.8, leave: 39 },
  { arrive: 44, hold: 47.5, press: 48, release: 48.8, leave: 59 },
  { arrive: 64, hold: 67.5, press: 68, release: 68.8, leave: 79 },
  { arrive: 84, hold: 87.5, press: 88, release: 88.8 },
];

const checkoutTimings: Timing[] = [
  { arrive: 11, press: 13, release: 14, leave: 17 },
  { arrive: 24, press: 27, release: 28, leave: 46 },
  { arrive: 52, press: 55, release: 56, leave: 60 },
  { arrive: 67, press: 71, release: 72 },
];

export const nailsMotion: FlowMotion = {
  type: "flow",
  duration: 24000,
  boundaries: [10, 20, 30, 40, 50, 60, 70, 80, 90],
  lead: 0.5,
  cursor: {
    ...clicks(nails.frames, nailsTimings),
    appearAt: 2,
    hideAt: 91,
  },
};

export const checkoutMotion: FlowMotion = {
  type: "flow",
  duration: 16000,
  boundaries: [15, 30, 44, 57, 74],
  lead: 0,
  cursor: {
    ...clicks(checkout.frames, checkoutTimings),
    appearAt: 4,
    hideAt: 74,
  },
};

// ---------- Images ----------

function frames(
  name: string,
  count: number,
  screen: "desktop" | "mobile",
  firstAlt: string,
): SceneImage[] {
  const size =
    screen === "desktop"
      ? { width: 1440, height: 900 }
      : { width: 750, height: 1624 };
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      src: `${base}/${name}-${screen}-${number}.webp`,
      ...size,
      // Only the first frame is described; the rest are the same scene.
      alt: index === 0 ? firstAlt : "",
    };
  });
}

export const nailsImages = {
  desktop: frames(
    "nails-path",
    10,
    "desktop",
    "Nails page: the first screen with the Not sure which one? See below link",
  ),
  mobile: frames(
    "nails-path",
    10,
    "mobile",
    "Nails page: the first screen with the Not sure which one? See below link (mobile)",
  ),
};

export const checkoutImages = {
  desktop: frames(
    "checkout-path",
    6,
    "desktop",
    "Academy page: the online course card with the Buy the course button",
  ),
  mobile: frames(
    "checkout-path",
    6,
    "mobile",
    "Academy page: the online course card with the Buy the course button (mobile)",
  ),
};
