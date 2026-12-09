import type { Metadata } from "next";
import Image from "next/image";
import { ImageReveal } from "../components/ImageReveal";
import { PageHero } from "../components/PageHero";
import {
  ButtonLink,
  TextLink,
  SectionLabel,
  muted,
  section,
} from "../components/ui";
export const metadata: Metadata = { title: "Our Fuels" };
const fuels = [
  {
    id: "petrol",
    name: "Petrol",
    image: "/images/1.png",
    copy: "A familiar fuel choice for the rhythm of everyday driving.",
  },
  {
    id: "diesel",
    name: "Diesel",
    image: "/images/2.png",
    copy: "A fuel option for journeys that demand more distance and utility.",
  },
  {
    id: "cng",
    name: "CNG",
    image: "/images/3.png",
    copy: "A distinct fuel choice within the station range.",
  },
  {
    id: "lpg",
    name: "Auto LPG",
    image: "/images/4.png",
    copy: "Another way to choose the fuel that fits your journey.",
  },
];
export default function FuelsPage() {
  return (
    <main id="top">
      <PageHero
        label="02 / OUR FUEL RANGE"
        title="FOUR WAYS"
        accent="FORWARD."
        description="Explore the four fuel choices represented in the JS Fuel station concept."
        image="/images/editorial/dispenser-architecture.webp"
        alt="Fuel dispensers beneath a station canopy"
      />
      <section className={section}>
        <div className="site-container">
          <SectionLabel>The range</SectionLabel>
          {fuels.map((fuel, i) => (
            <article
              id={fuel.id}
              key={fuel.id}
              className="grid scroll-mt-24 items-center gap-8 border-b border-border py-10 md:grid-cols-[4rem_1fr_1fr]"
            >
              <span className="self-start text-sm font-bold text-primary">
                0{i + 1}
              </span>
              <ImageReveal className="relative aspect-[4/3] min-h-60 bg-surface">
                <Image
                  src={fuel.image}
                  alt={fuel.name + " dispenser concept"}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover"
                />
              </ImageReveal>
              <div>
                <h2 className="font-heading text-[clamp(2.8rem,5vw,6rem)] font-semibold leading-none tracking-[-.07em]">
                  {fuel.name}
                </h2>
                <p className={muted + " my-7 max-w-sm"}>{fuel.copy}</p>
                <TextLink href="/experience#dispenser">
                  Explore the dispenser
                </TextLink>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-surface py-section">
        <div className="site-container flex flex-wrap items-end justify-between gap-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Beyond the fuel
            </span>
            <h2 className="mt-6 font-heading text-section font-semibold uppercase leading-[1.05] tracking-[-.06em]">
              One complete
              <br />
              <em className="not-italic text-primary">experience.</em>
            </h2>
          </div>
          <ButtonLink href="/experience">Discover the forecourt</ButtonLink>
        </div>
      </section>
    </main>
  );
}
