// What a case study page is made of. The sections in
// src/components/sections/case render it; every case fills it in its own
// folder, starting from index.ts.
import type { ComponentProps } from "react";
import type { StepCard } from "@/components/StepCard";
import type { DeviceSceneProps } from "@/components/sections/case/DeviceScene";

/** A cell of a `CaseCells` grid. */
export interface Cell {
  label: string;
  title: string;
  description: string;
}

export interface KitImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** One of the options compared under the decisions: a path, step by step. */
export interface Option {
  label: string;
  title: string;
  steps: string[];
  points?: string[];
  chosen?: boolean;
}

/** The client's brand colors for the compared options. */
export interface OptionColors {
  ink?: string;
  accent?: string;
  accentText?: string;
  surface?: string;
  line?: string;
  /** For a dark brand: the card and the chosen step. */
  card?: string;
  step?: string;
  stepText?: string;
}

/** One row of "Plan vs site". */
export interface Change {
  topic: string;
  planned: string;
  now: string;
  why: string;
}

export interface Prompt {
  title: string;
  prompt: string;
  got: string;
  changed: string;
}

export interface Changes {
  title: string;
  rows: Change[];
}

export interface BeforeAfter {
  title: string;
  figures: { caption: string; image: KitImage }[];
  note?: string;
}

export interface Ai {
  title: string;
  tools: Cell[];
  prompts: Prompt[];
  note?: string;
  misses: Cell[];
}

export interface Results {
  title: string;
  cells: Cell[];
}

/** A card of the UI Kit that shows one piece as an image. */
export interface KitPiece {
  label: string;
  image: KitImage;
  caption?: string;
  /** Takes the whole row from `md`. */
  wide?: boolean;
  /** Set for an image wider than a phone: it scrolls sideways below `md`. */
  scrollLabel?: string;
  /** Rounds the corners of an image that has its own background. */
  rounded?: boolean;
}

export interface UiKit {
  lead: string;
  colors: { name: string; value: string }[];
  colorColumns: 2 | 3;
  type: {
    image: KitImage;
    rounded?: boolean;
    headingNote: string;
    sample: string;
    textNote: string;
  };
  pieces: KitPiece[];
  /** Measured results, above the accessibility cells. */
  result?: Cell[];
  accessibility: Cell[];
}

export interface Solution {
  title: string;
  lead: string;
  scenes: (DeviceSceneProps & { title: string })[];
  /** Cells under the scenes. */
  results?: Cell[];
  /** The same screen side by side in several versions, under the scenes. */
  comparison?: {
    title: string;
    figures: { caption: string; image: KitImage }[];
    note: string;
  };
}

export interface CaseStudy {
  /** The demo site: the button in the hero and in the night block. */
  /** `label` replaces "Visit online demo" on the two buttons. */
  demo: { href: string; label?: string };
  hero: { title: string; lead: string; scene: DeviceSceneProps };
  /** The project card on the left. */
  sidebar: {
    facts: { term: string; value: string }[];
    /** Short name of the first link: the demo, or `siteHref` when set. */
    siteName: string;
    /** The first link instead of the demo, which the page buttons already open. */
    siteHref?: string;
    sourceHref: string;
  };
  overview: { title: string; text: string };
  challenge: {
    problems: { number: string; title: string; text: string }[];
  };
  process: {
    steps: Omit<ComponentProps<typeof StepCard>, "number">[];
  };
  decisions: {
    cells: Cell[];
    /** The rejected and the chosen option side by side. */
    options?: { items: Option[]; colors?: OptionColors; note?: string };
    /** A second block: how the decisions were checked. */
    checks?: { title: string; cells: Cell[]; columns?: 2 | 3 };
  };
  solution: Solution;
  uiKit: UiKit;
  /** The statement on the dark block. */
  statement: string;
}

/** A case whose text blocks come from the admin entry. */
export type CaseFromAdmin = Omit<
  CaseStudy,
  "overview" | "challenge" | "process" | "decisions" | "solution" | "uiKit"
>;

/** What the page brings to a Solution from the admin: the screens, in order. */
export type SceneFrames = Omit<DeviceSceneProps, "caption" | "title">;

/** The blocks the admin can put into a case text. */
export type SectionName =
  | "overview"
  | "challenge"
  | "process"
  | "decisions"
  | "solution"
  | "uikit"
  | "changes"
  | "beforeafter"
  | "ai"
  | "results";

/**
 * A case text in the order of the admin: a ready block, or the free text and
 * pictures between blocks (`from` and `to` are places in the text, `to` not
 * included).
 */
export type CaseSegment =
  | { kind: "block"; name: SectionName }
  | { kind: "text"; from: number; to: number };

/** The parts of a case page that come from the admin; a missing block is skipped. */
export interface CaseSections {
  segments: CaseSegment[];
  overview?: CaseStudy["overview"];
  challenge?: CaseStudy["challenge"];
  process?: CaseStudy["process"];
  decisions?: CaseStudy["decisions"];
  solution?: Solution;
  uiKit?: UiKit;
  changes?: Changes;
  beforeAfter?: BeforeAfter;
  ai?: Ai;
  results?: Results;
}

/** Everything one case page is drawn from. */
export type CaseRender = CaseFromAdmin & CaseSections;
