"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { eyebrow } from "./ui";

const stages = [
  {
    title: "Arrive.",
    label: "THE FORECOURT",
    text: "A recognisable canopy and clear approach define the first moment of the stop.",
    image: "/images/editorial/station-at-dusk.webp",
  },
  {
    title: "Choose.",
    label: "FOUR FUEL OPTIONS",
    text: "Petrol, diesel, CNG and Auto LPG come together in one coherent range.",
    image: "/images/editorial/dispenser-architecture.webp",
  },
  {
    title: "Continue.",
    label: "BACK TO THE ROAD",
    text: "A straightforward station concept keeps the focus on the journey ahead.",
    image: "/images/editorial/distribution-truck.webp",
  },
];

const journeyPath = "M20 18 C20 72 8 105 20 144 C32 183 20 224 20 270";

export function Journey() {
  const [active, setActive] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const currentRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    const progressPath = progressPathRef.current;

    if (!section || !progressPath) return;

    gsap.registerPlugin(ScrollTrigger);

    const length = progressPath.getTotalLength();

    gsap.set(progressPath, {
      strokeDasharray: length,
      strokeDashoffset: length,
    });

    const updateActive = (index: number) => {
      if (index === currentRef.current) return;

      currentRef.current = index;
      setActive(index);
    };

    const updateProgress = (progress: number) => {
      const normalized = Math.min(1, Math.max(0, progress * 1.5));

      gsap.set(progressPath, {
        strokeDashoffset: length * (1 - normalized),
      });
    };

    const media = gsap.matchMedia();

    media.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const trigger = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          invalidateOnRefresh: true,

          onUpdate: (self) => {
            const index = Math.min(
              stages.length - 1,
              Math.floor(self.progress * stages.length),
            );

            updateActive(index);
            updateProgress(self.progress);
          },

          onRefresh: (self) => {
            const index = Math.min(
              stages.length - 1,
              Math.floor(self.progress * stages.length),
            );

            updateActive(index);
            updateProgress(self.progress);
          },
        });

        return () => trigger.kill();
      },
    );

    return () => {
      media.revert();
      gsap.killTweensOf(progressPath);
    };
  }, []);

  const select = (index: number) => {
    currentRef.current = index;
    setActive(index);

    const progressPath = progressPathRef.current;

    if (progressPath) {
      const length = progressPath.getTotalLength();

      gsap.to(progressPath, {
        strokeDashoffset: length * (1 - index / (stages.length - 1)),
        duration: 0.65,
        ease: "power3.inOut",
        overwrite: true,
      });
    }

    const section = sectionRef.current;

    if (!section || !window.matchMedia("(min-width: 768px)").matches) {
      return;
    }

    const sectionTop = window.scrollY + section.getBoundingClientRect().top;

    const distance = Math.max(0, section.offsetHeight - window.innerHeight);

    const target = sectionTop + distance * ((index + 0.5) / stages.length);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: target,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-surface md:h-[260svh]"
    >
      <div className="relative flex min-h-[650px] items-center overflow-hidden py-24 md:sticky md:top-0 md:h-svh">
        <div className="absolute inset-0">
          {stages.map((stage, index) => (
            <Image
              key={stage.title}
              src={stage.image}
              alt=""
              fill
              sizes="100vw"
              className={`object-cover transition-opacity duration-1000 ease-in-out ${
                active === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/25" />

        <div className="site-container relative z-10">
          <span className={eyebrow}>The stop / from approach to departure</span>

          <div className="mt-16 flex items-center gap-10 sm:gap-20">
            <div className="relative flex h-72 w-10 shrink-0 flex-col items-center justify-between">
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                viewBox="0 0 40 288"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d={journeyPath}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="text-white/30"
                />

                <path
                  ref={progressPathRef}
                  d={journeyPath}
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="text-primary"
                />
              </svg>

              {stages.map((stage, index) => (
                <button
                  key={stage.title}
                  type="button"
                  onClick={() => select(index)}
                  aria-label={`Show ${stage.title}`}
                  aria-pressed={active === index}
                  className={`relative z-10 grid size-9 shrink-0 place-items-center rounded-full border text-xs font-bold transition-[background-color,border-color,color,box-shadow,transform] duration-500 ease-out hover:scale-110 ${
                    active === index
                      ? "scale-110 border-primary bg-primary text-background shadow-[0_0_20px_rgba(242,140,40,0.3)]"
                      : "border-foreground/60 bg-background text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>

            <div key={active} className="max-w-2xl min-w-0">
              <span className={eyebrow}>
                0{active + 1} / 03 — {stages[active].label}
              </span>

              <h2 className="my-5 font-heading text-[clamp(3.5rem,9vw,9rem)] font-semibold leading-none tracking-[-.07em]">
                {stages[active].title}
              </h2>

              <p className="max-w-md text-lead leading-relaxed">
                {stages[active].text}
              </p>
            </div>
          </div>

          <div className="mt-16 border-t border-foreground/40 pt-5 text-xs uppercase tracking-widest">
            Explore the journey
            <span className="float-right">0{active + 1} / 03</span>
          </div>
        </div>
      </div>
    </section>
  );
}
