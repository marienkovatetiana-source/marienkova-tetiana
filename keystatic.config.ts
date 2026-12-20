// The admin panel (open /keystatic). Entries are saved in src/content/work/,
// pictures in public/images/work/.
// Storage: on `npm run dev` the admin works on the files of this project (local
// mode). On the deployed site (a production build, including Vercel previews) it
// signs in with GitHub and commits to the repository. To set up the GitHub App
// once, run `NEXT_PUBLIC_KEYSTATIC_STORAGE=github npm run dev`.
import { collection, config, fields } from "@keystatic/core";
import { block } from "@keystatic/core/content-components";

const imageDirectory = "public/images/work";
const imagePublicPath = "/images/work/";


// A cell of a grid: a small label, a title and a text.
const cellList = (label: string) =>
  fields.array(
    fields.object({
      label: fields.text({
        label: "Label",
        description: "A few words above the title, for example Decision 1.",
        validation: { isRequired: true },
      }),
      title: fields.text({
        label: "Title",
        validation: { isRequired: true },
      }),
      description: fields.text({
        label: "Text",
        multiline: true,
        validation: { isRequired: true },
      }),
    }),
    { label, itemLabel: (props) => props.fields.title.value },
  );

const pictureFields = {
  image: fields.image({
    label: "Picture",
    description: "A WebP file.",
    validation: { isRequired: true },
    directory: imageDirectory,
    publicPath: imagePublicPath,
  }),
  imageAlt: fields.text({
    label: "Picture description (alt)",
    description: "What the picture shows. Screen readers read it.",
    validation: { isRequired: true },
  }),
};

// Ready blocks of the case text. The page draws them in its own design: the
// admin only holds the words and pictures. The number of a problem and of a
// step comes from its place in the list.
const caseBlocks = {
  overview: block({
    label: "Overview",
    description: "The opening block: a heading and a short text.",
    schema: {
      title: fields.text({
        label: "Heading",
        validation: { isRequired: true },
      }),
      text: fields.text({
        label: "Text",
        multiline: true,
        validation: { isRequired: true },
      }),
    },
  }),
  challenge: block({
    label: "Challenge",
    description:
      "The problems the site had to solve, one card each. The last card is the green one.",
    schema: {
      problems: fields.array(
        fields.object({
          title: fields.text({
            label: "Title",
            validation: { isRequired: true },
          }),
          text: fields.text({
            label: "Text",
            multiline: true,
            validation: { isRequired: true },
          }),
        }),
        {
          label: "Problems",
          itemLabel: (props) => props.fields.title.value,
        },
      ),
    },
  }),
  process: block({
    label: "Process",
    description:
      "The steps from research to code. A step has a picture or a code sample, or just text.",
    schema: {
      steps: fields.array(
        fields.object({
          title: fields.text({
            label: "Title",
            validation: { isRequired: true },
          }),
          text: fields.text({
            label: "Text",
            multiline: true,
            validation: { isRequired: true },
          }),
          image: fields.image({
            label: "Picture",
            description: "A WebP file. Leave empty for a step without a picture.",
            directory: imageDirectory,
            publicPath: imagePublicPath,
          }),
          imageAlt: fields.text({
            label: "Picture description (alt)",
            description: "What the picture shows. Needed when there is a picture.",
          }),
          dark: fields.checkbox({
            label: "Dark card",
            defaultValue: false,
          }),
          codeLabel: fields.text({
            label: "Code sample name",
            description: "Only for a step with a code sample.",
          }),
          code: fields.text({
            label: "Code sample",
            description: "Only for a step with a code sample. One line per line.",
            multiline: true,
          }),
        }),
        {
          label: "Steps",
          itemLabel: (props) => props.fields.title.value,
        },
      ),
    },
  }),
  decisions: block({
    label: "Decisions",
    description: "What was chosen and why; an optional second row of checks.",
    schema: {
      cells: cellList("Decisions"),
      options: fields.array(
        fields.object({
          label: fields.text({
            label: "Label",
            description: "For example Rejected or Chosen.",
            validation: { isRequired: true },
          }),
          title: fields.text({
            label: "Title",
            validation: { isRequired: true },
          }),
          steps: fields.array(fields.text({ label: "Step" }), {
            label: "Steps of the path",
            itemLabel: (props) => props.value,
          }),
          points: fields.array(fields.text({ label: "Point" }), {
            label: "Short points under the path",
            itemLabel: (props) => props.value,
          }),
          chosen: fields.checkbox({ label: "Chosen", defaultValue: false }),
        }),
        {
          label: "Compared options",
          description:
            "The options side by side under the decisions. Leave empty when there is nothing to compare.",
          itemLabel: (props) => props.fields.title.value,
        },
      ),
      optionsColors: fields.object(
        {
          ink: fields.text({ label: "Text and chosen steps" }),
          accent: fields.text({ label: "Chosen border" }),
          accentText: fields.text({ label: "Chosen label" }),
          surface: fields.text({ label: "Background" }),
          line: fields.text({ label: "Lines" }),
          card: fields.text({ label: "Card (white if empty)" }),
          step: fields.text({ label: "Chosen step (text color if empty)" }),
          stepText: fields.text({ label: "Chosen step text (white if empty)" }),
        },
        {
          label: "Comparison colors of the client brand",
          description:
            "Hex values, for example #0b2545. Leave empty to use the portfolio colors.",
        },
      ),
      optionsNote: fields.text({
        label: "Comparison note",
        multiline: true,
      }),
      checksTitle: fields.text({
        label: "Checks heading",
        description: "Leave empty when there is no second row.",
      }),
      checks: cellList("Checks"),
      checksColumns: fields.select({
        label: "Checks in a row",
        options: [
          { label: "3", value: "3" },
          { label: "2", value: "2" },
        ],
        defaultValue: "3",
      }),
    },
  }),
  solution: block({
    label: "Solution",
    description:
      "The result. The screens and their movement come with the page: here go the words, in the order of the scenes.",
    schema: {
      title: fields.text({
        label: "Heading",
        validation: { isRequired: true },
      }),
      lead: fields.text({
        label: "Intro",
        multiline: true,
        validation: { isRequired: true },
      }),
      scenes: fields.array(
        fields.object({
          title: fields.text({
            label: "Title",
            validation: { isRequired: true },
          }),
          caption: fields.text({
            label: "Caption",
            multiline: true,
            validation: { isRequired: true },
          }),
        }),
        {
          label: "Scenes",
          description:
            "One per animated screen pair, in the same order as on the page.",
          itemLabel: (props) => props.fields.title.value,
        },
      ),
      results: cellList("Results"),
      comparisonTitle: fields.text({
        label: "Comparison heading",
        description:
          "The same screen in several versions, for example two languages. Leave empty when there is none.",
      }),
      comparison: fields.array(
        fields.object({
          caption: fields.text({
            label: "Caption",
            validation: { isRequired: true },
          }),
          ...pictureFields,
        }),
        { label: "Comparison pictures", itemLabel: (props) => props.fields.caption.value },
      ),
      comparisonNote: fields.text({
        label: "Comparison note",
        multiline: true,
      }),
    },
  }),
  changes: block({
    label: "Plan vs site",
    description: "What was planned, what is on the site and why it changed.",
    schema: {
      title: fields.text({ label: "Heading", validation: { isRequired: true } }),
      rows: fields.array(
        fields.object({
          topic: fields.text({ label: "What it is about", validation: { isRequired: true } }),
          planned: fields.text({ label: "Planned", multiline: true, validation: { isRequired: true } }),
          now: fields.text({ label: "On the site", multiline: true, validation: { isRequired: true } }),
          why: fields.text({ label: "Why", multiline: true, validation: { isRequired: true } }),
        }),
        { label: "Changes", itemLabel: (props) => props.fields.topic.value },
      ),
    },
  }),
  beforeafter: block({
    label: "Before and after",
    description: "Two pictures side by side and one note under them.",
    schema: {
      title: fields.text({ label: "Heading", validation: { isRequired: true } }),
      figures: fields.array(
        fields.object({
          caption: fields.text({ label: "Caption", validation: { isRequired: true } }),
          ...pictureFields,
        }),
        { label: "Pictures", itemLabel: (props) => props.fields.caption.value },
      ),
      note: fields.text({ label: "Note", multiline: true }),
    },
  }),
  ai: block({
    label: "Working with AI",
    description: "Tools, real prompts and where AI did not help.",
    schema: {
      title: fields.text({ label: "Heading", validation: { isRequired: true } }),
      tools: cellList("Tools"),
      prompts: fields.array(
        fields.object({
          title: fields.text({ label: "Title", validation: { isRequired: true } }),
          prompt: fields.text({ label: "My prompt", multiline: true, validation: { isRequired: true } }),
          got: fields.text({ label: "What I got", multiline: true, validation: { isRequired: true } }),
          changed: fields.text({ label: "What I changed", multiline: true, validation: { isRequired: true } }),
        }),
        { label: "Prompts", itemLabel: (props) => props.fields.title.value },
      ),
      note: fields.text({ label: "Note under the prompts" }),
      misses: cellList("Where AI did not help"),
    },
  }),
  results: block({
    label: "Results",
    description: "Cards with the outcome: how to measure it, what to do differently.",
    schema: {
      title: fields.text({ label: "Heading", validation: { isRequired: true } }),
      cells: cellList("Results"),
    },
  }),
  uikit: block({
    label: "UI Kit",
    description: "The key pieces with their states, and accessibility.",
    schema: {
      lead: fields.text({
        label: "Intro",
        multiline: true,
        validation: { isRequired: true },
      }),
      colors: fields.array(
        fields.object({
          name: fields.text({
            label: "Name",
            validation: { isRequired: true },
          }),
          value: fields.text({
            label: "Colour",
            description: "Like #001965.",
            validation: {
              isRequired: true,
              pattern: {
                regex: /^#[0-9a-fA-F]{6}$/,
                message: "Six digits after #, for example #001965.",
              },
            },
          }),
        }),
        { label: "Colours", itemLabel: (props) => props.fields.name.value },
      ),
      colorColumns: fields.select({
        label: "Colours in a row",
        options: [
          { label: "3", value: "3" },
          { label: "2", value: "2" },
        ],
        defaultValue: "3",
      }),
      type: fields.object(
        {
          ...pictureFields,
          rounded: fields.checkbox({
            label: "Round the picture corners",
            defaultValue: false,
          }),
          headingNote: fields.text({
            label: "Note under the heading sample",
            validation: { isRequired: true },
          }),
          sample: fields.text({
            label: "Text sample",
            validation: { isRequired: true },
          }),
          textNote: fields.text({
            label: "Note under the text sample",
            validation: { isRequired: true },
          }),
        },
        { label: "Type" },
      ),
      pieces: fields.array(
        fields.object({
          label: fields.text({
            label: "Title",
            validation: { isRequired: true },
          }),
          ...pictureFields,
          caption: fields.text({ label: "Caption" }),
          wide: fields.checkbox({
            label: "Whole row",
            defaultValue: false,
          }),
          scrollLabel: fields.text({
            label: "Sideways scroll name",
            description:
              "Fill in for a picture wider than a phone: it scrolls sideways on a phone.",
          }),
          rounded: fields.checkbox({
            label: "Round the picture corners",
            defaultValue: false,
          }),
        }),
        { label: "Pieces", itemLabel: (props) => props.fields.label.value },
      ),
      result: cellList("Result (optional)"),
      accessibility: cellList("Accessibility"),
    },
  }),
};

export default config({
  storage:
    process.env.NODE_ENV === "production" ||
    process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "github"
      ? { kind: "github", repo: "marienkovatetiana-source/marienkova-tetiana" }
      : { kind: "local" },
  ui: { brand: { name: "Portfolio" } },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*",
      slugField: "title",
      // The case text in the centre, the other fields at the side.
      entryLayout: "content",
      // The Preview button of the admin: shows the case, a draft too.
      previewUrl: "/api/preview/enable?to=/work/{slug}/",
      format: { contentField: "caseText" },
      columns: ["title", "order", "draft"],
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            description:
              "Say what was done, not only the company name. For example: “Website design and build for a freight company”.",
            validation: { isRequired: true },
          },
          slug: {
            label: "Page address (slug)",
            description:
              "The end of the page link, for example okvada gives /work/okvada. Write it yourself: only small Latin letters, digits and hyphens.",
            validation: {
              length: { min: 1 },
              pattern: {
                regex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                message:
                  "Use only small Latin letters, digits and hyphens, with no spaces (for example plantin-beauty).",
              },
            },
          },
        }),
        role: fields.text({
          label: "Role",
          description:
            "What you did in the project, in your own words. For example: UX/UI designer, front-end developer.",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the project was made, for example 2026.",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        order: fields.integer({
          label: "Order",
          description:
            "The place of the case in the list: 1 comes first, 2 second. Do not use the same number twice.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          description:
            "Platform and industry, for example Mobile or E-commerce. One tag per line. They show on the case card.",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Short description",
          description:
            "One or two short sentences in one line, with no line breaks. Shown on the card and used as the description in search results.",
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Cover",
          description:
            "The picture on the case card, a WebP file. Do not put big headings or numbers on it, so it does not compete with the title.",
          validation: { isRequired: true },
          directory: imageDirectory,
          publicPath: imagePublicPath,
        }),
        coverAlt: fields.text({
          label: "Cover description (alt)",
          description:
            "Describe what the cover shows. Screen readers read it, and it appears if the picture does not load.",
          validation: { isRequired: true },
        }),
        coverMockup: fields.checkbox({
          label: "Show the cover in a laptop",
          description:
            "The cover is a plain screenshot of the site, about 16:10 (for example 1800 × 1029). The card puts it on the screen of a laptop and drops the grey plate: the screen as wide as the card content, the base reaching the card edges. The screenshot drifts inside the screen while the page scrolls.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Sharing picture (OG)",
          description:
            "What people see in a messenger or a social network when they share the link. It is not the same as the cover. A JPG or PNG file, best size 1200 × 630.",
          directory: imageDirectory,
          publicPath: imagePublicPath,
        }),
        draft: fields.checkbox({
          label: "Draft",
          description:
            "Tick it to hide the case on the site while you are still working on it.",
          defaultValue: false,
        }),
        caseText: fields.markdoc({
          label: "Case text",
          description:
            "The main content of the case page: headings, text and pictures in any order.",
          options: {
            image: {
              directory: imageDirectory,
              publicPath: imagePublicPath,
            },
          },
          components: caseBlocks,
        }),
      },
    }),
  },
});
