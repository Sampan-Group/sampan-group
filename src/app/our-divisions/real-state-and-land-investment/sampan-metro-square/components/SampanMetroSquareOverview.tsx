"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiArrowRight } from "react-icons/fi";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const OVERVIEW_IMAGE =
  "/images/our-divisions/sampan-development-ltd/hero/sampan-metro-square.webp";

const highlights = [
  { value: "30 ft", label: "Roads on both sides" },
  { value: "Ashulia", label: "Model Town" },
  { value: "Residential", label: "Planned development" },
];

export default function SampanMetroSquareOverview() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) return;

      gsap.fromTo(
        ".ms-ov-heading",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".ms-ov-desc",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          delay: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".ms-ov-img",
        { scale: 1.06 },
        {
          scale: 1,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".ms-ov-img-wrap",
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".ms-ov-stat",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".ms-ov-stats",
            start: "top 90%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const scrollToBlueprint = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = document.getElementById("blueprint");
    if (el) {
      el.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="overview"
      className="bg-[#F7F9F7] text-[#16392C] py-[100px] lg:py-[120px] border-b border-[#E2E8E3]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* 45% Text / 55% Image Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column (~45%) */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#006747]">
              DISCOVER METRO SQUARE
            </p>

            <h2 className="ms-ov-heading text-[clamp(2rem,3.5vw,3.1rem)] font-semibold leading-[1.12] tracking-tight text-[#16392C]">
              Designed for Living.
              <br />
              Built Around You.
            </h2>

            <p className="ms-ov-desc text-base sm:text-[17px] text-[#555F59] leading-relaxed font-normal">
              Sampan Metro Square is a thoughtfully planned residential
              development in Ashulia Model Town, Dhaka. Combining contemporary
              architecture, green surroundings and convenient connectivity, the
              project is envisioned to offer a comfortable lifestyle for modern
              families.
            </p>

            <div className="ms-ov-desc pt-2">
              <button
                type="button"
                onClick={scrollToBlueprint}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#006747] hover:text-[#16392C] transition-colors cursor-pointer"
              >
                <span className="underline underline-offset-4 decoration-[#006747]/40 group-hover:decoration-[#16392C]">
                  Discover the Project
                </span>
                <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column (~55%): 4:5 Ground-Level Architectural Perspective */}
          <div className="lg:col-span-7">
            <div className="ms-ov-img-wrap relative aspect-[4/5] max-h-[640px] w-full overflow-hidden rounded-[10px] border border-[#E2E8E3] bg-white shadow-sm">
              <img
                src={OVERVIEW_IMAGE}
                alt="Sampan Metro Square ground-level architectural perspective"
                className="ms-ov-img w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-3 left-3 rounded-md bg-[#081813]/80 backdrop-blur-sm px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white">
                Conceptual Visualisation · Ground-Level Perspective
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-Column Highlight Strip */}
        <div className="ms-ov-stats mt-14 pt-8 border-t border-[#E2E8E3] grid grid-cols-1 sm:grid-cols-3 gap-8">
          {highlights.map((item, idx) => (
            <div key={idx} className="ms-ov-stat space-y-1">
              <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#006747]">
                {item.value}
              </div>
              <div className="text-sm text-[#555F59]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
