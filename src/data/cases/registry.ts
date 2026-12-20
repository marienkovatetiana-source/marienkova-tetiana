// The parts of a case page that live in the code, by the address of the case:
// the hero, the project card, the screens of the Solution scenes and the
// closing statement. Everything written in words is in the Keystatic entry.
// A case that is not here is drawn by the plain page (WorkEntry).
import type { CaseFromAdmin, SceneFrames } from "./types";
import { okvadaCase } from "./okvada";
import { solutionFrames as okvadaFrames } from "./okvada/solution";
import { plantinCase } from "./plantin";
import { portfolioCase } from "./portfolio";
import { solutionFrames as plantinFrames } from "./plantin/solution";
import { viseoriCase } from "./viseori";
import { solutionFrames as viseoriFrames } from "./viseori/solution";

export const codeCases: Record<
  string,
  { study: CaseFromAdmin; frames: SceneFrames[] }
> = {
  okvada: { study: okvadaCase, frames: okvadaFrames },
  viseori: { study: viseoriCase, frames: viseoriFrames },
  "plantin-beauty": { study: plantinCase, frames: plantinFrames },
  portfolio: { study: portfolioCase, frames: [] },
};
