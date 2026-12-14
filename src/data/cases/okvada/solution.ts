// The screens of the Solution scenes, in order. Their titles and captions, and
// the English and German comparison, are written in the Keystatic admin
// (src/content/work/okvada.mdoc).
import type { SceneFrames } from "../types";
import {
  clientImages,
  clientMotion,
  driverImages,
  driverMotion,
} from "./scenes";

export const solutionFrames: SceneFrames[] = [
  {
    fit: "viewport",
    desktop: driverImages.desktop,
    mobile: driverImages.mobile,
    motion: driverMotion,
  },
  {
    fit: "viewport",
    desktop: clientImages.desktop,
    mobile: clientImages.mobile,
    motion: clientMotion,
  },
];
