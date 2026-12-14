import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ContactChannelsSection } from "@/components/sections/ContactChannelsSection";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntroSection } from "@/components/sections/ContactIntroSection";
import { ContactQuestionsSection } from "@/components/sections/ContactQuestionsSection";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Tetiana Marienkova, UI/UX designer and web developer in Lithuania, about your website or project. Replies within 24 hours.",
  path: "/contact",
});

export default function Contact() {
  return (
    <>
      <ContactIntroSection />
      <ContactChannelsSection />
      <ContactFormSection />
      <ContactQuestionsSection />
    </>
  );
}
