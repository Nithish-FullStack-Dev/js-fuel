import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "./ui";

export function HeroScene() {
  return (
    <section
      className="relative isolate flex  items-center justify-center overflow-hidden px-5 pb-20 pt-32 text-center text-white"
      aria-labelledby="hero-title"
    >
      <Image
        src="/images/editorial/station-at-dusk.webp"
        alt="JS Fuel station concept at dusk"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="hero-shade absolute inset-0 -z-10" />
      <div className="hero-enter mx-auto max-w-[1250px]">
        <span className="inline-flex items-center gap-2 rounded-full border border-apex-accent/40 bg-apex-graphite/65 px-5 py-2 font-mono text-xs font-semibold uppercase tracking-[.18em] text-apex-accent">
          <span className="h-px w-6 bg-apex-accent" /> Four choices. One clear
          stop.
        </span>
        <h1
          id="hero-title"
          className="mx-auto mt-7 max-w-[1200px] font-display text-[clamp(2.8rem,6vw,6.7rem)] font-extrabold uppercase leading-[1.03] tracking-[-.055em]"
        >
          The power behind <span className="text-apex-accent">every mile.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-[clamp(1rem,1.3vw,1.2rem)] leading-relaxed text-white/90">
          Petrol, Diesel, CNG and Auto LPG, brought together in a station
          concept built for the way we move.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/fuels">Explore Our Fuels</ButtonLink>
          <Link
            href="/experience"
            className="inline-flex min-h-12 items-center rounded-xl border border-white/70 px-6 py-3 font-display text-sm font-bold text-white transition hover:bg-white hover:text-apex-obsidian"
          >
            The Experience
          </Link>
        </div>
      </div>
    </section>
  );
}
