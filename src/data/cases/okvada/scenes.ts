import careersStops from "./careers-stops.json";
import homeStops from "./home-stops.json";
import type {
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
function stops(
  data: typeof homeStops | typeof careersStops,
  screen: "desktop" | "mobile",
) {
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

// ---------- Solution 1: the driver page ----------

export const careersMotion: ScrollMotion = {
  type: "scroll",
  duration: 24000,
  stops: {
    desktop: stops(careersStops, "desktop"),
    mobile: stops(careersStops, "mobile"),
  },
};

export const careersImages = {
  desktop: [
    {
      src: `${base}/careers-desktop.webp`,
      width: 1440,
      height: 5804,
      alt: "Careers page of the OKVADA website on a laptop: offer cards, visa and relocation steps, requirements, Apply in Telegram and driver questions",
    },
  ],
  mobile: [
    {
      src: `${base}/careers-mobile.webp`,
      width: 600,
      height: 10525,
      alt: "The same Careers page on a phone, scrolling in step with the laptop",
    },
  ],
};

// ---------- Solution 2: the contact form ----------

// Frames: empty form (click Send) → errors → filled form (click Send) → thank-you.
// Click points are the centre of the Send button as % of the viewport,
// measured on the live page at 1440x900 and 375x812.
export const formMotion: FlowMotion = {
  type: "flow",
  duration: 16000,
  boundaries: [22, 44, 74],
  lead: 0.5,
  cursor: {
    desktop: [
      { x: 18.12, y: 91.93, arrive: 8, press: 14, release: 15, leave: 20 },
      { x: 18.12, y: 91.93, arrive: 52, press: 67, release: 68 },
    ],
    mobile: [
      { x: 50, y: 91, arrive: 8, press: 14, release: 15, leave: 20 },
      { x: 50, y: 91, arrive: 52, press: 67, release: 68 },
    ],
    appearAt: 3,
    hideAt: 72,
  },
};

function formFrames(screen: "desktop" | "mobile"): SceneImage[] {
  const size =
    screen === "desktop" ? { width: 1440, height: 900 } : { width: 750, height: 1624 };
  const alts = [
    "Contact page: the empty lead form with the Send message button",
    "",
    "",
    "",
  ];
  return alts.map((alt, index) => ({
    src: `${base}/form-${screen}-0${index + 1}.webp`,
    ...size,
    alt: alt && screen === "mobile" ? `${alt} (mobile)` : alt,
  }));
}

export const formImages = {
  desktop: formFrames("desktop"),
  mobile: formFrames("mobile"),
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
