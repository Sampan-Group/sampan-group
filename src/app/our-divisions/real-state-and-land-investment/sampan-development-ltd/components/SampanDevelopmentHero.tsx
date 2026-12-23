"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const HERO_IMAGE =
  "/images/our-divisions/sampan-development-ltd/hero/sampan-business-district.webp";

export default function SampanDevelopmentHero() {
  const reduceMotion = useReducedMotion();

  const scrollToProjects = () => {
    const el = document.getElementById("successful-projects");
    if (el) {
      el.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="relative h-[100svh] min-h-[620px] w-full flex items-center overflow-hidden bg-[#0A1827] text-white">
      {/* Full-Bleed Architectural Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.img
          src={HERO_IMAGE}
          alt="Sampan Business District — Golden Hour Architectural Visualization"
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
          initial={reduceMotion ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 2.2,
            ease: "easeOut",
          }}
          className="w-full h-full object-cover object-[55%_center]"
        />
      </div>

      {/* Continuous Left-to-Right Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(10, 24, 39, 0.85) 0%, rgba(10, 24, 39, 0.55) 30%, rgba(10, 24, 39, 0.15) 65%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 z-10 pointer-events-none bg-gradient-to-t from-[#0A1827]/70 via-[#0A1827]/20 to-transparent"
      />

      {/* Hero Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-[600px] space-y-5">
          <p className="font-mono text-xs sm:text-[13px] font-semibold uppercase tracking-[0.26em] text-[#65B6E8]">
            SAMPAN DEVELOPMENTS LTD.
          </p>

          <h1 className="text-[clamp(2.4rem,4.8vw,4.2rem)] font-semibold leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]">
            Building Spaces.
            <br />
            Shaping Futures.
          </h1>

          <p className="text-[17px] sm:text-[18px] text-white/90 leading-relaxed font-normal drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
            Thoughtfully designed residential, commercial and mixed-use
            developments for modern living and business.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-md bg-[#007AB5] hover:bg-[#0089CA] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors cursor-pointer"
            >
              <span>Explore Projects</span>
              <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Discreet Bottom-Right Caption */}
      <div className="absolute right-6 sm:right-10 lg:right-16 bottom-6 z-20 pointer-events-none">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-white/75 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
          Sampan Business District · Architectural visualization
        </p>
      </div>
    </section>
  );
}
