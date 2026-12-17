import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { FuelShowcase, fuels } from "../components/FuelShowcase";
import { CtaPanel, SectionHeading } from "../components/ContentSections";
import { section } from "../components/ui";
export const metadata: Metadata = { title: "Our Fuels" };
export default function FuelsPage() {
  return <main id="main-content"><div id="top"><PageHero label="Our fuel range" title="Four ways" accent="forward." description="Explore the fuel choices represented in the JS Fuel station concept." image="/images/editorial/dispenser-architecture.webp" alt="Fuel dispensers beneath a station canopy" /></div>
    <section className={section}><div className="mx-auto max-w-[1320px] px-5">
      <SectionHeading label="Explore the range" title="The right energy for the road." description="From daily travel to commercial journeys, discover each fuel and the vehicles it suits." />
      <nav className="mb-6 flex flex-wrap gap-2" aria-label="Fuel section navigation">{fuels.map((fuel,i)=><Link key={fuel.id} href={`#${fuel.id}`} className="apex-glass-surface apex-glass-adaptive rounded-full px-4 py-2 font-display text-sm font-semibold text-page-primary transition hover:border-apex-accent/50"><span className="mr-2 font-mono text-xs text-apex-accent-accessible dark:text-apex-accent">0{i+1}</span>{fuel.name}</Link>)}</nav><FuelShowcase onPage />
    </div></section>
    <section className="pb-16 md:pb-24"><div className="mx-auto max-w-[1320px] px-5"><CtaPanel label="Fuel enquiries" title="Need help choosing a fuel?" buttonLabel="Make an Enquiry" /></div></section>
  </main>;
}
