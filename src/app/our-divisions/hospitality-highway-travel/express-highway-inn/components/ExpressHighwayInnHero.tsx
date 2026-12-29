"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

interface HeroScene {
  id: string;
  src: string;
  alt: string;
}

const DESKTOP_SCENES: HeroScene[] = [
  {
    id: "sunrise",
    src: "/images/our-divisions/express-highway-inn/hero-sunrise-front.webp",
    alt: "Express Highway Inn at sunrise",
  },
  {
    id: "morning",
    src: "/images/our-divisions/express-highway-inn/hero-morning-front.webp",
    alt: "Express Highway Inn in morning light",
  },
  {
    id: "noon",
    src: "/images/our-divisions/express-highway-inn/hero-daylight-front.webp",
    alt: "Express Highway Inn in bright daylight",
  },
  {
    id: "golden-hour",
    src: "/images/our-divisions/express-highway-inn/hero-sunset-front.webp",
    alt: "Express Highway Inn at golden hour",
  },
  {
    id: "night",
    src: "/images/our-divisions/express-highway-inn/hero-night-front.webp",
    alt: "Express Highway Inn illuminated at night",
  },
];

const MOBILE_SCENES: HeroScene[] = [
  DESKTOP_SCENES[1], // Morning
  DESKTOP_SCENES[3], // Golden Hour
  DESKTOP_SCENES[4], // Night
];

const SCENE_DURATION_MS = 4500;

export default function ExpressHighwayInnHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    setIsMobile(mobileQuery.matches);
    setPrefersReducedMotion(reducedQuery.matches);

    const onMobileChange = (e: MediaQueryListEvent) => {
      setIsMobile(e.matches);
      setActiveIndex(0);
    };
    const onReducedChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mobileQuery.addEventListener("change", onMobileChange);
    reducedQuery.addEventListener("change", onReducedChange);
    return () => {
      mobileQuery.removeEventListener("change", onMobileChange);
      reducedQuery.removeEventListener("change", onReducedChange);
    };
  }, []);

  const scenes = isMobile ? MOBILE_SCENES : DESKTOP_SCENES;

  // Pause sequence & continuous container camera movement when outside viewport
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Preload & decode upcoming image before transitioning to it
  useEffect(() => {
    if (prefersReducedMotion) return;
    const nextIdx = (activeIndex + 1) % scenes.length;
    const img = new window.Image();
    img.src = scenes[nextIdx].src;
    if (typeof img.decode === "function") {
      img.decode().catch(() => {});
    }
  }, [activeIndex, scenes, prefersReducedMotion]);

  // Continuous 4.5s crossfade cycle while hero is in viewport
  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % scenes.length);
    }, SCENE_DURATION_MS);

    return () => window.clearInterval(interval);
  }, [scenes.length, prefersReducedMotion, isInView]);

  return (
    <section
      ref={heroRef}
      data-no-reveal
      className="relative h-[100svh] min-h-[620px] w-full flex items-center overflow-hidden bg-[#10212C] text-white"
    >
      <style jsx global>{`
        @keyframes ehiCameraPanZoom {
          0% {
            transform: scale(1.02) translate3d(-0.8%, 0, 0);
          }
          50% {
            transform: scale(1.06) translate3d(0.8%, 0, 0);
          }
          100% {
            transform: scale(1.02) translate3d(-0.8%, 0, 0);
          }
        }
        .ehi-camera-rig {
          animation: ehiCameraPanZoom 32s ease-in-out infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .ehi-camera-rig {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Continuous Camera Movement Applied to Entire Background Container */}
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        style={{ contain: "layout paint" }}
      >
        {prefersReducedMotion ? (
          <img
            src={DESKTOP_SCENES[3].src}
            alt={DESKTOP_SCENES[3].alt}
            sizes="100%"
            fetchPriority="high"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            className="ehi-camera-rig absolute inset-0 h-full w-full"
            style={{
              animationPlayState: isInView ? "running" : "paused",
            }}
          >
            {scenes.map((scene, idx) => {
              const isActive = idx === activeIndex;
              return (
                <img
                  key={scene.id}
                  src={scene.src}
                  alt={scene.alt}
                  sizes="100%"
                  fetchPriority={idx === 0 ? "high" : "auto"}
                  loading={idx === 0 ? "eager" : "lazy"}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1400ms] ease-in-out will-change-[opacity] ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Directional Deep Navy Gradient (Darker behind text, lighter over architecture) */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(16, 33, 44, 0.88) 0%, rgba(16, 33, 44, 0.56) 38%, rgba(16, 33, 44, 0.14) 68%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#10212C]/65 via-[#10212C]/15 to-transparent"
        />
      </div>

      {/* Stationary Left-Aligned Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-[640px]">
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#FFB511]">
            DHAKA–CHATTOGRAM HIGHWAY, KANCHPUR
          </p>

          <h1 className="mt-4 text-[clamp(2.8rem,5vw,4.75rem)] font-semibold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
            Express Highway Inn
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-medium text-white/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
            More Than a Stop Along the Way.
          </p>

          <p className="mt-3 text-[clamp(1rem,1.2vw,1.15rem)] text-white/85 leading-relaxed font-normal max-w-xl drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]">
            A new destination for premium hospitality, dining, business and leisure.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#facilities-gallery"
              className="group inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#007CBA] hover:bg-[#006496] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors duration-200"
            >
              <span>Explore Facilities</span>
              <FiArrowRight className="text-base transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="#masterplan"
              className="inline-flex items-center justify-center rounded-lg border border-white/50 hover:border-white hover:bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 backdrop-blur-sm"
            >
              View Masterplan
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
