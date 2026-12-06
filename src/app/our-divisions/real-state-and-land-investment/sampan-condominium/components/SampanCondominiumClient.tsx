"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import EnquiryForm from "@/components/EnquiryForm";
import {
  FaHome,
  FaConciergeBell,
  FaLandmark,
  FaShieldAlt,
  FaLayerGroup,
  FaCogs,
  FaExpandArrowsAlt,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaFileAlt,
  FaKey,
  FaCalendarCheck,
  FaChartLine,
  FaBuilding,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const HERO_IMAGE =
  "/images/our-divisions/sampan-condominium/condomenium.png";
const MASTERPLAN_NIGHT_IMAGE =
  "/images/our-divisions/sampan-condominium/Moonlit Sampan Residence at Night.png";
const OVERVIEW_IMAGE = "/images/projects/sampan-condominium.jpg";
const ECOSYSTEM_IMAGE =
  "/images/our-divisions/express-highway-inn/Modern-Sampan-Highway-Commercial-Complex.png";
const BROCHURE_PDF_URL =
  "/images/pdf/3%20IN%201%20Brochure%20Express%20outline%20for%20Print%20Outline%20For%20Print.pdf";
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3092.0838383905207!2d90.53096697455837!3d23.69683467870696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b5d09a1b0c3f%3A0x5b0f161298224bab!2sExpress%20Highway%20Inn!5e1!3m2!1sen!2sus!4v1790156916637!5m2!1sen!2sus";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/V71DDe9dXmhJezs8A";

const heroStats = [
  "Approx. 20 Katha",
  "Proposed G+9 Structure",
  "Land-Share Ownership",
  "Kanchpur, Dhaka–Chattogram Highway",
];

const overviewFacts = [
  { label: "Land Area", value: "Approx. 20 Katha" },
  { label: "Proposed Structure", value: "G + 9 Levels" },
  { label: "Ownership Model", value: "Land-Share Ownership" },
  { label: "Location", value: "Kanchpur, Dhaka–Chattogram Highway" },
];

const experienceCards = [
  {
    icon: FaHome,
    tag: "LIVE",
    title: "Make It Your Home",
    description: "Modern residential spaces designed for everyday comfort.",
  },
  {
    icon: FaConciergeBell,
    tag: "STAY",
    title: "Experience Premium Hospitality",
    description: "Comfortable accommodation for short and extended stays.",
  },
  {
    icon: FaLandmark,
    tag: "OWN",
    title: "Build Lasting Value",
    description: "Property ownership with potential rental opportunities.",
  },
];

const unitCategories = [
  {
    grade: "Bronze",
    typePrefix: "APARTMENT TYPE",
    typeLetter: "A",
    size: "250",
    isLightText: false,
    image: "/images/our-divisions/sampan-trade-emporium/cards/Asset 6@4x.png",
  },
  {
    grade: "Silver",
    typePrefix: "APARTMENT TYPE",
    typeLetter: "B",
    size: "500",
    isLightText: false,
    image: "/images/our-divisions/sampan-trade-emporium/cards/Asset 7@4x.png",
  },
  {
    grade: "Gold",
    typePrefix: "APARTMENT TYPE",
    typeLetter: "C",
    size: "700",
    isLightText: false,
    image: "/images/our-divisions/sampan-trade-emporium/cards/Asset 8@4x.png",
  },
  {
    grade: "Diamond",
    typePrefix: "APARTMENT TYPE",
    typeLetter: "D",
    size: "1,300",
    isLightText: true,
    image: "/images/our-divisions/sampan-trade-emporium/cards/Asset 9@4x.png",
  },
  {
    grade: "Platinum",
    typePrefix: "APARTMENT TYPE",
    typeLetter: "E",
    size: "1,600",
    isLightText: false,
    image: "/images/our-divisions/sampan-trade-emporium/cards/Asset 10@4x.png",
  },
];

interface MasterplanZone {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  polygons: string[];
  images: { src: string; caption: string }[];
}

const masterplanZones: MasterplanZone[] = [
  {
    id: "rooftop",
    label: "Rooftop",
    badge: "ROOFTOP",
    title: "Elevated Leisure & Wellness",
    description:
      "Proposed rooftop swimming pool, landscaped sky deck, and wellness gymnasium above the residential floors.",
    polygons: [
      "840,145 900,132 1215,68 1260,115 1215,132 940,192 840,210",
      "592,415 735,388 840,362 840,425 592,468",
    ],
    images: [
      {
        src: "/images/our-divisions/sampan-condominium/facilities/Condominium_Rooftop_Pool_1600x1000.webp",
        caption: "Rooftop Swimming Pool & Sky Deck",
      },
      {
        src: "/images/facilities/express_highway_inn/9.GYM.png",
        caption: "Modern Fitness Gymnasium",
      },
    ],
  },
  {
    id: "apartments",
    label: "Levels 01–09",
    badge: "LEVELS 01–09",
    title: "Premium Serviced Apartments",
    description:
      "Modern residential living and flexible serviced accommodation across five modular apartment categories.",
    polygons: [
      "592,468 840,425 840,210 940,192 1215,132 1295,200 1295,765 940,775 835,775 835,650 592,600",
      "308,598 482,560 828,646 828,770 560,765 308,768",
    ],
    images: [
      {
        src: "/images/our-divisions/sampan-condominium/facilities/Condominium_Corridor_1600x1000.webp",
        caption: "Residential Corridors & Suites",
      },
      {
        src: "/images/projects/sampan-condominium-interior.jpg",
        caption: "Apartment Living & Lounge Concept",
      },
      {
        src: "/images/facilities/highway_inn/warm-modern-bedroom-living-suite.webp",
        caption: "Serviced Bedroom Suite Concept",
      },
    ],
  },
  {
    id: "ground",
    label: "Ground Floor",
    badge: "GROUND FLOOR",
    title: "Arrival & Infrastructure",
    description:
      "Planned executive reception lobby, controlled security access, and dedicated resident & guest parking.",
    polygons: ["308,768 560,765 828,770 1295,765 1295,915 308,908"],
    images: [
      {
        src: "/images/our-divisions/sampan-condominium/facilities/Security_Checkpoints_1600x1000.webp",
        caption: "Security Checkpoints & Controlled Arrival",
      },
      {
        src: "/images/our-divisions/sampan-condominium/facilities/Car_Parking_1600x1000.webp",
        caption: "Dedicated Car Parking",
      },
      {
        src: "/images/our-divisions/express-highway-inn/reception.jpg",
        caption: "Executive Arrival Lobby",
      },
    ],
  },
];

const lifestyleAmenities = [
  {
    title: "Rooftop Swimming Pool",
    caption: "An elevated space to unwind.",
    image: "/images/facilities/express_highway_inn/10.swimming-pool.png",
  },
  {
    title: "Modern Gymnasium",
    caption: "Wellness within your living environment.",
    image: "/images/facilities/express_highway_inn/9.GYM.png",
  },
  {
    title: "Executive Lobby",
    caption: "A welcoming arrival experience.",
    image: "/images/our-divisions/express-highway-inn/reception.jpg",
  },
  {
    title: "Dedicated Parking",
    caption: "Planned convenience for residents and guests.",
    image:
      "/images/our-divisions/sampan-trade-emporium/facilities/basements.webp",
  },
];

const buildingInfrastructure = [
  {
    icon: FaShieldAlt,
    title: "Security & Access Control",
    description:
      "24/7 manned security, CCTV monitoring, and controlled resident & guest entry protocols.",
  },
  {
    icon: FaLayerGroup,
    title: "Passenger & Service Elevators",
    description:
      "Dedicated high-speed passenger lifts alongside separate service elevators for smooth daily operations.",
  },
  {
    icon: FaCogs,
    title: "Building Management System (BMS)",
    description:
      "Centralized utility monitoring, backup power infrastructure, and planned preventive maintenance.",
  },
  {
    icon: FaExpandArrowsAlt,
    title: "Spacious Corridors",
    description:
      "Generously proportioned, well-lit residential circulation corridors designed for privacy and comfort.",
  },
];

const ownershipPillars = [
  {
    icon: FaLandmark,
    title: "Land-Share Ownership",
    description:
      "Proportional undivided land-share registration paired with your apartment unit, subject to final legal documentation.",
  },
  {
    icon: FaKey,
    title: "Flexible Personal Use",
    description:
      "Use your residence as a full-time home, a private weekend retreat, or an executive base near Dhaka.",
  },
  {
    icon: FaChartLine,
    title: "Potential Rental Opportunities",
    description:
      "Option to participate in short-stay or extended-stay leasing demand driven by the Kanchpur commercial corridor.",
  },
  {
    icon: FaCalendarCheck,
    title: "Centralized Hospitality Management",
    description:
      "Proposed professional housekeeping, guest reception, and maintenance coordination managed on-site.",
  },
];

const connectedDevelopments = [
  {
    name: "Sampan Trade Emporium",
    description:
      "Planned retail, dining, healthcare, corporate suites, and everyday commercial facilities within walking distance.",
    href: "/our-divisions/real-state-and-land-investment/sampan-trade-emporium",
  },
  {
    name: "Express Highway Inn",
    description:
      "Planned 24/7 highway hospitality, multi-cuisine dining, club lounge, and banquet experiences right next door.",
    href: "/our-divisions/hospitality-highway-travel/express-highway-inn",
  },
];

export default function SampanCondominiumClient() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeZoneId, setActiveZoneId] = useState<string>("apartments");
  const [zoneImageIndex, setZoneImageIndex] = useState<number>(0);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const reduceMotion = useReducedMotion();

  const activeZone =
    masterplanZones.find((z) => z.id === activeZoneId) || masterplanZones[1];

  const selectZone = (zoneId: string) => {
    if (zoneId !== activeZoneId) {
      setActiveZoneId(zoneId);
      setZoneImageIndex(0);
    }
  };

  // Preload masterplan zone images so switching has zero flicker
  useEffect(() => {
    masterplanZones.forEach((zone) => {
      zone.images.forEach((item) => {
        const img = new window.Image();
        img.src = item.src;
      });
    });
  }, []);

  useGSAP(
    () => {
      if (reduceMotion) return;

      gsap.fromTo(
        ".hero-line",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".hero-bg-zoom",
        { scale: 1.08 },
        {
          scale: 1,
          duration: 2.2,
          ease: "power2.out",
        }
      );

      gsap.utils.toArray<HTMLElement>(".fade-up").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef, dependencies: [reduceMotion] }
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-[#F8F6F2] text-[#151A21] selection:bg-[#B99A68]/25"
    >
      {/* ================= 01 / HERO ================= */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-[#0A1F2D] text-white">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Sampan Condominium Architectural Render"
            className="hero-bg-zoom w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A1F2D] via-[#0A1F2D]/65 to-[#0A1F2D]/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A1F2D]/90 via-[#0A1F2D]/45 to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 pt-32 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-3xl space-y-5">
            <div className="hero-line inline-flex items-center gap-3">
              <span className="h-0.5 w-8 bg-[#B99A68]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#B99A68]">
                Sampan Business District
              </span>
            </div>

            <h1 className="hero-line text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.04]">
              Sampan Condominium
            </h1>

            <p className="hero-line text-lg sm:text-xl lg:text-2xl font-medium text-[#E8DFCE]">
              Premium Serviced Apartments with Land Ownership
            </p>

            <p className="hero-line max-w-xl text-base sm:text-lg text-neutral-200 leading-relaxed font-light">
              A connected address for modern living, flexible stays and property
              ownership.
            </p>

            <div className="hero-line flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollTo("apartments")}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#B99A68] hover:bg-[#A68755] px-6 py-3.5 text-sm font-bold tracking-wide text-[#0A1F2D] transition-colors cursor-pointer"
              >
                <span>Explore Apartments</span>
                <FiArrowRight className="text-base" />
              </button>

              <a
                href={BROCHURE_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/30 bg-white/10 hover:bg-white/15 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white transition-colors"
              >
                <FiDownload className="text-base text-[#B99A68]" />
                <span>Download Brochure</span>
              </a>
            </div>
          </div>

          <div className="hero-line mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              {heroStats.map((stat, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-white/15 bg-[#0A1F2D]/60 backdrop-blur-sm px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-200"
                >
                  {stat}
                </span>
              ))}
            </div>
            <span className="font-mono text-[11px] text-neutral-300/80">
              Architectural Visualization
            </span>
          </div>
        </div>
      </section>

      {/* ================= 02 / PROJECT OVERVIEW ================= */}
      <section
        id="overview"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#F8F6F2] py-20 lg:py-24 border-b border-neutral-200/80"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="fade-up flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#9A7B48]">
                  02 / Project Overview
                </p>
              </div>

              <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151A21] leading-[1.1]">
                More than a residence.{" "}
                <span className="text-[#9A7B48]">
                  A complete living experience.
                </span>
              </h2>

              <p className="fade-up text-base sm:text-lg text-neutral-700 leading-relaxed">
                Sampan Condominium brings modern residential living and
                hospitality together within the Sampan Business District.
                Designed for residents, investors and short-term guests, the
                project combines serviced apartments with a connected lifestyle.
              </p>

              <div className="fade-up grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {overviewFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-neutral-200/90 p-5 shadow-xs"
                  >
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9A7B48]">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-base sm:text-lg font-bold text-[#151A21]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="fade-up lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm group">
                <img
                  src={OVERVIEW_IMAGE}
                  alt="Sampan Condominium Exterior Architectural Visualization"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-3 left-3 rounded-lg bg-[#0A1F2D]/80 backdrop-blur-sm px-3 py-1.5 font-mono text-[11px] text-white">
                  Architectural Visualization • Sampan Condominium
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03 / THE CONDOMINIUM EXPERIENCE ================= */}
      <section
        id="experience"
        className="scroll-mt-24 sm:scroll-mt-28 bg-white py-20 lg:py-24 border-b border-neutral-200/80"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="fade-up flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#9A7B48]">
                  03 / The Condominium Experience
                </p>
              </div>
              <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151A21] leading-[1.1]">
                Designed for how you{" "}
                <span className="text-[#9A7B48]">live, stay and own.</span>
              </h2>
            </div>
            <p className="fade-up max-w-md text-base text-neutral-600 leading-relaxed">
              Three complementary dimensions within one residential address at
              the Sampan Business District.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experienceCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <article
                  key={idx}
                  className="fade-up group rounded-2xl bg-[#F8F6F2] border border-neutral-200/90 hover:border-[#B99A68] p-7 sm:p-8 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0A1F2D] text-[#B99A68] flex items-center justify-center shrink-0">
                      <Icon className="text-xl" />
                    </div>
                    <span className="rounded-full bg-[#B99A68]/15 border border-[#B99A68]/40 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-[#8A6A37]">
                      {card.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#151A21] group-hover:text-[#9A7B48] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 05 / LIFESTYLE & AMENITIES ================= */}
      <section
        id="amenities"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#F8F6F2] py-20 lg:py-24 border-b border-neutral-200/80"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="fade-up flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#9A7B48]">
                  05 / Lifestyle &amp; Amenities
                </p>
              </div>
              <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151A21] leading-[1.1]">
                Designed around{" "}
                <span className="text-[#9A7B48]">the way you live.</span>
              </h2>
            </div>
            <p className="fade-up max-w-md text-base text-neutral-600 leading-relaxed">
              Proposed lifestyle facilities crafted for everyday relaxation,
              wellness, and effortless resident arrival.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {lifestyleAmenities.map((item, idx) => (
              <article
                key={idx}
                className="fade-up group rounded-2xl overflow-hidden bg-white border border-neutral-200/90 shadow-sm hover:shadow-xl hover:border-[#B99A68]/60 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-1.5">
                  <h3 className="text-lg font-bold text-[#151A21] group-hover:text-[#9A7B48] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VISUAL MASTERPLAN ================= */}
      <section
        id="masterplan"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#0A1F2D] text-white py-20 lg:py-24 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="fade-up flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#B99A68]">
                  Visual Masterplan
                </p>
              </div>
              <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
                Discover living{" "}
                <span className="text-[#B99A68]">at every level.</span>
              </h2>
            </div>
            <p className="fade-up max-w-md text-base text-neutral-300 leading-relaxed">
              Hover or tap over the building zones to explore planned residential
              levels, rooftop leisure, and arrival facilities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left (~58%): Night Render + SVG Polygon Overlays */}
            <div className="lg:col-span-7 space-y-3">
              <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#071622] shadow-xl">
                <img
                  src={MASTERPLAN_NIGHT_IMAGE}
                  alt="Sampan Condominium Night Architectural Visualization"
                  className="block w-full h-auto"
                />
                <svg
                  viewBox="0 0 1536 1024"
                  className="absolute inset-0 w-full h-full"
                  aria-label="Interactive building zones"
                >
                  {masterplanZones.map((zone) => {
                    const isActive = activeZone.id === zone.id;
                    return (
                      <g
                        key={zone.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${zone.label}: ${zone.title}`}
                        aria-pressed={isActive}
                        onMouseEnter={() => selectZone(zone.id)}
                        onFocus={() => selectZone(zone.id)}
                        onClick={() => selectZone(zone.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            selectZone(zone.id);
                          }
                        }}
                        className="cursor-pointer focus:outline-none"
                      >
                        {zone.polygons.map((points, pIdx) => (
                          <polygon
                            key={pIdx}
                            points={points}
                            fill={
                              isActive
                                ? "rgba(185,154,104,0.22)"
                                : "transparent"
                            }
                            stroke={isActive ? "#D6B888" : "transparent"}
                            strokeWidth="2.5"
                            strokeLinejoin="round"
                            className="transition-colors duration-300 hover:fill-[rgba(185,154,104,0.14)]"
                          />
                        ))}
                      </g>
                    );
                  })}
                </svg>
              </div>
              <p className="font-mono text-[11px] text-neutral-400">
                Conceptual architectural visualization. Interactive zone
                highlights are indicative and subject to final architectural
                confirmation.
              </p>
            </div>

            {/* Right (~42%): Zone Selector + Facility Preview */}
            <div className="lg:col-span-5 space-y-4">
              {/* Zone Selector Pills */}
              <div
                role="tablist"
                aria-label="Building zone selector"
                className="flex flex-nowrap overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap gap-2"
              >
                {masterplanZones.map((zone) => {
                  const isActive = activeZone.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectZone(zone.id)}
                      className={`shrink-0 rounded-xl px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[#B99A68] border-[#D6B888] text-[#0A1F2D] shadow-[0_0_16px_rgba(185,154,104,0.3)]"
                          : "bg-white/[0.04] border-white/15 text-neutral-300 hover:bg-white/[0.08] hover:border-white/35 hover:text-white"
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>

              {/* Facility Preview Card */}
              <div className="rounded-2xl bg-white/[0.05] border border-white/15 p-4 sm:p-6 space-y-4">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#071622] border border-white/10">
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.img
                      key={`${activeZone.id}-${zoneImageIndex}`}
                      src={
                        activeZone.images[zoneImageIndex]?.src ||
                        activeZone.images[0]?.src
                      }
                      alt={
                        activeZone.images[zoneImageIndex]?.caption ||
                        activeZone.title
                      }
                      initial={reduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.28,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </AnimatePresence>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                  />

                  <span className="absolute bottom-2.5 left-3 z-10 rounded-lg bg-black/70 backdrop-blur-sm px-2.5 py-1 font-mono text-[11px] text-white/95">
                    {activeZone.images[zoneImageIndex]?.caption}
                  </span>

                  {activeZone.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous facility image"
                        onClick={() =>
                          setZoneImageIndex((prev) =>
                            prev > 0 ? prev - 1 : activeZone.images.length - 1
                          )
                        }
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 p-2 text-white transition-colors cursor-pointer"
                      >
                        <FaChevronLeft className="text-xs" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next facility image"
                        onClick={() =>
                          setZoneImageIndex((prev) =>
                            prev < activeZone.images.length - 1 ? prev + 1 : 0
                          )
                        }
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 p-2 text-white transition-colors cursor-pointer"
                      >
                        <FaChevronRight className="text-xs" />
                      </button>
                    </>
                  )}
                </div>

                {/* Thumbnail Dots / Quick Switcher */}
                {activeZone.images.length > 1 && (
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {activeZone.images.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`View ${item.caption}`}
                          onClick={() => setZoneImageIndex(idx)}
                          className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                            idx === zoneImageIndex
                              ? "w-6 bg-[#B99A68]"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-[11px] text-neutral-400">
                      {zoneImageIndex + 1} / {activeZone.images.length}
                    </span>
                  </div>
                )}

                <div className="space-y-2 pt-1">
                  <span className="inline-block rounded-full bg-[#B99A68]/15 border border-[#B99A68]/40 px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B99A68]">
                    {activeZone.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {activeZone.title}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed font-light">
                    {activeZone.description}
                  </p>
                </div>

                <p className="pt-3 border-t border-white/10 text-[11px] font-mono text-neutral-400">
                  Illustrative concept facilities. Confirm final allocations
                  with our sales team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 06 / BUILDING INFRASTRUCTURE ================= */}
      <section
        id="infrastructure"
        className="scroll-mt-24 sm:scroll-mt-28 bg-white py-20 lg:py-24 border-b border-neutral-200/80"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-2xl mb-12">
            <div className="fade-up flex items-center gap-3 mb-3">
              <span className="h-0.5 w-8 bg-[#B99A68]" />
              <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#9A7B48]">
                06 / Building Infrastructure
              </p>
            </div>
            <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151A21] leading-[1.1]">
              Dependable systems.{" "}
              <span className="text-[#9A7B48]">Everyday peace of mind.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {buildingInfrastructure.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={idx}
                  className="fade-up rounded-2xl bg-[#F8F6F2] border border-neutral-200/90 hover:border-[#B99A68]/60 p-6 shadow-xs hover:shadow-md transition-all duration-300 space-y-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0A1F2D] text-[#B99A68] flex items-center justify-center">
                    <Icon className="text-lg" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-[#151A21]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 07 / OWNERSHIP & INVESTMENT ================= */}
      <section
        id="ownership"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#F8F6F2] py-20 lg:py-24 border-b border-neutral-200/80"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="fade-up flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#9A7B48]">
                  07 / Ownership &amp; Investment
                </p>
              </div>
              <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151A21] leading-[1.1]">
                Own a space.{" "}
                <span className="text-[#9A7B48]">
                  Explore its possibilities.
                </span>
              </h2>
              <p className="fade-up text-base sm:text-lg text-neutral-700 leading-relaxed">
                A proposed ownership model combining property ownership with the
                flexibility of serviced accommodation.
              </p>

              <div className="fade-up pt-2">
                <button
                  type="button"
                  onClick={() => scrollTo("book-visit")}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[#0A1F2D] hover:bg-[#133146] px-6 py-3.5 text-sm font-bold text-white transition-colors cursor-pointer"
                >
                  <span>Explore Ownership Options</span>
                  <FiArrowRight className="text-base text-[#B99A68]" />
                </button>
              </div>

              <p className="fade-up text-xs font-mono text-neutral-500 leading-relaxed">
                Ownership structure, rental management terms, and service
                conditions are subject to final legal agreements.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ownershipPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <article
                    key={idx}
                    className="fade-up rounded-2xl bg-white border border-neutral-200/90 p-6 shadow-xs space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#B99A68]/15 text-[#9A7B48] flex items-center justify-center">
                      <Icon className="text-base" />
                    </div>
                    <h3 className="text-lg font-bold text-[#151A21]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 08 / THE 3-IN-1 CONNECTED LIFESTYLE ================= */}
      <section
        id="connected-lifestyle"
        className="scroll-mt-24 sm:scroll-mt-28 bg-white py-20 lg:py-24 border-b border-neutral-200/80"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="fade-up flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#9A7B48]">
                  08 / Connected Lifestyle
                </p>
              </div>
              <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151A21] leading-[1.1]">
                Everything you need.{" "}
                <span className="text-[#9A7B48]">Closer to home.</span>
              </h2>
            </div>
            <p className="fade-up max-w-md text-base text-neutral-600 leading-relaxed">
              Part of the integrated Sampan Business District at Kanchpur,
              connecting residential living with commerce and hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="fade-up lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-sm group">
                <img
                  src={ECOSYSTEM_IMAGE}
                  alt="The Sampan 3-in-1 Connected Business District Visualization"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-3 left-3 rounded-lg bg-[#0A1F2D]/80 backdrop-blur-sm px-3 py-1.5 font-mono text-[11px] text-white">
                  Architectural Visualization • Sampan Business District
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              {connectedDevelopments.map((dev, idx) => (
                <div
                  key={idx}
                  className="fade-up rounded-2xl bg-[#F8F6F2] border border-neutral-200/90 p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <FaBuilding className="text-[#9A7B48]" />
                      <h3 className="text-lg font-bold text-[#151A21]">
                        {dev.name}
                      </h3>
                    </div>
                    <Link
                      href={dev.href}
                      className="inline-flex items-center gap-1 rounded-lg border border-neutral-300 bg-white hover:border-[#B99A68] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#151A21] hover:text-[#9A7B48] transition-colors shrink-0"
                    >
                      <span>Explore</span>
                      <FiArrowUpRight className="text-sm" />
                    </Link>
                  </div>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {dev.description}
                  </p>
                </div>
              ))}

              <p className="fade-up text-xs font-mono text-neutral-500">
                Access and membership privileges across sister developments are
                subject to confirmed operational guidelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= APARTMENT CATEGORIES (CARDS) ================= */}
      <section
        id="apartments"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#0A1F2D] text-white py-20 lg:py-24 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="fade-up flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#B99A68]">
                  Apartment Categories
                </p>
              </div>
              <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1]">
                Find a space that{" "}
                <span className="text-[#B99A68]">suits your lifestyle.</span>
              </h2>
            </div>
            <p className="fade-up max-w-md text-base text-neutral-300 leading-relaxed">
              Five modular apartment categories ranging from compact serviced
              studios to expansive premium residences.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {unitCategories.map((unit, idx) => (
              <div
                key={idx}
                className="fade-up relative overflow-hidden rounded-2xl w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] max-w-[400px] aspect-[1.6/1] transition-all duration-300 hover:-translate-y-1 shadow-md hover:shadow-xl"
              >
                <img
                  src={unit.image}
                  alt={`${unit.grade} ${unit.typePrefix} ${unit.typeLetter} — ≈${unit.size} SQ. FT.`}
                  className="w-full h-full object-cover"
                />

                {/* Space Size & Apartment Type Overlay in Bottom-Left */}
                <div
                  className={`absolute left-[8.5%] right-[42%] bottom-[13%] z-10 space-y-1 ${
                    unit.isLightText ? "text-white drop-shadow-xs" : "text-[#151A21]"
                  }`}
                >
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl sm:text-2xl font-semibold tracking-tight leading-none">
                      ≈{unit.size}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">
                      SQ. FT.
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-wider">
                    <span className="font-medium">{unit.typePrefix}</span>{" "}
                    <span className="font-extrabold">{unit.typeLetter}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="fade-up mt-8 text-center text-xs font-mono text-neutral-400">
            Approximate apartment sizes are indicative and subject to final
            architectural and sales schedule confirmation.
          </p>
        </div>
      </section>

      {/* ================= 09 / LOCATION & CONNECTIVITY ================= */}
      <section
        id="location"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#F8F6F2] py-20 lg:py-24 border-b border-neutral-200/80"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="fade-up flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#9A7B48]">
                  09 / Location &amp; Connectivity
                </p>
              </div>

              <h2 className="fade-up text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151A21] leading-[1.1]">
                Connected to opportunity.{" "}
                <span className="text-[#9A7B48]">Close to convenience.</span>
              </h2>

              <p className="fade-up text-base sm:text-lg text-neutral-700 leading-relaxed">
                Positioned in the Kanchpur Bridge area along the
                Dhaka–Chattogram Highway, Sampan Condominium offers direct
                highway access while remaining connected to the surrounding
                commercial district.
              </p>

              <div className="fade-up grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-neutral-200/90 p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9A7B48]">
                    Corridor
                  </p>
                  <p className="mt-1 text-base font-bold text-[#151A21]">
                    Dhaka–Chattogram Highway
                  </p>
                </div>
                <div className="rounded-2xl bg-white border border-neutral-200/90 p-5">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#9A7B48]">
                    Landmark Area
                  </p>
                  <p className="mt-1 text-base font-bold text-[#151A21]">
                    Kanchpur Bridge, Narayanganj
                  </p>
                </div>
              </div>

              <div className="fade-up">
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white hover:border-[#B99A68] px-5 py-3 text-sm font-semibold text-[#151A21] transition-colors"
                >
                  <FaMapMarkerAlt className="text-[#9A7B48]" />
                  <span>Open in Google Maps</span>
                  <FiArrowUpRight className="text-base" />
                </a>
              </div>
            </div>

            <div className="fade-up lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm aspect-[16/11]">
                <iframe
                  title="Sampan Condominium Location Map"
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 10 / BROCHURE DOWNLOAD ================= */}
      <section
        id="brochure"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#0A1F2D] text-white py-14 lg:py-16 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <FaFileAlt className="text-[#B99A68]" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#B99A68]">
                  Project Documentation
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                Your next address awaits.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300">
                Explore the apartment collection, proposed facilities and
                ownership model.
              </p>
            </div>

            <a
              href={BROCHURE_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#B99A68] hover:bg-[#A68755] px-6 py-4 text-sm font-bold text-[#0A1F2D] transition-colors"
            >
              <FiDownload className="text-base" />
              <span>Download Project Brochure</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= 11 / BOOK A VISIT ================= */}
      <section
        id="book-visit"
        className="scroll-mt-24 sm:scroll-mt-28 bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#9A7B48]">
                  11 / Book a Visit
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#151A21] leading-[1.1]">
                Discover your{" "}
                <span className="text-[#9A7B48]">future address.</span>
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed">
                Speak with our team to explore apartment options, ownership
                details and project information.
              </p>

              <div className="rounded-2xl bg-[#F8F6F2] border border-neutral-200/90 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="text-[#9A7B48] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
                      Site Location
                    </p>
                    <p className="text-sm font-semibold text-[#151A21]">
                      Sampan Business District, Kanchpur, Dhaka–Chattogram
                      Highway
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaPhoneAlt className="text-[#9A7B48] mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
                      Sales &amp; Information Desk
                    </p>
                    <p className="text-sm font-semibold text-[#151A21]">
                      Available for scheduled site visits &amp; consultations
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-[#F8F6F2] border border-neutral-200 p-6 sm:p-8 shadow-sm">
                <EnquiryForm
                  enquiryType="property"
                  details={{ project: "Sampan Condominium" }}
                  onSuccess={() => setEnquirySubmitted(true)}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="sc-name"
                        className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="sc-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-white border border-neutral-300 focus:border-[#B99A68] px-4 py-3 text-sm text-[#151A21] outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="sc-phone"
                        className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="sc-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full rounded-xl bg-white border border-neutral-300 focus:border-[#B99A68] px-4 py-3 text-sm text-[#151A21] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="sc-email"
                      className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="sc-email"
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      className="w-full rounded-xl bg-white border border-neutral-300 focus:border-[#B99A68] px-4 py-3 text-sm text-[#151A21] outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="sc-category"
                        className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                      >
                        Preferred Category
                      </label>
                      <select
                        id="sc-category"
                        name="preferredCategory"
                        defaultValue="Bronze (250 sq. ft.)"
                        className="w-full rounded-xl bg-white border border-neutral-300 focus:border-[#B99A68] px-4 py-3 text-sm text-[#151A21] outline-none transition-colors"
                      >
                        <option value="Bronze (250 sq. ft.)">
                          Bronze — 250 sq. ft.
                        </option>
                        <option value="Silver (500 sq. ft.)">
                          Silver — 500 sq. ft.
                        </option>
                        <option value="Gold (700 sq. ft.)">
                          Gold — 700 sq. ft.
                        </option>
                        <option value="Diamond (1,300 sq. ft.)">
                          Diamond — 1,300 sq. ft.
                        </option>
                        <option value="Platinum (1,600 sq. ft.)">
                          Platinum — 1,600 sq. ft.
                        </option>
                        <option value="Undecided">Undecided</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="sc-purpose"
                        className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                      >
                        Purpose
                      </label>
                      <select
                        id="sc-purpose"
                        name="purpose"
                        defaultValue="Personal residence"
                        className="w-full rounded-xl bg-white border border-neutral-300 focus:border-[#B99A68] px-4 py-3 text-sm text-[#151A21] outline-none transition-colors"
                      >
                        <option value="Personal residence">
                          Personal residence
                        </option>
                        <option value="Investment">Investment</option>
                        <option value="Both">Both</option>
                        <option value="General enquiry">General enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="sc-message"
                      className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                    >
                      Additional Message (Optional)
                    </label>
                    <textarea
                      id="sc-message"
                      name="message"
                      rows={3}
                      placeholder="Share your preferred visit date or any questions..."
                      className="w-full rounded-xl bg-white border border-neutral-300 focus:border-[#B99A68] px-4 py-3 text-sm text-[#151A21] outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={enquirySubmitted}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0A1F2D] hover:bg-[#133146] disabled:opacity-60 px-7 py-3.5 text-sm font-bold text-white transition-colors cursor-pointer"
                  >
                    <span>
                      {enquirySubmitted ? "Enquiry Submitted" : "Submit Enquiry"}
                    </span>
                    <FiArrowRight className="text-base text-[#B99A68]" />
                  </button>
                </EnquiryForm>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
