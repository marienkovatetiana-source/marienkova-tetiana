import buddha from "@/assets/about-buddha.jpg";
import snow from "@/assets/about-snow.jpg";
import sunset from "@/assets/about-sunset.jpg";
import { Badge } from "@/components/Badge";
import { AboutPhotoFan } from "./AboutPhotoFan";
import { Reveal } from "./Reveal";

const photos = [
  {
    image: snow,
    name: "Winter mode",
    alt: "Selfie in a ski helmet and goggles at a snowy resort",
  },
  {
    image: sunset,
    name: "Golden hour",
    alt: "Tetiana sitting on a stone wall, watching the sunset over the sea",
  },
  {
    image: buddha,
    name: "Copying the Buddha",
    alt: "Tetiana raising a hand like the big Buddha statue behind",
  },
];

export function AboutLifeSection() {
  return (
    <section
      id="life"
      className="flex scroll-mt-section flex-col gap-6 pb-section"
    >
      <Reveal className="flex flex-col gap-6">
        <Badge as="h2">Beyond the screen</Badge>
      </Reveal>
      <AboutPhotoFan photos={photos} />
    </section>
  );
}
