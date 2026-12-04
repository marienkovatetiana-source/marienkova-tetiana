// 05 Solution of the case.
import type { Solution } from "../types";
import {
  checkoutImages,
  checkoutMotion,
  nailsImages,
  nailsMotion,
} from "./scenes";

export const solution: Solution = {
  title: "A site built around booking",
  lead: "Prices before booking, and two equal ways to book: online or with a real person on WhatsApp.",
  scenes: [
    {
      fit: "viewport",
      title: "Choosing a treatment",
      caption:
        "“Not sure which one?” leads to a helper that describes each treatment by the client's situation. A tap opens the price list with time on every line. Then real work, answers in the FAQ and the salon policy, all before booking.",
      desktop: nailsImages.desktop,
      mobile: nailsImages.mobile,
      motion: nailsMotion,
    },
    {
      fit: "viewport",
      title: "Buying the online course",
      caption:
        "From the course card to payment: Buy, two fields, one checkbox, Pay. Pay stays disabled until the form is valid. Then a thank-you page with next steps.",
      desktop: checkoutImages.desktop,
      mobile: checkoutImages.mobile,
      motion: checkoutMotion,
    },
  ],
  results: [
    {
      label: "Delivered",
      title: "What exists",
      description:
        "Research, UX/UI design, a UI Kit with tokens and a coded demo site. A walkthrough of the wireframes led to four changes before any UI.",
    },
    {
      label: "Goals",
      title: "What it is designed to change",
      description:
        "Fewer wrong bookings, routine calls and no-shows, and less marketplace commission as more clients book from the studio's site.",
    },
  ],
};
