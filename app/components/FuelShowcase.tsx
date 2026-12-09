"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { eyebrow, textLink } from "./ui";

const fuels = [
  {
    id: "petrol",
    name: "Petrol",
    line: "The everyday drive",
    image: "/images/1.png",
    detail: "A familiar choice for the journeys that fill every day.",
  },
  {
    id: "diesel",
    name: "Diesel",
    line: "The longer haul",
    image: "/images/2.png",
    detail: "A fuel option for journeys that demand more distance and utility.",
  },
  {
    id: "cng",
    name: "CNG",
    line: "Another route",
    image: "/images/3.png",
    detail: "A distinct fuel choice within the JS Fuel station range.",
  },
  {
    id: "lpg",
    name: "Auto LPG",
    line: "More choice",
    image: "/images/4.png",
    detail: "Another way to choose the fuel that fits your journey.",
  },
];

export function FuelShowcase() {
  const [active, setActive] = useState(0);

  const wrapRef = useRef<HTMLDivElement>(null);

  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeRef = useRef(0);

  const animationRef = useRef<gsap.core.Timeline | null>(null);

  const scrollTweenRef = useRef<gsap.core.Tween | null>(null);

  const autoScrollingRef = useRef(false);

  const changeFuel = useCallback((index: number) => {
    if (index < 0 || index >= fuels.length || index === activeRef.current) {
      return;
    }

    const previous = activeRef.current;

    activeRef.current = index;
    setActive(index);

    const outgoingImage = imageRefs.current[previous];
    const incomingImage = imageRefs.current[index];

    const outgoingContent = contentRefs.current[previous];
    const incomingContent = contentRefs.current[index];

    if (
      !outgoingImage ||
      !incomingImage ||
      !outgoingContent ||
      !incomingContent
    ) {
      return;
    }

    animationRef.current?.kill();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const inactiveImages = imageRefs.current.filter(
      (element, i) => element && i !== previous && i !== index,
    );

    const inactiveContent = contentRefs.current.filter(
      (element, i) => element && i !== previous && i !== index,
    );

    gsap.set(inactiveImages, {
      autoAlpha: 0,
      xPercent: 0,
      scale: 1,
      zIndex: 0,
    });

    gsap.set(inactiveContent, {
      autoAlpha: 0,
      y: 0,
    });

    if (reducedMotion) {
      gsap.set(outgoingImage, {
        autoAlpha: 0,
        xPercent: 0,
        scale: 1,
        zIndex: 0,
      });

      gsap.set(incomingImage, {
        autoAlpha: 1,
        xPercent: 0,
        scale: 1,
        zIndex: 1,
      });

      gsap.set(outgoingContent, {
        autoAlpha: 0,
        y: 0,
      });

      gsap.set(incomingContent, {
        autoAlpha: 1,
        y: 0,
      });

      gsap.set(incomingContent.querySelectorAll("[data-reveal]"), {
        clearProps: "opacity,visibility,transform",
      });

      return;
    }

    const direction = index > previous ? 1 : -1;

    const incomingElements = incomingContent.querySelectorAll("[data-reveal]");

    gsap.set(outgoingImage, {
      zIndex: 2,
    });

    gsap.set(incomingImage, {
      autoAlpha: 0,
      xPercent: direction * 7,
      scale: 1.075,
      zIndex: 3,
    });

    gsap.set(incomingContent, {
      autoAlpha: 1,
      y: 0,
    });

    gsap.set(incomingElements, {
      autoAlpha: 0,
      y: 26,
    });

    const timeline = gsap.timeline({
      defaults: {
        overwrite: "auto",
      },
      onComplete: () => {
        gsap.set(outgoingImage, {
          autoAlpha: 0,
          xPercent: 0,
          scale: 1,
          zIndex: 0,
        });

        gsap.set(incomingImage, {
          autoAlpha: 1,
          xPercent: 0,
          scale: 1,
          zIndex: 1,
        });

        gsap.set(outgoingContent, {
          autoAlpha: 0,
          y: 0,
        });

        gsap.set(incomingContent, {
          autoAlpha: 1,
          y: 0,
        });

        gsap.set(incomingElements, {
          clearProps: "opacity,visibility,transform",
        });

        animationRef.current = null;
      },
    });

    timeline
      .to(
        outgoingImage,
        {
          autoAlpha: 0,
          scale: 1.035,
          xPercent: direction * -5,
          duration: 1,
          ease: "power2.inOut",
        },
        0,
      )
      .to(
        incomingImage,
        {
          autoAlpha: 1,
          scale: 1,
          xPercent: 0,
          duration: 1.15,
          ease: "power3.out",
        },
        0.06,
      )
      .to(
        outgoingContent,
        {
          autoAlpha: 0,
          y: -20,
          duration: 0.38,
          ease: "power2.in",
        },
        0,
      )
      .to(
        incomingElements,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.075,
          ease: "power3.out",
        },
        0.22,
      );

    animationRef.current = timeline;
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    imageRefs.current.forEach((element, index) => {
      if (!element) return;

      gsap.set(element, {
        autoAlpha: index === activeRef.current ? 1 : 0,
        xPercent: 0,
        scale: 1,
        zIndex: index === activeRef.current ? 1 : 0,
      });
    });

    contentRefs.current.forEach((element, index) => {
      if (!element) return;

      gsap.set(element, {
        autoAlpha: index === activeRef.current ? 1 : 0,
        y: 0,
      });
    });

    const media = gsap.matchMedia();

    media.add("(min-width: 1024px)", () => {
      if (!wrapRef.current) return;

      const updateFromScroll = (progress: number) => {
        if (autoScrollingRef.current) return;

        const index = Math.min(
          fuels.length - 1,
          Math.floor(progress * fuels.length),
        );

        changeFuel(index);
      };

      const trigger = ScrollTrigger.create({
        trigger: wrapRef.current,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,

        onUpdate: (self) => {
          updateFromScroll(self.progress);
        },

        onRefresh: (self) => {
          updateFromScroll(self.progress);
        },
      });

      return () => {
        trigger.kill();
      };
    });

    return () => {
      media.revert();

      animationRef.current?.kill();
      scrollTweenRef.current?.kill();

      animationRef.current = null;
      scrollTweenRef.current = null;
      autoScrollingRef.current = false;
    };
  }, [changeFuel]);

  const selectFuel = (index: number) => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    if (isDesktop && wrapRef.current) {
      scrollTweenRef.current?.kill();

      autoScrollingRef.current = true;
    }

    changeFuel(index);

    if (!isDesktop || !wrapRef.current) return;

    const section = wrapRef.current;

    const sectionTop = window.scrollY + section.getBoundingClientRect().top;

    const scrollDistance = Math.max(
      0,
      section.offsetHeight - window.innerHeight,
    );

    const target = sectionTop + scrollDistance * ((index + 0.5) / fuels.length);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    scrollTweenRef.current = gsap.to(window, {
      scrollTo: {
        y: target,
        autoKill: true,
      },
      duration: reducedMotion ? 0 : 1.2,
      ease: "power3.inOut",
      overwrite: "auto",

      onComplete: () => {
        autoScrollingRef.current = false;
        scrollTweenRef.current = null;
      },

      onInterrupt: () => {
        autoScrollingRef.current = false;
        scrollTweenRef.current = null;
      },
    });
  };

  return (
    <section ref={wrapRef} className="relative min-w-0 lg:h-[400svh]">
      <div className="relative lg:sticky lg:top-0 lg:flex lg:min-h-svh lg:flex-col lg:justify-center">
        <div className="site-container w-full py-12 lg:py-10">
          <div className="mb-8 flex items-center justify-between border-t border-border pt-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em]">
              The Fuel Range
            </span>

            <span className="font-heading text-sm font-semibold tabular-nums text-primary">
              0{active + 1}
              <span className="mx-2 text-muted-foreground">/</span>
              04
            </span>
          </div>

          <div className="grid min-w-0 items-stretch gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
            <div className="group relative h-[420px] min-w-0 overflow-hidden bg-[#171c20] sm:h-[520px] lg:h-[min(70svh,680px)]">
              {fuels.map((fuel, index) => (
                <div
                  key={fuel.id}
                  ref={(element) => {
                    imageRefs.current[index] = element;
                  }}
                  aria-hidden={active !== index}
                  className={`absolute inset-0 will-change-transform ${
                    index === 0 ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={fuel.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="scale-110 object-cover opacity-25 blur-2xl"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-0 bg-black/10" />

                  <div className="absolute inset-0">
                    <Image
                      src={fuel.image}
                      alt={`${fuel.name} dispenser`}
                      fill
                      priority={index === 0}
                      loading={index === 0 ? "eager" : undefined}
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}

              <div className="pointer-events-none absolute bottom-5 left-5 z-10 flex items-center gap-3 sm:bottom-7 sm:left-7">
                <span className="h-[2px] w-8 bg-primary" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white drop-shadow-md">
                  JS Fuel Collection
                </span>
              </div>

              <div className="pointer-events-none absolute right-5 top-5 z-10 rounded-full border border-white/25 bg-black/20 px-3 py-2 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur-md">
                Fuel 0{active + 1}
              </div>
            </div>

            <div className="flex min-w-0 flex-col justify-between">
              <div>
                <span className={eyebrow}>Choose your energy</span>

                <div className="relative grid min-h-[290px] py-8 sm:min-h-[310px]">
                  {fuels.map((fuel, index) => (
                    <div
                      key={fuel.id}
                      ref={(element) => {
                        contentRefs.current[index] = element;
                      }}
                      id={`fuel-panel-${fuel.id}`}
                      role="tabpanel"
                      aria-labelledby={`fuel-tab-${fuel.id}`}
                      aria-hidden={active !== index}
                      className={`col-start-1 row-start-1 flex min-w-0 flex-col items-start justify-start ${
                        active !== index
                          ? "pointer-events-none opacity-0"
                          : "opacity-100"
                      }`}
                    >
                      <span
                        data-reveal
                        className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
                      >
                        0{index + 1} / Four choices
                      </span>

                      <h3
                        data-reveal
                        className="mt-4 break-words font-heading text-[clamp(3.5rem,6vw,7rem)] font-semibold leading-[1.05] tracking-[-0.06em]"
                      >
                        {fuel.name}
                      </h3>

                      <p
                        data-reveal
                        className="my-7 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base"
                      >
                        {fuel.detail}
                      </p>

                      <div data-reveal>
                        <Link
                          href={`/fuels#${fuel.id}`}
                          tabIndex={active === index ? 0 : -1}
                          className={textLink}
                        >
                          Explore {fuel.name} ↗
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Fuel types"
                className="grid grid-cols-2 border-t border-border"
              >
                {fuels.map((fuel, index) => {
                  const isActive = active === index;

                  return (
                    <button
                      key={fuel.id}
                      id={`fuel-tab-${fuel.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`fuel-panel-${fuel.id}`}
                      onClick={() => selectFuel(index)}
                      className={`group relative min-w-0 overflow-hidden border-b border-border px-3 py-5 text-left outline-offset-[-2px] transition-colors duration-500 ease-out hover:text-primary focus-visible:outline-2 focus-visible:outline-primary sm:px-5 ${
                        isActive ? "text-primary" : "text-foreground"
                      }`}
                    >
                      <span
                        className={`absolute inset-0 origin-left bg-primary/[0.045] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />

                      <span
                        className={`absolute bottom-0 left-0 h-[2px] bg-primary transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />

                      <span className="relative z-10 block">
                        <span className="mr-3 text-xs text-muted-foreground">
                          0{index + 1}
                        </span>

                        <span className="font-heading text-base font-semibold sm:text-lg">
                          {fuel.name}
                        </span>
                      </span>

                      <small className="relative z-10 mt-2 block pl-6 text-[0.7rem] leading-relaxed text-muted-foreground">
                        {fuel.line}
                      </small>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 h-[2px] w-full overflow-hidden bg-border">
            <div
              className="h-full bg-primary transition-[width] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: `${((active + 1) / fuels.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
