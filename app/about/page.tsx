import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "../components/PageHero";
import {
  ButtonLink,
  SectionLabel,
  display,
  muted,
  section,
} from "../components/ui";
export const metadata: Metadata = { title: "About" };
export default function AboutPage() {
  return (
    <main id="top">
      <PageHero
        label="01 / ABOUT JS FUEL"
        title="ENERGY WITH"
        accent="DIRECTION."
        description="A station concept built around four fuel choices and a clear visual identity."
        image="/images/editorial/distribution-truck.webp"
        alt="Fuel distribution truck and industrial storage"
      />
      <section className={section}>
        <div className="site-container grid gap-10 md:grid-cols-[1fr_2fr]">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            The idea
          </span>
          <div>
            <p className="font-heading text-[clamp(1.8rem,3vw,3.5rem)] leading-snug tracking-tight">
              Movement matters. Four familiar fuel choices belong within one
              straightforward station experience.
            </p>
            <p className={muted + " mt-8 max-w-2xl"}>
              The existing concept includes petrol, diesel, CNG and Auto LPG
              alongside a coordinated canopy and dispenser design. These visuals
              present that concept; approved images of operating locations
              should replace them when available.
            </p>
          </div>
        </div>
      </section>
      <section className="relative isolate py-section">
        <Image
          src="/images/editorial/station-at-dusk.webp"
          alt="Station concept at dusk"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-background/75" />
        <div className="site-container">
          <SectionLabel>One identity / four choices</SectionLabel>
          <h2 className={display + " mb-10"}>
            CLEAR AT
            <br />
            <em className="not-italic text-primary">EVERY TURN.</em>
          </h2>
          <p className="mb-10 max-w-lg leading-relaxed">
            A cohesive visual system connects the approach, canopy and
            dispenser.
          </p>
          <ButtonLink href="/experience">See the experience</ButtonLink>
        </div>
      </section>
      <section className={section + " bg-surface"}>
        <div className="site-container">
          <SectionLabel>Our approach</SectionLabel>
          <div className="border-t border-border">
            {[
              ["01", "Choice", "Four fuel types in one range."],
              ["02", "Clarity", "Readable product and forecourt cues."],
              ["03", "Continuity", "One connected station visual identity."],
            ].map(([n, title, copy]) => (
              <article
                key={n}
                className="grid gap-4 border-b border-border py-8 sm:grid-cols-[5rem_1fr_1fr]"
              >
                <span className="text-sm text-primary">{n}</span>
                <h3 className="font-heading text-3xl font-semibold">{title}</h3>
                <p className={muted}>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
