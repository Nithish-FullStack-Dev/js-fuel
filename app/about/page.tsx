import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { CtaPanel, ImagePanel, SectionHeading, ValueGrid } from "../components/ContentSections";
import { section } from "../components/ui";
export const metadata: Metadata = { title: "About Us" };
export default function AboutPage() {
  return <main id="main-content"><div id="top"><PageHero label="About JS Fuel" title="Energy with" accent="direction." description="Four familiar fuel choices, one clear station identity, and a focus on the journey ahead." image="/images/editorial/station-at-dusk.webp" alt="JS Fuel station concept at dusk" /></div>
    <section className={section}><div className="mx-auto max-w-[1320px] px-5"><ImagePanel label="Our approach" title="A station designed around movement." image="/images/editorial/dispenser-architecture.webp" alt="Station dispenser and canopy details">
      <p className="font-display text-xl font-semibold text-page-primary">A considered stop should help drivers move forward with confidence.</p>
      <p>JS Fuel brings Petrol, Diesel, CNG and Auto LPG into a single, recognisable station concept. Clear product cues, a coordinated canopy and readable dispenser details give the fuel range a consistent presentation.</p>
      <p>Its forecourt design focuses on convenience and everyday use, from commuters to commercial drivers.</p>
    </ImagePanel></div></section>
    <section className={section}><div className="mx-auto max-w-[1320px] px-5"><ImagePanel reverse label="The station concept" title="Clear from the first glance." image="/images/editorial/station-at-dusk.webp" alt="Forecourt and station canopy" cta={{label:"See the Experience",href:"/experience"}}>
      <p>The canopy announces the stop. The forecourt guides movement. The dispenser presents the available fuel choices. Together these elements create one connected JS Fuel identity.</p>
    </ImagePanel></div></section>
    <section className={section}><div className="mx-auto max-w-[1320px] px-5"><SectionHeading label="What guides us" title="Practical by design." /><ValueGrid items={[["Choice","Four fuel categories brought into one range."],["Clarity","Readable fuel and forecourt cues."],["Consistency","A connected visual identity across the stop."],["Mobility","Designed around everyday journeys."]]} /></div></section>
    <section className="pb-16 md:pb-24"><div className="mx-auto max-w-[1320px] px-5"><CtaPanel label="Start a conversation" title="Have a question about JS Fuel?" /></div></section>
  </main>;
}
