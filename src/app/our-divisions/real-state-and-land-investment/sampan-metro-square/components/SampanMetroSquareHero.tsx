"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiArrowRight } from "react-icons/fi";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const HERO_IMAGE =
  "/images/our-divisions/sampan-metro-square/Golden-Hour_Luxury_Tower_Overlookingd_Green_Cityscape.png";

export default function SampanMetroSquareHero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) return;

      // Subtle Ken Burns zoom: scale 1 -> 1.04 over 25s
      gsap.fromTo(
        ".ms-hero-bg",
        { scale: 1 },
        {
          scale: 1.04,
          duration: 25,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        }
      );

      // Eyebrow subtle fade-in
      gsap.fromTo(
        ".ms-eyebrow",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        }
      );

      // Heading line-by-line upward reveal
      gsap.fromTo(
        ".ms-heading-line",
        { y: "100%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          delay: 0.1,
          ease: "power3.out",
        }
      );

      // Description gentle fade-in
      gsap.fromTo(
        ".ms-desc",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.7,
          delay: 0.3,
          ease: "power2.out",
        }
      );

      // Button subtle fade-in
      gsap.fromTo(
        ".ms-cta",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.7,
          delay: 0.45,
          ease: "power2.out",
        }
      );
    },
    { scope: heroRef }
  );

  const scrollTo = (id: string) => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative h-[100svh] min-h-[620px] w-full flex items-center overflow-hidden bg-[#051A13] text-white"
    >
      {/* Full-Width Edge-to-Edge Site-Inspired Aerial Render */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        <img
          src={HERO_IMAGE}
          alt="Sampan Metro Square aerial architectural render"
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
          className="ms-hero-bg w-full h-full object-cover object-center"
        />
      </div>

      {/* Softer Evergreen-Tinted Directional Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(6, 28, 20, 0.82) 0%, rgba(6, 28, 20, 0.48) 35%, rgba(6, 28, 20, 0.12) 65%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 z-10 pointer-events-none bg-gradient-to-t from-[#061C14]/50 via-[#061C14]/15 to-transparent"
      />

      {/* Left-Aligned, Vertically Centred Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-[640px]">
          {/* Eyebrow (Switched with Heading per preference) */}
          <p className="ms-eyebrow font-mono text-sm md:text-base font-semibold uppercase tracking-[0.18em] text-[#A5D8BA]">
            A Better Place to Call Home.
          </p>

          {/* Main H1 Heading */}
          <h1 className="mt-4 text-[clamp(2.8rem,5vw,5rem)] font-normal leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            <span className="block overflow-hidden pb-1.5 -mb-1.5">
              <span className="ms-heading-line block">Sampan</span>
            </span>
            <span className="block overflow-hidden pb-2 -mb-2 mt-0.5">
              <span className="ms-heading-line block">Metro Square</span>
            </span>
          </h1>

          {/* One Short Sentence Description */}
          <p className="ms-desc mt-4 text-[clamp(1rem,1.2vw,1.25rem)] text-white/90 leading-relaxed font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
            Thoughtfully planned residences in Ashulia Model Town, Dhaka.
          </p>

          {/* One Solid Primary Button + One Secondary Text Link */}
          <div className="ms-cta mt-7 sm:mt-8 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => scrollTo("site-visit")}
              style={{ backgroundColor: "#006341" }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-[6px] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:brightness-90 cursor-pointer"
            >
              <span>Book a Site Visit</span>
              <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("blueprint")}
              className="group inline-flex items-center gap-2 py-2 text-sm font-semibold text-white/90 hover:text-[#A5D8BA] transition-colors cursor-pointer"
            >
              <span className="underline underline-offset-4 decoration-white/40 group-hover:decoration-[#A5D8BA]">
                Explore Project
              </span>
              <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-Right Architectural Visualisation Caption (Positioned clear of FloatingContact) */}
      <div className="absolute right-24 sm:right-28 bottom-7 z-20 pointer-events-none">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
          Architectural Visualisation
        </p>
      </div>
    </section>
  );
}
