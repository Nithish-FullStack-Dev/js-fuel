import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = { title: "About" };
export default function AboutPage() {
  return <main id="top"><PageHero variant="about" label="01 / ABOUT JS FUEL" title="ENERGY WITH" accent="DIRECTION." description="A recognisable forecourt experience built around the fuel choices people use every day." image="/images/editorial/distribution-truck.webp" alt="Fuel transportation truck beside industrial storage tanks" />
    <section className="section-pad"><div className="container inner-intro"><span className="eyebrow">THE JS FUEL IDEA</span><div className="inner-intro__text"><p>Movement matters. JS Fuel presents four familiar fuel choices within one clear station identity, bringing the everyday stop into sharper focus.</p><small>The existing JS Fuel concept includes Petrol, Diesel, CNG and Auto LPG, along with a coordinated canopy and dispenser design. This site expresses that identity through a new visual language.</small></div></div></section>
    <section className="feature-band"><Image src="/images/editorial/station-at-dusk.webp" alt="Fuel station at dusk" fill sizes="100vw" /><div className="container"><span className="eyebrow">ONE IDENTITY / FOUR CHOICES</span><h2 className="display-heading">CLEAR AT<br /><em>EVERY TURN.</em></h2><p>From the approach to the pump, a cohesive visual system helps each part of the forecourt feel connected.</p><Link className="button button--primary" href="/experience">See the experience <ArrowUpRight size={18} /></Link></div></section>
    <section className="principles section-pad"><div className="container"><div className="section-topline"><span className="eyebrow">OUR APPROACH</span><span>THE DETAILS THAT MATTER</span></div><div className="principles__list"><article><span>01</span><h3>Choice</h3><p>Four fuel types in one range.</p><ArrowUpRight /></article><article><span>02</span><h3>Clarity</h3><p>Easy-to-read product and forecourt cues.</p><ArrowUpRight /></article><article><span>03</span><h3>Continuity</h3><p>One connected JS Fuel visual identity.</p><ArrowUpRight /></article></div></div></section>
  </main>;
}
