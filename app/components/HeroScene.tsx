"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ButtonLink, eyebrow } from "./ui";

function HeroLine({
  text,
  accent = false,
}: {
  text: string;
  accent?: boolean;
}) {
  return (
    <span
      className={"masked-line block w-fit " + (accent ? "text-primary" : "")}
      aria-hidden="true"
    >
      {Array.from(text).map((character, index) => (
        <span data-hero-character className="inline-block" key={index}>
          {character === " " ? "\u00a0" : character}
        </span>
      ))}
    </span>
  );
}

export function HeroScene() {
  const section = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (
      !section.current ||
      !title.current ||
      !image.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        title.current!.querySelectorAll("[data-hero-character]"),
        { yPercent: 115, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 0.9,
          stagger: 0.012,
          ease: "power4.out",
        },
      );
      gsap.to(image.current, {
        yPercent: 12,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);
    return () => context.revert();
  }, []);
  return (
    <section
      ref={section}
      className="relative isolate flex min-h-[720px] items-end overflow-hidden bg-surface pb-24 pt-36 sm:min-h-svh sm:pb-28"
      aria-labelledby="hero-title"
    >
      <Image
        ref={image}
        className="-z-20 object-cover"
        src="/images/editorial/station-at-dusk.webp"
        alt="Fuel station concept at dusk"
        fill
        priority
        sizes="100vw"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/90 via-background/55 to-background/10" />
      <div className="site-container relative">
        <p className={eyebrow + " mb-8 text-foreground"}>
          Four choices. One clear stop.
        </p>
        <h1
          ref={title}
          id="hero-title"
          className="max-w-[95vw] font-heading text-[clamp(2.75rem,9.3vw,11rem)] font-semibold uppercase leading-[1.07] tracking-[-.075em]"
          aria-label="The power behind every mile"
        >
          <HeroLine text="THE POWER" />
          <HeroLine text="BEHIND" />
          <HeroLine text="EVERY MILE." accent />
        </h1>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
          <p className="max-w-md text-lead leading-relaxed">
            Petrol, diesel, CNG and Auto LPG in one considered forecourt
            concept.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/fuels">Explore the fuels</ButtonLink>
            <Link
              className="inline-flex min-h-13 items-center gap-6 border border-foreground px-5 py-3 text-[.7rem] font-bold uppercase tracking-widest transition-colors hover:bg-foreground hover:text-background"
              href="/experience"
            >
              The experience <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
      <a
        href="#introduction"
        className="absolute bottom-7 left-gutter hidden items-center gap-3 text-[.65rem] font-bold uppercase tracking-widest sm:flex"
      >
        Scroll to explore <ArrowDown size={16} />
      </a>
    </section>
  );
}
