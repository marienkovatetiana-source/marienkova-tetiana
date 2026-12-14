import { Fragment } from "react";

/**
 * Heading text split into words so HeroIntro can bring them in one by one.
 * Screen readers still get the whole sentence from the parent heading.
 */
export function IntroWords({ children }: { children: string }) {
  const words = children.split(" ");
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span data-intro-word className="inline-block">
            {word}
          </span>
        </Fragment>
      ))}
    </>
  );
}
