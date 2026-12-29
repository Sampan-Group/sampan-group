"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FiArrowRight, FiArrowUpRight, FiPause, FiPlay } from "react-icons/fi";
import SampanMetroSquareBrochureModal from "./SampanMetroSquareBrochureModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const NIGHT_IMAGE = "/images/our-divisions/sampan-metro-square/hero-night.webp";
const DAYLIGHT_IMAGE = "/images/our-divisions/sampan-metro-square/hero-daylight.webp";
const GOLDEN_HOUR_IMAGE = "/images/our-divisions/sampan-metro-square/hero-golden-hour.webp";
const BLUE_HOUR_IMAGE = "/images/our-divisions/sampan-metro-square/hero-blue-hour.webp";

// Plot boundary, foundation podium & surrounding road lines (1922x818 coordinate space)
const FOUNDATION_AND_ROADS_PATHS = [
  // Plot boundary & podium footprint
  "M 720 664 L 1068 708 L 1164 646 L 1152 572 L 806 554 Z",
  "M 806 604 L 1072 640 L 1138 594",
  "M 806 642 L 1072 678 L 1138 626",
  "M 806 604 L 806 648",
  "M 1072 640 L 1072 686",
  "M 1138 594 L 1138 634",
  // Surrounding left and right roads
  "M 412 818 L 802 396",
  "M 484 818 L 802 444",
  "M 1228 818 L 1252 382",
  "M 1344 818 L 1282 382",
];

// Vertical structural columns (drawn with floor-by-floor rise)
const COLUMN_PATHS = [
  "M 806 604 L 806 276",
  "M 874 612 L 874 268",
  "M 910 617 L 910 263",
  "M 952 623 L 952 258",
  "M 1012 631 L 1012 252",
  "M 1072 640 L 1072 246",
  "M 1106 616 L 1106 254",
  "M 1138 594 L 1138 262",
];

// 12 residential floors ordered bottom-to-top for staggered floor-by-floor reveal
const FLOOR_SLAB_PATHS = Array.from({ length: 12 }, (_, idx) => {
  const t = idx / 11;
  const yLeft = 582 - t * 290;
  const yCenter = 616 - t * 348;
  const yRight = 572 - t * 296;
  return `M 806 ${yLeft.toFixed(1)} L 1072 ${yCenter.toFixed(1)} L 1138 ${yRight.toFixed(1)}`;
});

// Rooftop parapet & pool deck wireframe
const ROOFTOP_PATHS = [
  "M 806 276 L 948 242 L 1138 262 L 1072 246 Z",
  "M 862 266 L 966 252 L 1036 260 L 930 274 Z",
  "M 988 248 L 988 228 L 1032 232 L 1032 252",
];

export default function SampanMetroSquareHero() {
  const heroRef = useRef<HTMLElement>(null);
  const introTlRef = useRef<gsap.core.Timeline | null>(null);
  const loopTlRef = useRef<gsap.core.Timeline | null>(null);
  const userPausedRef = useRef(false);

  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReducedMotion(reduced);

    if (reduced) return;

    // Decode subsequent time-of-day images ahead of transitions
    [DAYLIGHT_IMAGE, GOLDEN_HOUR_IMAGE, BLUE_HOUR_IMAGE].forEach((src) => {
      const img = new window.Image();
      img.src = src;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {});
      }
    });
  }, []);

  // Pause animations when hero leaves viewport
  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          introTlRef.current?.pause();
          loopTlRef.current?.pause();
        } else if (!userPausedRef.current) {
          if (introTlRef.current && introTlRef.current.progress() < 1) {
            introTlRef.current.play();
          } else {
            loopTlRef.current?.play();
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useGSAP(
    () => {
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced) {
        gsap.set(".ms-layer-golden", { opacity: 1 });
        gsap.set(".ms-hero-text", { opacity: 1, y: 0 });
        return;
      }

      const isMobile =
        typeof window !== "undefined" &&
        window.matchMedia("(max-width: 767px)").matches;

      // Repeating time-of-day loop (starts after initial reveal at 4.5s)
      // 4.5–7s Night | 7–10s Daylight | 10–13s Golden Hour | 13–16s Blue Hour | 16–19s Night
      const loopTl = gsap.timeline({ paused: true, repeat: -1 });
      loopTl
        .to({}, { duration: 2.5 }) // 4.5–7s: hold Night
        .to(".ms-layer-daylight", { opacity: 1, duration: 3, ease: "sine.inOut" }) // 7–10s: -> Daylight
        .to(".ms-layer-golden", { opacity: 1, duration: 3, ease: "sine.inOut" }) // 10–13s: -> Golden Hour
        .to(".ms-layer-blue", { opacity: 1, duration: 3, ease: "sine.inOut" }) // 13–16s: -> Blue Hour
        .to(
          [".ms-layer-daylight", ".ms-layer-golden", ".ms-layer-blue"],
          { opacity: 0, duration: 3, ease: "sine.inOut" } // 16–19s: -> back to Night
        );
      loopTlRef.current = loopTl;

      if (isMobile) {
        // Simpler crossfade animation on mobile
        const mobileIntro = gsap.timeline({
          onComplete: () => {
            if (!userPausedRef.current) loopTl.play(0);
          },
        });
        mobileIntro
          .set(".ms-wireframe-svg", { opacity: 0 })
          .to(".ms-layer-night", { opacity: 1, duration: 1.2, ease: "power2.out" }, 0.2)
          .fromTo(
            ".ms-eyebrow",
            { opacity: 0 },
            { opacity: 1, duration: 0.5, ease: "power2.out" },
            0.6
          )
          .fromTo(
            ".ms-heading-line",
            { y: "100%", opacity: 0 },
            { y: "0%", opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" },
            0.7
          )
          .fromTo(
            [".ms-tagline", ".ms-desc", ".ms-cta"],
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" },
            0.9
          );
        introTlRef.current = mobileIntro;
        return;
      }

      // Desktop: Prepare SVG stroke-dasharray / stroke-dashoffset
      const preparePaths = (selector: string) => {
        const paths =
          heroRef.current?.querySelectorAll<SVGPathElement>(selector) || [];
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
        });
      };

      preparePaths(".ms-wf-foundation");
      preparePaths(".ms-wf-column");
      preparePaths(".ms-wf-floor");
      preparePaths(".ms-wf-roof");

      const introTl = gsap.timeline({
        onComplete: () => {
          if (!userPausedRef.current) loopTl.play(0);
        },
      });

      // 0–0.5s: Pure black background
      // 0.5–1.5s: Plot boundary, foundation & surrounding roads reveal
      introTl.to(
        ".ms-wf-foundation",
        {
          strokeDashoffset: 0,
          duration: 1.0,
          stagger: 0.07,
          ease: "power2.inOut",
        },
        0.5
      );

      // 1.5–3.0s: Staggered floor-by-floor wireframe reveal (ground to rooftop)
      introTl.to(
        ".ms-wf-column",
        {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.05,
          ease: "power2.inOut",
        },
        1.5
      );
      introTl.to(
        ".ms-wf-floor",
        {
          strokeDashoffset: 0,
          duration: 0.9,
          stagger: 0.05,
          ease: "power2.out",
        },
        1.65
      );
      introTl.to(
        ".ms-wf-roof",
        {
          strokeDashoffset: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
        },
        2.5
      );

      // 3.0–4.0s: Photorealistic Night transformation
      introTl.to(
        ".ms-layer-night",
        {
          opacity: 1,
          duration: 1.0,
          ease: "power2.inOut",
        },
        3.0
      );
      introTl.to(
        ".ms-wireframe-svg",
        {
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
        },
        3.15
      );

      // 3.5–4.5s: Location, heading, tagline, description & CTAs reveal
      introTl.fromTo(
        ".ms-eyebrow",
        { opacity: 0 },
        { opacity: 1, duration: 0.5, ease: "power2.out" },
        3.5
      );
      introTl.fromTo(
        ".ms-heading-line",
        { y: "100%", opacity: 0 },
        { y: "0%", opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" },
        3.6
      );
      introTl.fromTo(
        ".ms-tagline",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        3.85
      );
      introTl.fromTo(
        ".ms-desc",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        3.95
      );
      introTl.fromTo(
        ".ms-cta",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
        4.05
      );

      introTlRef.current = introTl;

      return () => {
        introTl.kill();
        loopTl.kill();
      };
    },
    { scope: heroRef }
  );

  const togglePause = () => {
    const nextPaused = !isPaused;
    userPausedRef.current = nextPaused;
    setIsPaused(nextPaused);

    if (nextPaused) {
      introTlRef.current?.pause();
      loopTlRef.current?.pause();
    } else {
      if (introTlRef.current && introTlRef.current.progress() < 1) {
        introTlRef.current.play();
      } else {
        loopTlRef.current?.play();
      }
    }
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative h-[100svh] min-h-[620px] w-full flex items-center overflow-hidden bg-black text-white"
    >
      {/* Layered Full-Width Stationary Architectural Frames */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none bg-black">
        {/* Vector Architectural Wireframe (0.5–4.0s) */}
        <svg
          viewBox="0 0 1922 818"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="ms-wireframe-svg absolute inset-0 w-full h-full"
        >
          <g fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
            {FOUNDATION_AND_ROADS_PATHS.map((d, i) => (
              <path
                key={`wf-f-${i}`}
                d={d}
                strokeWidth="1.35"
                strokeOpacity="0.65"
                className="ms-wf-foundation"
              />
            ))}
            {COLUMN_PATHS.map((d, i) => (
              <path
                key={`wf-c-${i}`}
                d={d}
                strokeWidth="1.4"
                strokeOpacity="0.85"
                className="ms-wf-column"
              />
            ))}
            {FLOOR_SLAB_PATHS.map((d, i) => (
              <path
                key={`wf-s-${i}`}
                d={d}
                strokeWidth="1.15"
                strokeOpacity="0.78"
                className="ms-wf-floor"
              />
            ))}
            {ROOFTOP_PATHS.map((d, i) => (
              <path
                key={`wf-r-${i}`}
                d={d}
                strokeWidth="1.4"
                strokeOpacity="0.9"
                className="ms-wf-roof"
              />
            ))}
          </g>
        </svg>

        {/* Photorealistic Night Layer */}
        <img
          src={NIGHT_IMAGE}
          alt="Sampan Metro Square architectural night view"
          sizes="100vw"
          fetchPriority={prefersReducedMotion ? "auto" : "high"}
          loading="eager"
          className="ms-layer-night opacity-0 absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Daylight Layer */}
        <img
          src={DAYLIGHT_IMAGE}
          alt="Sampan Metro Square in daylight"
          sizes="100vw"
          loading="lazy"
          aria-hidden="true"
          className="ms-layer-daylight opacity-0 absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Golden Hour Layer (static fallback for reduced-motion users) */}
        <img
          src={GOLDEN_HOUR_IMAGE}
          alt="Sampan Metro Square at golden hour"
          sizes="100vw"
          fetchPriority={prefersReducedMotion ? "high" : "auto"}
          loading={prefersReducedMotion ? "eager" : "lazy"}
          aria-hidden={!prefersReducedMotion}
          className="ms-layer-golden opacity-0 absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Blue Hour Layer */}
        <img
          src={BLUE_HOUR_IMAGE}
          alt="Sampan Metro Square at blue hour"
          sizes="100vw"
          loading="lazy"
          aria-hidden="true"
          className="ms-layer-blue opacity-0 absolute inset-0 w-full h-full object-cover object-center"
        />
      </div>

      {/* Consistent Subtle Evergreen-Tinted Directional Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(6, 28, 20, 0.80) 0%, rgba(6, 28, 20, 0.45) 36%, rgba(6, 28, 20, 0.12) 68%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 z-10 pointer-events-none bg-gradient-to-t from-[#061C14]/55 via-[#061C14]/15 to-transparent"
      />

      {/* Left-Aligned, Vertically Centred Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-[620px]">
          <p className="ms-hero-text ms-eyebrow font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#A5D8BA]">
            ASHULIA MODEL TOWN, DHAKA
          </p>

          <h1 className="mt-4 text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <span className="ms-hero-text ms-heading-line block">Sampan</span>
            </span>
            <span className="block overflow-hidden pb-2 -mb-2 mt-0.5">
              <span className="ms-hero-text ms-heading-line block">Metro Square</span>
            </span>
          </h1>

          <p className="ms-hero-text ms-tagline mt-4 text-lg sm:text-xl font-medium text-[#A5D8BA] drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
            A Better Place to Call Home.
          </p>

          <p className="ms-hero-text ms-desc mt-3 text-[clamp(1rem,1.2vw,1.2rem)] text-white/90 leading-relaxed font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
            Thoughtfully planned residences in Ashulia Model Town, Dhaka.
          </p>

          <div className="ms-hero-text ms-cta mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo("site-visit")}
              style={{ backgroundColor: "#006341" }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:brightness-90 cursor-pointer"
            >
              <span>Book a Site Visit</span>
              <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => setIsBrochureOpen(true)}
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-[#061C14]/60 hover:bg-white/10 hover:border-white/60 text-white text-sm font-semibold px-7 py-4 backdrop-blur-md transition-colors cursor-pointer"
            >
              <span>Download Brochure</span>
              <FiArrowUpRight className="text-base text-[#A5D8BA]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("blueprint")}
              className="group inline-flex items-center gap-2 py-2 pl-2 text-sm font-semibold text-white/90 hover:text-[#A5D8BA] transition-colors cursor-pointer"
            >
              <span className="underline underline-offset-4 decoration-white/40 group-hover:decoration-[#A5D8BA]">
                Explore Project
              </span>
              <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-Right Architectural Visualisation Caption & Discreet Pause Control */}
      <div className="absolute right-20 sm:right-24 bottom-6 z-20 flex items-center gap-3">
        {!prefersReducedMotion && (
          <button
            type="button"
            onClick={togglePause}
            aria-label={isPaused ? "Play time-of-day animation" : "Pause time-of-day animation"}
            title={isPaused ? "Play animation" : "Pause animation"}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white/85 backdrop-blur-sm transition-colors hover:bg-black/55 hover:text-white cursor-pointer"
          >
            {isPaused ? (
              <FiPlay className="text-[11px] ml-0.5" aria-hidden="true" />
            ) : (
              <FiPause className="text-[11px]" aria-hidden="true" />
            )}
          </button>
        )}
        <p className="pointer-events-none font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/80 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
          Architectural Visualisation
        </p>
      </div>

      <SampanMetroSquareBrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />
    </section>
  );
}
