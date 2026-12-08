import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components/PageHero";
import { StationHotspots } from "../components/StationHotspots";

export const metadata: Metadata = { title: "The Experience" };
export default function ExperiencePage() {
  return <main id="top"><PageHero variant="experience" label="03 / THE EXPERIENCE" title="A BETTER" accent="STOP." description="A coordinated station concept that puts choice, clarity and movement at the centre of the forecourt." image="/images/editorial/station-at-dusk.webp" alt="Contemporary fuel station at dusk" />
    <section className="section-pad"><div className="container inner-intro"><span className="eyebrow">THE FORECOURT</span><div className="inner-intro__text"><p>Every detail has a role in the journey through a station. The canopy announces the stop; the forecourt guides movement; the dispenser makes the final choice clear.</p><small>These visuals represent the JS Fuel station concept. Site photography should be replaced with approved photographs of actual locations when available.</small></div></div></section>
    <StationHotspots />
    <section className="feature-band" id="dispenser"><Image src="/images/editorial/dispenser-architecture.webp" alt="Dispenser area beneath station canopy" fill sizes="100vw" /><div className="container"><span className="eyebrow">01 / AT THE PUMP</span><h2 className="display-heading">CHOICE<br /><em>MADE CLEAR.</em></h2><p>The existing JS Fuel dispenser designs show the fuel options with a consistent branded interface.</p><Link className="button button--primary" href="/fuels">Explore fuel choices <ArrowUpRight size={18} /></Link></div></section>
    <section className="section-pad"><div className="container experience-columns"><article><span>02 / STATION IDENTITY</span><h2>Familiar from first sight.</h2><p>Canopy, dispenser and wayfinding elements work together to create a recognisable visual experience.</p></article><article><span>03 / ONWARD MOVEMENT</span><h2>Built around the journey.</h2><p>The station concept keeps the focus on straightforward fueling and a confident return to the road.</p></article></div></section>
  </main>;
}
