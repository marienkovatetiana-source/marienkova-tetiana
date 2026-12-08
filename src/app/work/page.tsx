import type { Metadata } from "next";
import { AllWorkSection } from "@/components/sections/AllWorkSection";

export const metadata: Metadata = {
  title: "UI/UX case studies | Tetiana Marienkova",
  description:
    "UI/UX and web design case studies: websites for a beauty studio, a road freight company and a digital agency, from design to code.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return <AllWorkSection />;
}
