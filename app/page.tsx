import Image from "next/image";
import { HeroScene } from "./components/HeroScene";
import { ImageReveal } from "./components/ImageReveal";
import { RevealHeading } from "./components/RevealHeading";
import { FuelShowcase } from "./components/FuelShowcase";
import { Journey } from "./components/Journey";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { WordReveal } from "./components/WordReveal";
import { ContactForm } from "./components/ContactForm";
import {
  ButtonLink,
  TextLink,
  SectionLabel,
  display,
  eyebrow,
  muted,
  section,
} from "./components/ui";

const station = "/images/editorial/station-at-dusk.webp";
const truck = "/images/editorial/distribution-truck.webp";
const dispenser = "/images/editorial/dispenser-architecture.webp";
const faqs = [
  [
    "Which fuels are featured?",
    "The JS Fuel concept presents petrol, diesel, CNG and Auto LPG. Availability at a specific station has not been confirmed.",
  ],
  [
    "Where can I find a station?",
    "Verified station locations have not been supplied yet. Send an enquiry if you need information about a particular location.",
  ],
  [
    "Can I enquire about a specific fuel?",
    "Yes. Choose the fuel in the enquiry form and describe what you need so your request can be directed appropriately once enquiry delivery is configured.",
  ],
  [
    "Is the station imagery from a live location?",
    "The editorial imagery presents the station concept. Approved photographs of operating locations should replace it when available.",
  ],
];
export default function Home() {
  return (
    <main id="top">
      <HeroScene />
      <section id="introduction" className={section}>
        <div className="site-container">
          <SectionLabel number="01 /">The idea</SectionLabel>
          <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
            <p className={muted + " max-w-xs"}>
              Built around the everyday journey.
            </p>
            <div>
              <WordReveal text="A STOP SHOULD MOVE YOU FORWARD." />
              <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
                <p className={muted + " max-w-xl"}>
                  JS Fuel brings four familiar fuel choices together in one
                  station identity. The concept connects clear product cues with
                  a considered canopy and dispenser design.
                </p>
                <TextLink href="/about">Discover the approach</TextLink>
              </div>
            </div>
          </div>

          <ImageReveal className="relative md:mt-10 w-full overflow-hidden aspect-[4/3] sm:mt-14 sm:aspect-[4/3] md:mt-16 md:aspect-[16/9] lg:mt-20 lg:aspect-[21/9]">
            <Image
              src={truck}
              alt="Fuel distribution truck in an industrial setting"
              fill
              priority={false}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
              className="object-contain object-center"
            />
          </ImageReveal>

          <p className="mt-3 text-right text-caption uppercase tracking-widest text-muted-foreground">
            Movement / distribution
          </p>
        </div>
      </section>
      <section id="fuels" className="bg-surface pt-section">
        <div className="site-container">
          <SectionLabel number="02 /">Our fuels</SectionLabel>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <RevealHeading className={display}>
              THE RIGHT
              <br />
              <em className="not-italic text-primary">ENERGY</em> FOR
              <br />
              THE ROAD.
            </RevealHeading>
            <p className={muted + " max-w-xs"}>
              Explore the four fuel options represented across the JS Fuel
              forecourt.
            </p>
          </div>
        </div>
        <FuelShowcase />
      </section>
      <section className="relative isolate flex min-h-[750px] items-center overflow-hidden py-section">
        <Image
          src={station}
          alt="Station canopy and dispensers at dusk"
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/95 to-background/35" />
        <div className="site-container">
          <span className={eyebrow}>03 / The forecourt</span>
          <RevealHeading className={display + " my-16"}>
            MADE FOR
            <br />
            <em className="not-italic text-primary">THE MOMENT</em>
            <br />
            YOU MOVE.
          </RevealHeading>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-md text-description leading-relaxed">
              A visual language from canopy to dispenser helps the station
              concept feel connected and easy to understand.
            </p>
            <ButtonLink href="/experience">Explore the experience</ButtonLink>
          </div>
        </div>
      </section>
      <section className={section}>
        <div className="site-container grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <span className={eyebrow}>04 / At the dispenser</span>
            <RevealHeading className={display + " mt-12"}>
              DETAIL IN
              <br />
              <em className="not-italic text-primary">EVERY</em> FILL.
            </RevealHeading>
            <p className={muted + " my-10 max-w-md"}>
              Readable choices and familiar controls bring the fuel range
              together at the point of use.
            </p>
            <TextLink href="/experience#dispenser">See the details</TextLink>
          </div>
          <ImageReveal className="relative aspect-[4/5] max-h-[750px] min-h-96">
            <Image
              src={dispenser}
              alt="Fuel dispenser architecture beneath a canopy"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </ImageReveal>
        </div>
      </section>
      <Journey />
      <section className={section + " bg-surface"}>
        <div className="site-container">
          <SectionLabel number="05 /">What defines the concept</SectionLabel>
          <RevealHeading className={display + " mb-16"}>
            DESIGNED TO
            <br />
            <em className="not-italic text-primary">KEEP GOING.</em>
          </RevealHeading>
          <div className="border-t border-border">
            {[
              [
                "01",
                "Choice at a glance",
                "Petrol, diesel, CNG and Auto LPG presented together.",
              ],
              [
                "02",
                "A considered stop",
                "A station layout and visual identity designed around clear movement.",
              ],
              [
                "03",
                "Consistency in detail",
                "A connected visual language from canopy signage to the dispenser.",
              ],
            ].map(([n, title, copy]) => (
              <article
                key={n}
                className="grid gap-3 border-b border-border py-8 transition-[padding,color] hover:pl-3 hover:text-primary sm:grid-cols-[4rem_1fr_1fr]"
              >
                <span className="text-meta font-bold text-primary">{n}</span>
                <h3 className="font-heading text-heading-h3 font-medium tracking-tight">
                  {title}
                </h3>
                <p className={muted + " max-w-sm"}>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={section}>
        <div className="site-container grid gap-12 md:grid-cols-2">
          <div>
            <span className={eyebrow}>06 / At a glance</span>
            <h2 className={display + " mt-10"}>
              ONE
              <br />
              <em className="not-italic text-primary">IDENTITY.</em>
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-6 border-t border-border pt-7">
            <div>
              <AnimatedCounter end={4} />
              <p className="mt-3 text-meta font-bold uppercase tracking-widest">
                Fuel choices
              </p>
            </div>
            <div>
              <AnimatedCounter end={1} />
              <p className="mt-3 text-meta font-bold uppercase tracking-widest">
                Station concept
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className={section + " bg-surface"}>
        <div className="site-container grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <span className={eyebrow}>Questions</span>
            <h2 className={display + " mt-8"}>
              GOOD TO
              <br />
              <em className="not-italic text-primary">KNOW.</em>
            </h2>
          </div>
          <div className="border-t border-border">
            {faqs.map(([question, answer], i) => (
              <details
                key={question}
                className="group border-b border-border py-6"
              >
                <summary className="flex list-none items-center justify-between gap-6 font-heading text-heading-h4 font-medium [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="mr-5 text-meta text-primary">
                      0{i + 1}
                    </span>
                    {question}
                  </span>
                  <span className="text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className={muted + " max-w-xl pt-5 pl-9"}>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="contact" className={section}>
        <div className="site-container grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <span className={eyebrow}>07 / Your next move</span>
            <h2 className={display + " mt-8"}>
              LET’S
              <br />
              <em className="not-italic text-primary">TALK.</em>
            </h2>
            <p className={muted + " mt-8 max-w-sm"}>
              Have a question about the fuel range or station concept? Send the
              details of your enquiry.
            </p>
            <p className="mt-6 text-description text-muted-foreground">
              Verified phone and email details are pending.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
