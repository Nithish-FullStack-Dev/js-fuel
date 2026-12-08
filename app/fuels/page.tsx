import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = { title: "Our Fuels" };
const fuels = [
  { id: "petrol", name: "Petrol", image: "/images/1.png", copy: "A familiar fuel choice for the rhythm of everyday driving." },
  { id: "diesel", name: "Diesel", image: "/images/2.png", copy: "A fuel option for journeys that demand more distance and utility." },
  { id: "cng", name: "CNG", image: "/images/3.png", copy: "A distinct fuel choice within the JS Fuel station range." },
  { id: "lpg", name: "Auto LPG", image: "/images/4.png", copy: "Another way to choose the fuel that fits your journey." },
];
export default function FuelsPage() {
  return <main id="top"><PageHero variant="fuels" label="02 / OUR FUEL RANGE" title="FOUR WAYS" accent="FORWARD." description="Explore the four fuel choices represented in the JS Fuel forecourt experience." image="/images/editorial/dispenser-architecture.webp" alt="Fuel dispensers beneath a modern canopy" />
    <section className="section-pad"><div className="container"><div className="section-topline"><span className="eyebrow">THE RANGE</span><span>01 — 04</span></div><div className="fuel-page-list">{fuels.map((fuel, i) => <article className="fuel-page-item" id={fuel.id} key={fuel.id}><span>0{i + 1}</span><div className="fuel-page-item__image"><Image src={fuel.image} alt={"JS Fuel " + fuel.name + " dispenser"} fill sizes="(max-width: 800px) 100vw, 40vw" /></div><div><h2>{fuel.name}</h2><p>{fuel.copy}</p><Link className="text-link" href="/experience#dispenser">Explore the dispenser <ArrowUpRight size={18} /></Link></div></article>)}</div></div></section>
    <section className="closing"><Image src="/images/editorial/station-at-dusk.webp" alt="JS Fuel station concept at dusk" fill sizes="100vw" /><div className="closing__shade" /><div className="container closing__content"><span className="eyebrow">BEYOND THE FUEL</span><h2 className="display-heading">ONE COMPLETE<br /><em>EXPERIENCE.</em></h2><Link className="button button--primary" href="/experience">Discover the forecourt <ArrowUpRight size={18} /></Link></div></section>
  </main>;
}
