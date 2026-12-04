// Scenes of the VISEORI case, shot from the live English site. Every scene
// shows the page or section its text is about.
import { flow } from "../flow";
import data from "./paths.json";

const base = "/cases/viseori";

interface Frame {
  desktop: number[] | null;
  mobile: number[] | null;
  weight: number;
  hover?: boolean;
  onHover?: boolean;
  scroll?: boolean;
  stops?: { desktop: number[]; mobile: number[] };
  /** Sizes of a scrolling frame and of the header that stays on it, px. */
  size?: { desktop: number[]; mobile: number[] };
  header?: { desktop: number[]; mobile: number[] };
}

const paths: Record<keyof typeof data.paths, Frame[]> = data.paths;

function frames(
  name: keyof typeof data.paths,
  alt: string,
  viewport = { desktop: [1440, 900], mobile: [750, 1624] },
) {
  const list = (screen: "desktop" | "mobile") =>
    paths[name].map((frame, index) => {
      const file = `${base}/${name}-${screen}-${String(index + 1).padStart(2, "0")}`;
      const [width, height] = frame.size?.[screen] ?? viewport[screen];
      return {
        src: `${file}.webp`,
        width,
        height,
        // Only the first frame is described; the rest are the same scene.
        alt:
          index === 0 ? `${alt}${screen === "mobile" ? " (mobile)" : ""}` : "",
        header: frame.header
          ? {
              src: `${file}-header.webp`,
              width: frame.header[screen][0],
              height: frame.header[screen][1],
            }
          : undefined,
      };
    });
  return { desktop: list("desktop"), mobile: list("mobile") };
}

function path(name: keyof typeof data.paths, alt: string, duration: number) {
  return {
    fit: "viewport" as const,
    ...frames(name, alt),
    motion: flow(paths[name], duration),
  };
}

// ---------- Hero: the wheel lights up, then the home page scrolls ----------

const hero = frames(
  "hero-path",
  "Home page of the VISEORI website, first screen with the service wheel",
  // The hero screens are windows of their own shape (9/5 and 9/19).
  { desktop: [1440, 800], mobile: [600, 1267] },
);

export const heroImages = hero;
export const heroMotion = flow(paths["hero-path"], 24500);

// ---------- Solution ----------

export const scenes = [
  {
    title: "From a service to a request",
    caption:
      "On Services a visitor picks Google Ads, opens an offer to see what is included and goes on to the packages. Choose Business leads to the form; a filled request ends on a thank-you page. The demo sends nothing.",
    ...path(
      "services-path",
      "Services page: directions and their offers",
      21000,
    ),
  },
  {
    title: "Case studies, then the team",
    caption:
      "Filter the cases by service, open one and read down to Next case study. Every case shares one template and names the niche, not the company. From the menu the visitor goes on to About.",
    ...path("cases-path", "Case studies page: filters and case cards", 24000),
  },
  {
    title: "Reviews without company names",
    caption:
      "Each quote comes with a first name, a role and a result. The company stays private, and a new client can see theirs will too.",
    fit: "clip" as const,
    desktop: [
      {
        src: `${base}/reviews-desktop.webp`,
        width: 1440,
        height: 1197,
        alt: "The reviews block of the home page: quotes with results",
      },
    ],
    mobile: [
      {
        src: `${base}/reviews-mobile.webp`,
        width: 750,
        height: 2872,
        alt: "The reviews block of the home page (mobile)",
      },
    ],
  },
];
