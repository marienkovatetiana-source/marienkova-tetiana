import { ContactChannelsSection } from "@/components/sections/ContactChannelsSection";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntroSection } from "@/components/sections/ContactIntroSection";

export default function Contact() {
  return (
    <>
      <ContactIntroSection />
      <ContactChannelsSection />
      <ContactFormSection />
    </>
  );
}
