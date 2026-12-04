// 05 Solution of the case.
import type { Solution } from "../types";
import {
  clientImages,
  clientMotion,
  driverImages,
  driverMotion,
  languageImages,
} from "./scenes";

export const solution: Solution = {
  title: "Two paths, two languages",
  lead: "Clients look for trust and drivers look for answers. Both paths end in one step: a message or a form.",
  scenes: [
    {
      fit: "viewport",
      title: "A driver's path",
      caption:
        "From the Careers block on Home to the driver page. Pay, schedule and trucks first, then the four visa and relocation steps, then Apply in Telegram with a chat preview. The questions from drivers close the page, and each answer opens in place.",
      desktop: driverImages.desktop,
      mobile: driverImages.mobile,
      motion: driverMotion,
    },
    {
      fit: "viewport",
      title: "A client's path",
      caption:
        "From the services on Home to Full truck load, the questions about insurance and payment, then Contact. Empty fields get a red border and a message under the field; a valid form leads to a thank-you page with the manager's name. ",
      desktop: clientImages.desktop,
      mobile: clientImages.mobile,
      motion: clientMotion,
    },
  ],
  comparison: {
    title: "In English and German",
    figures: [
      { caption: "English", image: languageImages.en },
      { caption: "Deutsch", image: languageImages.de },
    ],
    note: "The same Careers page in both languages. A native speaker reviewed the German version.",
  },
};
