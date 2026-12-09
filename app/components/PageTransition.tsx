"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  startTransition,
  useCallback,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import gsap from "gsap";

type TransitionPhase = "idle" | "covering" | "waiting" | "revealing";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const pageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const frameRef = useRef<number | null>(null);

  const phaseRef = useRef<TransitionPhase>("idle");
  const currentPathRef = useRef(pathname);

  const isReducedMotion = useCallback(() => {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const stopAnimation = useCallback(() => {
    timelineRef.current?.kill();
    timelineRef.current = null;

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    const elements = [pageRef.current, curtainRef.current].filter(Boolean);

    gsap.killTweensOf(elements);
  }, []);

  const revealPage = useCallback(() => {
    const page = pageRef.current;
    const curtain = curtainRef.current;
    const overlay = overlayRef.current;

    if (!page || !curtain || !overlay) {
      phaseRef.current = "idle";
      return;
    }

    stopAnimation();

    phaseRef.current = "revealing";

    const reduced = isReducedMotion();

    gsap.set(overlay, {
      pointerEvents: "auto",
    });

    timelineRef.current = gsap.timeline({
      defaults: {
        overwrite: "auto",
      },
      onComplete: () => {
        gsap.set(curtain, {
          xPercent: -100,
        });

        gsap.set(page, {
          clearProps: "transform,opacity",
        });

        gsap.set(overlay, {
          pointerEvents: "none",
        });

        phaseRef.current = "idle";
        timelineRef.current = null;
      },
    });

    timelineRef.current
      .fromTo(
        curtain,
        {
          xPercent: 0,
        },
        {
          xPercent: -100,
          duration: reduced ? 0 : 0.9,
          ease: "power4.inOut",
        },
        0,
      )
      .fromTo(
        page,
        {
          x: reduced ? 0 : 65,
          scale: reduced ? 1 : 1.025,
          opacity: reduced ? 1 : 0.65,
        },
        {
          x: 0,
          scale: 1,
          opacity: 1,
          duration: reduced ? 0 : 1,
          ease: "power3.out",
        },
        reduced ? 0 : 0.12,
      );
  }, [isReducedMotion, stopAnimation]);

  const navigateTo = useCallback(
    (url: string) => {
      const page = pageRef.current;
      const curtain = curtainRef.current;
      const overlay = overlayRef.current;

      if (!page || !curtain || !overlay) {
        startTransition(() => {
          router.push(url);
        });
        return;
      }

      if (phaseRef.current !== "idle") return;

      stopAnimation();

      phaseRef.current = "covering";

      const reduced = isReducedMotion();

      gsap.set(overlay, {
        pointerEvents: "auto",
      });

      gsap.set(curtain, {
        visibility: "visible",
      });

      timelineRef.current = gsap.timeline({
        defaults: {
          overwrite: "auto",
        },
        onComplete: () => {
          phaseRef.current = "waiting";

          startTransition(() => {
            router.push(url);
          });
        },
      });

      timelineRef.current
        .fromTo(
          curtain,
          {
            xPercent: -100,
          },
          {
            xPercent: 0,
            duration: reduced ? 0 : 0.9,
            ease: "power4.inOut",
          },
          0,
        )
        .to(
          page,
          {
            x: reduced ? 0 : -55,
            scale: reduced ? 1 : 0.985,
            opacity: reduced ? 1 : 0.55,
            duration: reduced ? 0 : 0.75,
            ease: "power3.inOut",
          },
          0,
        );
    },
    [router, isReducedMotion, stopAnimation],
  );

  useEffect(() => {
    const curtain = curtainRef.current;
    const overlay = overlayRef.current;

    if (!curtain || !overlay) return;

    gsap.set(curtain, {
      xPercent: -100,
      visibility: "visible",
    });

    gsap.set(overlay, {
      pointerEvents: "none",
    });
  }, []);

  useEffect(() => {
    if (pathname === currentPathRef.current) return;

    currentPathRef.current = pathname;

    if (phaseRef.current === "idle") {
      const page = pageRef.current;

      if (!page) return;

      const reduced = isReducedMotion();

      gsap.fromTo(
        page,
        {
          x: reduced ? 0 : 35,
          opacity: reduced ? 1 : 0.7,
        },
        {
          x: 0,
          opacity: 1,
          duration: reduced ? 0 : 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          overwrite: "auto",
        },
      );

      return;
    }

    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      revealPage();
    });
  }, [pathname, revealPage, isReducedMotion]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) return;

      const anchor = target.closest<HTMLAnchorElement>("a[href]");

      if (!anchor) return;

      if (
        anchor.hasAttribute("download") ||
        anchor.hasAttribute("data-no-page-transition") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      let destination: URL;

      try {
        destination = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (
        destination.origin !== window.location.origin ||
        destination.pathname === window.location.pathname
      ) {
        return;
      }

      event.preventDefault();

      if (phaseRef.current !== "idle") return;

      const url = destination.pathname + destination.search + destination.hash;

      navigateTo(url);
    };

    const handlePopState = () => {
      if (window.location.pathname === currentPathRef.current) {
        return;
      }

      const curtain = curtainRef.current;
      const overlay = overlayRef.current;
      const page = pageRef.current;

      if (!curtain || !overlay || !page) return;

      stopAnimation();

      phaseRef.current = "waiting";

      gsap.set(overlay, {
        pointerEvents: "auto",
      });

      gsap.set(curtain, {
        xPercent: 0,
        visibility: "visible",
      });

      gsap.set(page, {
        x: -30,
        opacity: 0.65,
      });
    };

    document.addEventListener("click", handleClick, true);

    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick, true);

      window.removeEventListener("popstate", handlePopState);
    };
  }, [navigateTo, stopAnimation]);

  useEffect(() => {
    return () => {
      stopAnimation();
    };
  }, [stopAnimation]);

  return (
    <>
      <div
        ref={pageRef}
        className="relative min-h-screen w-full will-change-transform"
      >
        {children}
      </div>

      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
      >
        <div
          ref={curtainRef}
          className="absolute inset-0 invisible overflow-hidden bg-[#252b32] will-change-transform"
        >
          <div className="absolute inset-y-0 right-0 w-[5px] bg-primary shadow-[0_0_35px_rgba(242,140,40,0.35)] sm:w-[8px]" />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-black/20" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[45vw] w-[45vw] max-w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.035]" />

          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30vw] w-[30vw] max-w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.025]" />
        </div>
      </div>
    </>
  );
}
