"use client";

// Єдина точка підключення GSAP: плагіни реєструються один раз,
// а компоненти беруть gsap, ScrollTrigger, SplitText і useGSAP звідси.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
