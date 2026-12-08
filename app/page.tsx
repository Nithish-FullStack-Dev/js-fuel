import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { FuelShowcase } from "./components/FuelShowcase";
import { WordReveal } from "./components/WordReveal";
import { Journey } from "./components/Journey";

const station = "/images/editorial/station-at-dusk.webp";
const truck = "/images/editorial/distribution-truck.webp";
const dispenser = "/images/editorial/dispenser-architecture.webp";

export default function Home() {
  return (
    <main id="top">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__frame">
          <Image
            className="hero__image"
            src={station}
            alt="Contemporary fuel station at dusk"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 75vw"
          />
          <span className="hero__frame-label">THE JS FUEL FORECOURT / 001</span>
        </div>
        <div className="hero__shade" />
        <div className="hero__content container">
          <div className="eyebrow hero__eyebrow">
            <span className="hero__brandline" /> JS FUEL / ENERGY IN MOTION
          </div>
          <h1
            id="hero-title"
            className="hero__title"
            aria-label="The power behind every mile"
          >
            <HeroLine text="THE POWER" />
            <HeroLine text="BEHIND" />
            <HeroLine text="EVERY MILE." accent />
          </h1>
          <div className="hero__bottom">
            <p>
              Four fuel choices. One confident stop. Energy designed around the
              way we move.
            </p>
            <div className="button-row">
              <Link className="button button--primary" href="/fuels">
                Explore our fuels <ArrowUpRight size={18} />
              </Link>
              <Link className="button button--outline" href="/experience">
                The JS Fuel experience <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
        {/* <div className="hero__graphic" aria-hidden="true">
          <span>JS</span>
          <span>FUEL</span>
        </div>
        <a
          className="hero__scroll"
          href="#introduction"
          aria-label="Scroll to introduction"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={18} />
        </a> */}
        <span className="hero__index">01 / 07</span>
      </section>
      <section className="intro section-pad" id="introduction">
        <div className="container intro__grid">
          <div className="intro__lead">
            <div className="eyebrow">01 / THE IDEA</div>
            <p className="intro__small">Built around the everyday journey</p>
          </div>
          <div className="intro__body">
            <WordReveal text="A STOP SHOULD MOVE YOU FORWARD." />
            <div className="intro__copy">
              <p>
                JS Fuel brings petrol, diesel, CNG and Auto LPG together in one
                recognisable forecourt experience. Clear fuel choices and
                considered station design make every stop feel straightforward.
              </p>
              <Link className="text-link" href="/about">
                Discover our approach <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
        <div className="intro__visual container">
          <div className="image-frame image-reveal">
            <Image
              src={truck}
              alt="Fuel transportation truck at an industrial distribution facility"
              fill
              sizes="(max-width: 700px) 100vw, 85vw"
            />
          </div>
          <span className="image-caption">01 — MOVEMENT / DISTRIBUTION</span>
        </div>
      </section>
      <section className="fuels section-pad" id="fuels">
        <div className="container">
          <div className="section-topline">
            <span className="eyebrow">02 / OUR FUELS</span>
            <span>FOUR WAYS FORWARD</span>
          </div>
          <div className="fuels__intro">
            <h2 className="display-heading reveal-heading">
              THE RIGHT
              <br />
              <em>ENERGY</em> FOR
              <br />
              THE ROAD.
            </h2>
            <p>
              From the daily commute to commercial travel, explore the fuel
              options represented across the JS Fuel forecourt.
            </p>
          </div>
          <FuelShowcase />
        </div>
      </section>
      <section className="station-story" id="station">
        <div className="station-story__image image-reveal">
          <Image
            src={station}
            alt="Wide fuel station forecourt with modern canopy and dispensers"
            fill
            sizes="100vw"
          />
        </div>
        <div className="station-story__content container">
          <div className="eyebrow">03 / THE FORECOURT</div>
          <h2 className="display-heading reveal-heading">
            MADE FOR
            <br />
            <em>THE MOMENT</em>
            <br />
            YOU MOVE.
          </h2>
          <div className="station-story__bottom">
            <p>
              A clear, familiar environment from the canopy to the dispenser.
              The JS Fuel station identity connects the fuel choices people need
              with a forecourt that is easy to navigate.
            </p>
            <Link className="button button--primary" href="/experience">
              Explore the experience <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
        <span className="station-story__coordinate">JS / FORECOURT 001</span>
      </section>
      <section className="dispenser section-pad" id="dispenser">
        <div className="container dispenser__grid">
          <div className="dispenser__copy">
            <span className="eyebrow">04 / AT THE DISPENSER</span>
            <h2 className="display-heading reveal-heading">
              DETAIL IN
              <br />
              <em>EVERY</em> FILL.
            </h2>
            <p>
              Fuel selection should feel immediate. The dispenser experience
              puts readable choices, familiar controls and the JS Fuel identity
              in one place.
            </p>
            <Link className="text-link" href="/experience#dispenser">
              See the details <ArrowUpRight size={18} />
            </Link>
            <div className="dispenser__note">
              <span>01</span>
              <span>
                VISIBLE CHOICES
                <br />
                CONFIDENT STOPS
              </span>
            </div>
          </div>
          <div className="dispenser__visual image-reveal">
            <Image
              src={dispenser}
              alt="Fuel dispensers beneath a lit canopy"
              fill
              sizes="(max-width: 800px) 100vw, 55vw"
            />
            <span className="visual-tag">DISPENSER / FORM & FUNCTION</span>
          </div>
        </div>
      </section>
      <Journey />
      <section className="principles section-pad" id="principles">
        <div className="container">
          <div className="section-topline">
            <span className="eyebrow">05 / WHAT DEFINES US</span>
            <span>THE JS FUEL STANDARD</span>
          </div>
          <h2 className="display-heading reveal-heading">
            DESIGNED TO
            <br />
            <em>KEEP GOING.</em>
          </h2>
          <div className="principles__list">
            <article>
              <span>01</span>
              <h3>Choice at a glance</h3>
              <p>
                Petrol, diesel, CNG and Auto LPG presented as a cohesive fuel
                range.
              </p>
              <MoveUpRight size={24} />
            </article>
            <article>
              <span>02</span>
              <h3>A considered stop</h3>
              <p>
                A station layout and visual identity built around clear movement
                through the forecourt.
              </p>
              <MoveUpRight size={24} />
            </article>
            <article>
              <span>03</span>
              <h3>Consistency in detail</h3>
              <p>
                One recognisable JS Fuel language from canopy signage to the
                dispenser face.
              </p>
              <MoveUpRight size={24} />
            </article>
          </div>
        </div>
      </section>
      <section className="numbers" aria-label="JS Fuel at a glance">
        <div className="container numbers__grid">
          <div>
            <span className="eyebrow">06 / AT A GLANCE</span>
            <h2 className="display-heading">
              ONE
              <br />
              <em>IDENTITY.</em>
            </h2>
          </div>
          <div className="numbers__facts">
            <div>
              <strong data-count="4">04</strong>
              <span>FUEL CHOICES</span>
            </div>
            <div>
              <strong data-count="1">01</strong>
              <span>CONNECTED FORECOURT EXPERIENCE</span>
            </div>
          </div>
        </div>
      </section>
      <section className="closing" id="contact">
        <Image
          src={truck}
          alt="Fuel logistics truck at sunrise"
          fill
          sizes="100vw"
        />
        <div className="closing__shade" />
        <div className="container closing__content">
          <span className="eyebrow">07 / THE NEXT MOVE</span>
          <h2 className="display-heading reveal-heading">
            LET&apos;S KEEP
            <br />
            <em>MOVING.</em>
          </h2>
          <p>
            Discover the JS Fuel experience and the energy choices behind every
            journey.
          </p>
          <Link className="button button--primary" href="/contact">
            Get in touch <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function HeroLine({
  text,
  accent = false,
}: {
  text: string;
  accent?: boolean;
}) {
  return (
    <span
      className={accent ? "hero__line accent" : "hero__line"}
      aria-hidden="true"
    >
      {Array.from(text).map((character, i) => (
        <span className="char" key={i}>
          {character === " " ? "\u00a0" : character}
        </span>
      ))}
    </span>
  );
}
