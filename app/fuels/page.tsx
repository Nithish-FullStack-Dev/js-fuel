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

export const metadata: Metadata = {
  title: "Our Fuels",
};

const fuels = [
  {
    id: "petrol",
    name: "Petrol",
    image: "/images/1.png",
    copy: "A familiar fuel choice for the rhythm of everyday driving.",
    tagline: "The everyday drive",
  },
  {
    id: "diesel",
    name: "Diesel",
    image: "/images/2.png",
    copy: "A fuel option for journeys that demand more distance and utility.",
    tagline: "The longer haul",
  },
  {
    id: "cng",
    name: "CNG",
    image: "/images/3.png",
    copy: "A distinct fuel choice within the station range.",
    tagline: "Another route",
  },
  {
    id: "lpg",
    name: "Auto LPG",
    image: "/images/4.png",
    copy: "Another way to choose the fuel that fits your journey.",
    tagline: "More choice",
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

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[180px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)] xl:gap-12">
            <aside className="hidden lg:sticky lg:top-28 lg:block">
              <div className="border-t border-border pt-6">
                <span className="text-meta font-bold uppercase tracking-[0.18em] text-primary">
                  Explore our fuels
                </span>

                <h3 className="mt-4 font-heading text-heading-h4 font-semibold leading-tight">
                  Find your
                  <br />
                  fuel choice.
                </h3>

                <p className="mt-4 text-description leading-relaxed text-muted-foreground">
                  Discover the four fuel options across the JS Fuel range.
                </p>
              </div>

              <nav
                aria-label="Fuel range navigation"
                className="mt-10 border-t border-border"
              >
                {fuels.map((fuel, index) => (
                  <a
                    key={fuel.id}
                    href={`#${fuel.id}`}
                    className="group flex items-start gap-3 border-b border-border py-5 transition-colors duration-300 hover:text-primary"
                  >
                    <span className="pt-1 text-meta font-semibold text-primary">
                      0{index + 1}
                    </span>

                    <div className="min-w-0">
                      <span className="block font-heading text-heading-h4 font-semibold transition-transform duration-300 group-hover:translate-x-1">
                        {fuel.name}
                      </span>

                      <span className="mt-1 block text-description leading-relaxed text-muted-foreground">
                        {fuel.tagline}
                      </span>
                    </div>
                  </a>
                ))}
              </nav>

              <div className="mt-8 flex items-center gap-3">
                <span className="h-px w-8 bg-primary" />
                <span className="text-caption font-semibold uppercase tracking-widest text-muted-foreground">
                  Four fuel choices
                </span>
              </div>
            </aside>

            <div className="min-w-0">
              {fuels.map((fuel, index) => (
                <article
                  id={fuel.id}
                  key={fuel.id}
                  className="grid scroll-mt-28 items-center gap-8 border-b border-border py-12 first:pt-0 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:gap-10 lg:gap-8 xl:gap-14"
                >
                  <div className="min-w-0">
                    <div className="mb-5 flex items-center gap-4">
                      <span className="font-heading text-heading-h4 font-semibold text-primary">
                        0{index + 1}
                      </span>

                      <span className="h-px flex-1 bg-border" />

                      <span className="text-caption font-semibold uppercase tracking-widest text-muted-foreground">
                        Fuel collection
                      </span>
                    </div>

                    <ImageReveal className="relative mx-auto aspect-[3/4] w-full max-w-[480px] overflow-hidden bg-surface md:aspect-auto md:h-[480px] lg:h-[500px] xl:h-[540px]">
                      <Image
                        src={fuel.image}
                        alt={`${fuel.name} dispenser concept`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 40vw, 480px"
                        className="object-contain object-center"
                      />
                    </ImageReveal>
                  </div>

                  <div className="flex min-w-0 flex-col items-start justify-center">
                    <span className="text-meta font-semibold uppercase tracking-[0.18em] text-primary">
                      Fuel option 0{index + 1}
                    </span>

                    <h2 className="mt-5 font-heading text-fuel font-semibold leading-[1.05] tracking-[-0.07em]">
                      {fuel.name}
                    </h2>

                    <p className="mt-5 font-heading text-description font-medium text-foreground/80">
                      {fuel.tagline}
                    </p>

                    <p
                      className={`${muted} my-7 max-w-md leading-relaxed`}
                    >
                      {fuel.copy}
                    </p>

                    <TextLink href="/experience#dispenser">
                      Explore the dispenser
                    </TextLink>

                    <div className="mt-12 hidden w-full max-w-xs border-t border-border pt-5 md:block">
                      <div className="flex items-center justify-between">
                        <span className="text-meta uppercase tracking-widest text-muted-foreground">
                          JS Fuel range
                        </span>

                        <span className="text-meta font-semibold text-primary">
                          0{index + 1} / 04
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-section">
        <div className="site-container flex flex-wrap items-end justify-between gap-8">
          <div>
            <span className="text-meta font-bold uppercase tracking-widest text-primary">
              Beyond the fuel
            </span>

            <h2 className="mt-6 font-heading text-heading-h2 font-semibold uppercase leading-[1.05] tracking-[-0.06em]">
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
