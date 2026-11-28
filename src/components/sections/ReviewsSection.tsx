import { ReviewsStack } from "./ReviewsStack";

export function ReviewsSection() {
  return (
    // From `md` the pause after the stack already gives the bottom spacing.
    <section id="reviews" className="scroll-mt-section pb-section md:pb-0">
      <ReviewsStack />
    </section>
  );
}
