import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ReviewCard } from "@/components/ReviewCard";
import { Reveal } from "./Reveal";

// TODO: replace with real client reviews before publishing.
const reviews = [
  {
    quote:
      "Tetiana turned a messy brief into a clear, fast website. Our services finally make sense to visitors, and the enquiries we get are far more relevant.",
    name: "Daniel Brooks",
    role: "Operations Manager, logistics company",
  },
  {
    quote:
      "Design and code came from one person, so nothing got lost between the mockup and the live site. Communication was easy and deadlines were kept.",
    name: "Sofia Marin",
    role: "Marketing Lead, digital agency",
  },
  {
    quote:
      "Our new site looks premium and is simple to use on a phone. Clients now book online without calling us first.",
    name: "Irina Volkova",
    role: "Owner, beauty studio",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="flex scroll-mt-section flex-col gap-6 pb-section">
      <Reveal className="flex flex-col gap-6">
        <Badge as="h2">Client reviews</Badge>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          // From `md` to `lg` the third card spans both columns.
          <Reveal
            key={review.name}
            className={index === 2 ? "md:col-span-2 lg:col-span-1" : ""}
          >
            <ReviewCard {...review} />
          </Reveal>
        ))}
      </div>
      <div>
        <Button href="#contact" variant="secondary" size="lg" arrow>
          Contact me about a role
        </Button>
      </div>
    </section>
  );
}
