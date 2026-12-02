import client from "./client-path.json";
import driver from "./driver-path.json";
import homeStops from "./home-stops.json";
import type {
  Click,
  FlowMotion,
  ScrollMotion,
} from "@/components/sections/case/sceneMotion";

const base = "/cases/okvada";

export interface SceneImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

// Stops are the tops of the sections after the first one, as % of the page.
function stops(data: typeof homeStops, screen: "desktop" | "mobile") {
  const { pageHeight, sections } = data[screen];
  return sections.slice(1).map((section) => (section.top / pageHeight) * 100);
}

// ---------- Hero: the home page scrolls from block to block ----------

export const heroMotion: ScrollMotion = {
  type: "scroll",
  duration: 24000,
  stops: { desktop: stops(homeStops, "desktop"), mobile: stops(homeStops, "mobile") },
};

export const heroImages = {
  desktop: [
    {
      src: `${base}/hero-home-desktop.webp`,
      width: 1440,
      height: 8159,
      alt: "Home page of the OKVADA website on a laptop, scrolling from the first screen to the footer",
    },
  ],
  mobile: [
    {
      src: `${base}/hero-home-mobile.webp`,
      width: 600,
      height: 13838,
      alt: "The same home page on a phone, scrolling in step with the laptop",
    },
  ],
};

// ---------- Solution: two click paths ----------

type Timing = Omit<Click, "x" | "y">;

// The click points come from the JSON of the path, in the order of its
// frames that have a click. The times are percents of the loop: each click
// happens inside its own frame, and the next frame fades in right after.
function clicks(
  frames: { desktop: number[] | null; mobile: number[] | null }[],
) {
  const length = 100 / frames.length;
  const withClick = frames
    .map((frame, index) => ({ frame, index }))
    .filter(({ frame }) => frame.desktop && frame.mobile);
  // The cursor shows only around clicks. When the next frame has no click
  // (the page scrolls or loads by itself), it fades out after the click; and
  // when the previous frame had none, it fades in again before the next one.
  const has = (index: number) =>
    Boolean(frames[index]?.desktop && frames[index]?.mobile);
  const lastClick = withClick[withClick.length - 1].index;
  const build = (screen: "desktop" | "mobile"): Click[] =>
    withClick.map(({ frame, index }) => {
      const [x, y] = frame[screen] as number[];
      const start = index * length;
      const timing: Timing = {
        arrive: start + length * 0.2,
        press: start + length * 0.62,
        release: start + length * 0.72,
      };
      if (index > 0 && !has(index - 1) && withClick[0].index !== index) {
        timing.showAt = start + length * 0.04;
      }
      if (index < lastClick && !has(index + 1)) {
        timing.hideAt = start + length * 0.8;
      }
      return { x, y, ...timing };
    });
  return { desktop: build("desktop"), mobile: build("mobile"), length, withClick };
}

function flow(
  frames: { desktop: number[] | null; mobile: number[] | null }[],
  duration: number,
): FlowMotion {
  const { desktop, mobile, length } = clicks(frames);
  const boundaries = frames.slice(1).map((_, index) => (index + 1) * length);
  return {
    type: "flow",
    duration,
    boundaries,
    lead: 0.5,
    cursor: {
      desktop,
      mobile,
      appearAt: Math.max(desktop[0].arrive - 6, 1),
      hideAt: desktop[desktop.length - 1].release + length * 0.15,
    },
  };
}

export const driverMotion = flow(driver.frames, 18000);
export const clientMotion = flow(client.frames, 24000);

function frames(
  name: string,
  count: number,
  screen: "desktop" | "mobile",
  firstAlt: string,
): SceneImage[] {
  const size =
    screen === "desktop" ? { width: 1440, height: 900 } : { width: 750, height: 1624 };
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

export const driverImages = {
  desktop: frames(
    "driver-path",
    driver.frames.length,
    "desktop",
    "Home page: the Careers block with the Open positions button",
  ),
  mobile: frames(
    "driver-path",
    driver.frames.length,
    "mobile",
    "Home page: the Careers block with the Open positions button (mobile)",
  ),
};

export const clientImages = {
  desktop: frames(
    "client-path",
    client.frames.length,
    "desktop",
    "Home page: the services block with the Learn more link under Full truck load",
  ),
  mobile: frames(
    "client-path",
    client.frames.length,
    "mobile",
    "Home page: the services block with the Learn more link under Full truck load (mobile)",
  ),
};

export const languageImages = {
  en: {
    src: `${base}/careers-en.webp`,
    width: 1440,
    height: 900,
    alt: "Careers page in English: Drive modern Mercedes trucks. Get paid on time.",
  },
  de: {
    src: `${base}/careers-de.webp`,
    width: 1440,
    height: 900,
    alt: "The same page in German: Moderne Mercedes-Lkw. Pünktlich bezahlt.",
  },
};
