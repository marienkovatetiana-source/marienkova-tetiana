// The screens of the Solution scenes, in order. Their titles and captions are
// written in the Keystatic admin (src/content/work/plantin-beauty.mdoc).
import type { SceneFrames } from "../types";
import {
  checkoutImages,
  checkoutMotion,
  nailsImages,
  nailsMotion,
} from "./scenes";

export const solutionFrames: SceneFrames[] = [
  {
    fit: "viewport",
    desktop: nailsImages.desktop,
    mobile: nailsImages.mobile,
    motion: nailsMotion,
  },
  {
    fit: "viewport",
    desktop: checkoutImages.desktop,
    mobile: checkoutImages.mobile,
    motion: checkoutMotion,
  },
];
