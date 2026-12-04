import { Badge } from "@/components/Badge";
import { DisclosureRow } from "@/components/DisclosureRow";
import { Reveal } from "./Reveal";

// For freelance clients: the doubts before the first message.
const questions = [
  {
    question: "What should I include in my first message?",
    answer:
      "A few lines are enough: what your business does, why you need a website, a link to your current site if you have one, and when you would like to launch.",
  },
  {
    question: "Can my website be in another language?",
    answer:
      "Yes, I can build it in any other language. I send you the translation to review, and you check with a native speaker that it sounds natural.",
  },
  {
    question: "Can I get in touch if I don’t have a brief yet?",
    answer:
      "Yes. Describe the task in your own words. That is enough to see where to start, and I’ll ask about the rest.",
  },
  {
    question: "Can I hire you for design only?",
    answer:
      "Yes. I can do the design in Figma only: user flows, wireframes, screens for desktop and mobile, and the components behind them. Or I can take on the whole website, from design to code and launch.",
  },
  {
    question: "Can you improve a website I already have?",
    answer:
      "Yes. I can start with a UX audit to find what gets in a visitor’s way. Then we decide whether to fix those places or redesign the site.",
  },
  {
    question: "How do you estimate the cost and timeline?",
    answer:
      "It depends on the number of pages and languages, the features you need, such as forms or online booking, and how ready your texts and photos are. Once these are clear, I send you an estimate before the work starts.",
  },
  {
    question: "What if my texts and photos aren’t ready?",
    answer:
      "You can still get in touch. I can help plan what each page needs to say and which photos it calls for. Keep in mind that the timeline depends on when the content is ready.",
  },
  {
    question: "Can we work remotely, and which languages do you speak?",
    answer:
      "Yes. I’m based in Kaunas and work remotely worldwide. I speak English, Ukrainian and Russian, and you can follow the progress on a live page.",
  },
];

export function ContactQuestionsSection() {
  return (
    <section
      id="contact-questions"
      className="flex scroll-mt-section flex-col gap-6 pb-section lg:flex-row lg:items-start lg:gap-8"
    >
      <div className="lg:w-1/3">
        <Reveal className="flex flex-col gap-6">
          <Badge as="h2">Before we start</Badge>
        </Reveal>
      </div>
      <div className="w-full md:w-2/3 lg:w-1/2">
        <Reveal className="border-t border-line">
          {questions.map((item) => (
            <DisclosureRow key={item.question} title={item.question}>
              {item.answer}
            </DisclosureRow>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
