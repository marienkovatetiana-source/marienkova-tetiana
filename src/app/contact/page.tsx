import { ContactChannelsSection } from "@/components/sections/ContactChannelsSection";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntroSection } from "@/components/sections/ContactIntroSection";
import { ContactQuestionsSection } from "@/components/sections/ContactQuestionsSection";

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
