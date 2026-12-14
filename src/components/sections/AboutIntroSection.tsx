import hello from "@/assets/about-hello.jpg";
import { Badge } from "@/components/Badge";
import { HeroIntro } from "@/components/motion/HeroIntro";
import { IntroWords } from "@/components/motion/IntroWords";
import { PortraitCard } from "@/components/PortraitCard";

export function AboutIntroSection() {
  return (
    // `top`: the background grid lines up with the first element in it.
    <HeroIntro
      id="top"
      className="flex scroll-mt-section flex-col gap-8 py-8 md:py-section lg:flex-row lg:items-center"
    >
      <div className="flex flex-col items-start gap-6 lg:w-2/3">
        <div data-intro="label">
          <Badge>About me</Badge>
        </div>
        <h1 className="font-display text-hero text-ink md:text-display">
          <IntroWords>The person behind the screens</IntroWords>
        </h1>
        <div
          data-intro="text"
          className="flex flex-col gap-4 font-text text-body text-ink-muted"
        >
          <p>
            Computers and drawing have held my attention for as long as I can
            remember.
          </p>
          <p>
            Creating content in Belgium made me curious about how good websites
            are built. Web design hooked me, so I moved into UX/UI. Then screens
            alone weren&apos;t enough, and I started learning to code.
          </p>
          <p>
            Today I design websites and code them myself, from my new home in
            Lithuania.
          </p>
        </div>
      </div>
      <div data-intro="photo" className="w-full p-3 md:w-2/3 lg:w-1/3">
        <PortraitCard
          image={hello}
          alt="Tetiana smiling, with a tropical garden and the sea behind"
          name="Hi, it's me"
        />
      </div>
    </HeroIntro>
  );
}
