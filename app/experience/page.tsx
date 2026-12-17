import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { Journey } from "../components/Journey";
import { CtaPanel, ImagePanel, SectionHeading, ValueGrid } from "../components/ContentSections";
import { section } from "../components/ui";
export const metadata: Metadata = { title: "The Experience" };
export default function ExperiencePage() {
  return <main id="main-content"><div id="top"><PageHero label="The station experience" title="A better" accent="stop." description="A coordinated station concept that puts choice and clarity at the centre of the forecourt." image="/images/editorial/station-at-dusk.webp" alt="Fuel station canopy and dispensers at dusk" /></div>
    <section className={section}><div className="mx-auto max-w-[1320px] px-5"><ImagePanel label="The forecourt" title="Designed around your journey." image="/images/editorial/station-at-dusk.webp" alt="Station forecourt and canopy">
      <p className="font-display text-xl font-semibold text-page-primary">Every detail has a role.</p><p>The canopy announces the stop, the forecourt guides movement, and the dispenser makes choice clear. The station concept aims to feel connected from arrival to departure.</p>
    </ImagePanel></div></section>
    <section className={section}><div className="mx-auto max-w-[1320px] px-5"><SectionHeading label="Details that matter" title="A clear stop at every point." /><ValueGrid items={[["The Canopy","A recognisable station identity with sheltered refuelling space."],["The Forecourt","A layout shaped around access, wayfinding and vehicle movement."],["The Dispenser","Readable choices and familiar controls at the point of use."],["The Journey","A straightforward experience that keeps the road ahead in focus."]]} /></div></section>
    <Journey />
    <section className={section} id="dispenser"><div className="mx-auto max-w-[1320px] px-5"><ImagePanel reverse label="At the dispenser" title="Choice made clear." image="/images/editorial/dispenser-architecture.webp" alt="Fuel dispenser details beneath a canopy" cta={{label:"Explore Fuel Choices",href:"/fuels"}}>
      <p>Petrol, Diesel, CNG and Auto LPG are presented within a consistent branded interface, helping drivers find the fuel that suits their vehicle.</p>
    </ImagePanel></div></section>
    <section className="pb-16 md:pb-24"><div className="mx-auto max-w-[1320px] px-5"><CtaPanel label="Get in touch" title="Interested in the station concept?" /></div></section>
  </main>;
}
