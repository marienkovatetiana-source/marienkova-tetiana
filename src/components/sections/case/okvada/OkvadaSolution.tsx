import Image from "next/image";
import { Badge } from "@/components/Badge";
import {
  clientImages,
  clientMotion,
  driverImages,
  driverMotion,
  languageImages,
} from "@/data/cases/okvada/scenes";
import { Reveal } from "../../Reveal";
import { DeviceScene } from "../DeviceScene";

export function OkvadaSolution() {
  return (
    <article id="solution" className="flex scroll-mt-section flex-col gap-6">
      <Reveal className="flex flex-col gap-4">
        <Badge>05 · Solution</Badge>
        <h2 className="font-display text-heading text-ink md:text-display">
          Two paths, two languages
        </h2>
        <p className="max-w-prose font-text text-body text-ink md:text-lead">
          Clients look for trust and drivers look for answers. Both paths end in
          one step: a message or a form.
        </p>
      </Reveal>
      <Reveal className="rounded-card bg-surface p-8">
        <DeviceScene
          fit="viewport"
          title="A driver's path"
          caption="From the Careers block on Home to the driver page. Pay, schedule and trucks first, then the four visa and relocation steps, then Apply in Telegram with a chat preview. The questions from drivers close the page, and each answer opens in place."
          desktop={driverImages.desktop}
          mobile={driverImages.mobile}
          motion={driverMotion}
        />
      </Reveal>
      <Reveal className="rounded-card bg-surface p-8">
        <DeviceScene
          fit="viewport"
          title="A client's path"
          caption="From the services on Home to Full truck load, the questions about insurance and payment, then Contact. Empty fields get a red border and a message under the field; a valid form leads to a thank-you page with the manager's name. The form is a demo: it does not send anything yet."
          desktop={clientImages.desktop}
          mobile={clientImages.mobile}
          motion={clientMotion}
        />
      </Reveal>
      <Reveal className="flex flex-col gap-4 rounded-card bg-surface p-8">
        <h3 className="font-display text-heading text-ink">
          In English and German
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {(["en", "de"] as const).map((language) => (
            <figure key={language} className="flex flex-col gap-2">
              <Image
                src={languageImages[language].src}
                width={languageImages[language].width}
                height={languageImages[language].height}
                alt={languageImages[language].alt}
                className="h-auto w-full rounded-card border border-line"
              />
              <figcaption className="font-text text-caption text-ink-muted">
                {language === "en" ? "English" : "Deutsch"}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="font-text text-caption text-ink-muted">
          The same Careers page in both languages. A native speaker reviewed the
          German version.
        </p>
      </Reveal>
    </article>
  );
}
