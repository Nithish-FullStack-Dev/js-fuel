import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "../components/PageHero";
import { StationHotspots } from "../components/StationHotspots";
import {
  ButtonLink,
  SectionLabel,
  display,
  muted,
  section,
} from "../components/ui";
export const metadata: Metadata = { title: "The Experience" };
export default function ExperiencePage() {
  return (
    <main id="top">
      <PageHero
        label="03 / THE EXPERIENCE"
        title="A BETTER"
        accent="STOP."
        description="A coordinated station concept that puts choice and clarity at the centre of the forecourt."
        image="/images/editorial/station-at-dusk.webp"
        alt="Fuel station concept at dusk"
      />
      <section className={section}>
        <div className="site-container grid gap-8 md:grid-cols-[1fr_2fr]">
          <span className="text-meta font-bold uppercase tracking-widest text-primary">
            The forecourt
          </span>
          <div>
            <p className="font-heading text-subheading leading-snug tracking-tight">
              Every detail has a role: the canopy announces the stop, the
              forecourt guides movement, and the dispenser makes choice clear.
            </p>
            <p className={muted + " mt-8"}>
              These visuals represent the station concept. They should be
              replaced with approved photography of actual locations when
              available.
            </p>
          </div>
        </div>
      </section>
      <StationHotspots />
      <section
        id="dispenser"
        className="relative isolate scroll-mt-20 py-section"
      >
        <Image
          src="/images/editorial/dispenser-architecture.webp"
          alt="Fuel dispenser area beneath the canopy"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 to-background/35" />
        <div className="site-container">
          <SectionLabel>At the pump</SectionLabel>
          <h2 className={display + " mb-8"}>
            CHOICE
            <br />
            <em className="not-italic text-primary">MADE CLEAR.</em>
          </h2>
          <p className="mb-10 max-w-lg text-description leading-relaxed">
            The dispenser concept presents the fuel options within a consistent
            branded interface.
          </p>
          <ButtonLink href="/fuels">Explore fuel choices</ButtonLink>
        </div>
      </section>
      <section className={section}>
        <div className="site-container grid gap-12 md:grid-cols-2">
          <article className="border-t border-border pt-5">
            <span className="text-meta font-bold uppercase tracking-widest text-primary">
              02 / Station identity
            </span>
            <h2 className="mt-8 font-heading text-heading-compact font-semibold tracking-tight">
              Familiar from first sight.
            </h2>
            <p className={muted + " mt-6"}>
              Canopy, dispenser and wayfinding elements form one recognisable
              visual experience.
            </p>
          </article>
          <article className="border-t border-border pt-5">
            <span className="text-meta font-bold uppercase tracking-widest text-primary">
              03 / Onward movement
            </span>
            <h2 className="mt-8 font-heading text-heading-compact font-semibold tracking-tight">
              Built around the journey.
            </h2>
            <p className={muted + " mt-6"}>
              The concept keeps the focus on straightforward fueling and a
              confident return to the road.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
