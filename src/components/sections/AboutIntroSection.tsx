import hello from "@/assets/about-hello.jpg";
import { Badge } from "@/components/Badge";
import { PortraitCard } from "@/components/PortraitCard";

export function AboutIntroSection() {
  return (
    // `top`: the background grid lines up with the first element in it.
    <section
      id="top"
      className="flex scroll-mt-section flex-col gap-8 py-8 md:py-section lg:flex-row lg:items-center"
    >
      <div className="flex flex-col items-start gap-6 lg:w-2/3">
        <Badge>About me</Badge>
        <h1 className="font-display text-heading text-ink md:text-display">
          The person behind the screens
        </h1>
        <div className="flex flex-col gap-4 font-text text-body text-ink-muted">
          <p>
            I always wanted to be one of those IT people: give me a computer and
            something to draw, and I was happy.
          </p>
          <p>
            Creating content in Belgium made me curious about how good websites
            are built. Web design hooked me, so I moved into UX/UI. Then screens
            alone weren&apos;t enough, and I started learning to code.
          </p>
          <p>
            Today I design websites and code them myself, from my new home in
            Lithuania. It&apos;s also my favourite hobby.
          </p>
        </div>
      </div>
      <div className="w-full p-3 md:w-2/3 lg:w-1/3">
        <PortraitCard
          image={hello}
          alt="Tetiana smiling, with a tropical garden and the sea behind"
          name="Hi, it's me"
        />
      </div>
    </section>
  );
}
