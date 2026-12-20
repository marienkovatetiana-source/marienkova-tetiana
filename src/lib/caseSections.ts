// Turns the blocks written in the admin into what the case sections draw.
import { cacheTag } from "next/cache";
import type {
  CaseSections,
  KitImage,
  SceneFrames,
  Solution,
} from "@/data/cases/types";
import { getCaseBlocks, readImage } from "./work";

/** Solution as the admin holds it: the words of each scene, without screens. */
export type AdminSolution = Omit<Solution, "scenes"> & {
  scenes: { title: string; caption: string }[];
};

/** The sections of a case as the admin holds them: Solution has no screens yet. */
export type AdminSections = Omit<CaseSections, "solution"> & {
  solution?: AdminSolution;
};

async function kitImage(
  slug: string,
  image: string,
  alt: string,
): Promise<KitImage> {
  const size = await readImage(image);
  if (!size)
    throw new Error(`The picture ${image} of "${slug}" is unreadable.`);
  if (!alt) throw new Error(`The picture ${image} of "${slug}" has no alt.`);
  return { ...size, alt };
}

/**
 * Sections of one case that are written in its Keystatic entry, with their
 * order. A block the admin text does not have is left out.
 */
export async function getAdminSections(
  slug: string,
  preview = false,
): Promise<AdminSections> {
  "use cache";
  cacheTag("work");
  const { blocks, segments } = await getCaseBlocks(slug, preview);
  const sections: AdminSections = { segments };

  if (blocks.overview) sections.overview = blocks.overview;

  if (blocks.challenge) {
    sections.challenge = {
      problems: blocks.challenge.problems.map((problem, index) => ({
        ...problem,
        number: String(index + 1).padStart(2, "0"),
      })),
    };
  }

  if (blocks.process) {
    sections.process = {
      steps: await Promise.all(
        blocks.process.steps.map(async (step) => {
          const image = step.image ? await readImage(step.image) : null;
          if (step.image && !image)
            throw new Error(
              `The picture ${step.image} of "${slug}" is unreadable.`,
            );
          if (image && !step.imageAlt)
            throw new Error(
              `The picture ${step.image} of "${slug}" has no alt.`,
            );
          return {
            title: step.title,
            text: step.text,
            ...(image ? { image: { ...image, alt: step.imageAlt ?? "" } } : {}),
            ...(step.dark ? { tone: "ink" as const } : {}),
            ...(step.code
              ? { code: step.code, codeLabel: step.codeLabel }
              : {}),
          };
        }),
      ),
    };
  }

  if (blocks.decisions) {
    const {
      cells,
      options = [],
      optionsColors,
      optionsNote,
      checksTitle,
      checks = [],
      checksColumns,
    } = blocks.decisions;
    sections.decisions = {
      cells,
      ...(options.length
        ? {
            options: {
              items: options,
              ...(optionsColors ? { colors: optionsColors } : {}),
              ...(optionsNote ? { note: optionsNote } : {}),
            },
          }
        : {}),
      ...(checks.length && checksTitle
        ? {
            checks: {
              title: checksTitle,
              cells: checks,
              ...(checksColumns === "2" ? { columns: 2 as const } : {}),
            },
          }
        : {}),
    };
  }

  if (blocks.solution) {
    const solution = blocks.solution;
    sections.solution = {
      title: solution.title,
      lead: solution.lead ?? "",
      scenes: solution.scenes,
      ...(solution.results?.length ? { results: solution.results } : {}),
      ...(solution.comparisonTitle && solution.comparison?.length
        ? {
            comparison: {
              title: solution.comparisonTitle,
              figures: await Promise.all(
                solution.comparison.map(async (figure) => ({
                  caption: figure.caption,
                  image: await kitImage(slug, figure.image, figure.imageAlt),
                })),
              ),
              note: solution.comparisonNote ?? "",
            },
          }
        : {}),
    };
  }

  if (blocks.changes) sections.changes = blocks.changes;
  if (blocks.ai) sections.ai = blocks.ai;
  if (blocks.results) sections.results = blocks.results;
  if (blocks.beforeafter) {
    const { title, figures, note } = blocks.beforeafter;
    sections.beforeAfter = {
      title,
      figures: await Promise.all(
        figures.map(async (figure) => ({
          caption: figure.caption,
          image: await kitImage(slug, figure.image, figure.imageAlt),
        })),
      ),
      ...(note ? { note } : {}),
    };
  }

  if (blocks.uikit) {
    const kit = blocks.uikit;
    sections.uiKit = {
      lead: kit.lead ?? "",
      colors: kit.colors,
      colorColumns: kit.colorColumns === "2" ? 2 : 3,
      type: {
        image: await kitImage(slug, kit.type.image, kit.type.imageAlt),
        ...(kit.type.rounded ? { rounded: true } : {}),
        headingNote: kit.type.headingNote,
        sample: kit.type.sample,
        textNote: kit.type.textNote,
      },
      pieces: await Promise.all(
        kit.pieces.map(async (piece) => ({
          label: piece.label,
          image: await kitImage(slug, piece.image, piece.imageAlt),
          ...(piece.caption ? { caption: piece.caption } : {}),
          ...(piece.wide ? { wide: true } : {}),
          ...(piece.scrollLabel ? { scrollLabel: piece.scrollLabel } : {}),
          ...(piece.rounded ? { rounded: true } : {}),
        })),
      ),
      ...(kit.result?.length ? { result: kit.result } : {}),
      accessibility: kit.accessibility,
    };
  }

  return sections;
}

/** Puts the screens of the code in front of the words of the admin, in order. */
export function withScenes(
  solution: AdminSolution,
  frames: SceneFrames[],
): Solution {
  if (solution.scenes.length !== frames.length)
    throw new Error(
      `The admin has ${solution.scenes.length} scenes, the page has ${frames.length} screens.`,
    );
  return {
    ...solution,
    scenes: solution.scenes.map((scene, index) => ({
      ...frames[index],
      ...scene,
    })),
  };
}
