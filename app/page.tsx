import { HeroScene } from "./components/HeroScene";
import { FuelShowcase } from "./components/FuelShowcase";
import { Journey } from "./components/Journey";
import { ContactForm } from "./components/ContactForm";
import {
  CtaPanel,
  FaqList,
  ImagePanel,
  SectionHeading,
  ValueGrid,
} from "./components/ContentSections";
import { section, eyebrow } from "./components/ui";

const values: [string, string][] = [
  [
    "Clear Fuel Choices",
    "Petrol, Diesel, CNG and Auto LPG presented together with easy to read product cues.",
  ],
  [
    "Convenient Station Layout",
    "A considered forecourt designed around straightforward access and customer movement.",
  ],
  [
    "Consistent Visual Identity",
    "A connected design language from the canopy and signage to the dispenser.",
  ],
  [
    "Everyday Mobility",
    "A practical station concept for commuters, travellers and commercial drivers.",
  ],
];
export default function Home() {
  return (
    <main id="main-content">
      <div id="top">
        <HeroScene />
      </div>
      <section id="about" className={section}>
        <div className="mx-auto max-w-[1320px] px-5">
          <ImagePanel
            label="About JS Fuel"
            title="Built around the everyday journey."
            image="/images/editorial/station-at-dusk.webp"
            alt="Station canopy and forecourt at dusk"
            cta={{ label: "Discover Our Approach", href: "/about" }}
          >
            <p className="font-display text-xl font-semibold text-page-primary">
              A clear stop for every kind of movement.
            </p>
            <p>
              JS Fuel brings four familiar fuel choices together in one station
              identity. The concept connects clear product cues with a
              considered canopy, dispenser design and an easy to understand
              forecourt.
            </p>
            <p>
              From the first view of the station to the moment drivers return to
              the road, each detail is designed to support everyday mobility.
            </p>
          </ImagePanel>
        </div>
      </section>
      <section id="fuels" className={section}>
        <div className="mx-auto max-w-[1320px] px-5">
          <SectionHeading
            label="Our fuel range"
            title="Four choices. One clear stop."
            description="Find the fuel that fits your vehicle and the journey ahead."
          />
          <FuelShowcase />
        </div>
      </section>
      <section className={section}>
        <div className="mx-auto max-w-[1320px] px-5">
          <ImagePanel
            reverse
            label="At the forecourt"
            title="Designed for a smoother stop."
            image="/images/editorial/dispenser-architecture.webp"
            alt="Fuel dispensers beneath the station canopy"
            cta={{ label: "Explore the Experience", href: "/experience" }}
          >
            <p>
              From canopy design and signage to dispenser details, the JS Fuel
              concept presents a coherent place to refuel and continue.
            </p>
          </ImagePanel>
        </div>
      </section>
      <Journey />
      <section className={section}>
        <div className="mx-auto max-w-[1320px] px-5">
          <SectionHeading
            label="Why JS Fuel"
            title="Thought through at every turn."
            description="Practical ideas that make the station experience easy to recognise and use."
          />
          <ValueGrid items={values} />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="apex-glass-surface apex-glass-statistic rounded-2xl p-6">
              <strong className="apex-counter font-display text-5xl font-extrabold text-apex-accent-accessible dark:text-apex-accent">
                04
              </strong>
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-page-secondary">
                Fuel choices
              </p>
            </div>
            <div className="apex-glass-surface apex-glass-statistic rounded-2xl p-6">
              <strong className="apex-counter font-display text-5xl font-extrabold text-apex-accent-accessible dark:text-apex-accent">
                01
              </strong>
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-page-secondary">
                Connected station concept
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className={section}>
        <div className="mx-auto max-w-[1320px] px-5">
          <SectionHeading
            label="Frequently asked questions"
            title="Good to know."
          />
          <FaqList />
        </div>
      </section>
      <section id="contact" className={section}>
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
          <div>
            <span className={eyebrow}>Business enquiries</span>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4vw,4.5rem)] font-bold leading-[1.08] tracking-[-.045em] text-page-primary">
              Let’s move forward together.
            </h2>
            <p className="mt-5 max-w-md text-page-secondary">
              Have a question about the fuel range or station concept? Tell us
              what you need and the JS Fuel team will review your enquiry.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
