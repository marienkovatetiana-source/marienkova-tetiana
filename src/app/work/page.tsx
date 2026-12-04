import type { Metadata } from "next";
import { AllWorkSection } from "@/components/sections/AllWorkSection";

export const metadata: Metadata = {
  title: "All projects | Tetiana Marienkova",
};

export default function Work() {
  return <AllWorkSection />;
}
