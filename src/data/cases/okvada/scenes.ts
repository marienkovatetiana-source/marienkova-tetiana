import client from "./client-path.json";
import driver from "./driver-path.json";
import homeStops from "./home-stops.json";
import type { ScrollMotion } from "@/components/sections/case/sceneMotion";
import { flow } from "../flow";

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
  stops: {
    desktop: stops(homeStops, "desktop"),
    mobile: stops(homeStops, "mobile"),
  },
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

export const driverMotion = flow(driver.frames, 18000);
export const clientMotion = flow(client.frames, 24000);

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
