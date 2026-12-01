"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import EnquiryForm from "@/components/EnquiryForm";
import {
  FaBuilding,
  FaBriefcase,
  FaHeartbeat,
  FaFilm,
  FaShoppingBag,
  FaLayerGroup,
  FaShieldAlt,
  FaBolt,
  FaCar,
  FaCogs,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCheckCircle,
  FaFileAlt,
} from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiDownload } from "react-icons/fi";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const HERO_IMAGE =
  "/images/our-divisions/sampan-trade-emporium/sampan-trade-emporium-hero.webp";
const ECOSYSTEM_IMAGE =
  "/images/our-divisions/express-highway-inn/Modern-Sampan-Highway-Commercial-Complex.png";
const BROCHURE_PDF_URL =
  "/images/pdf/3%20IN%201%20Brochure%20Express%20outline%20for%20Print%20Outline%20For%20Print.pdf";
const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3092.0838383905207!2d90.53096697455837!3d23.69683467870696!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b5d09a1b0c3f%3A0x5b0f161298224bab!2sExpress%20Highway%20Inn!5e1!3m2!1sen!2sus!4v1790156916637!5m2!1sen!2sus";
const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/V71DDe9dXmhJezs8A";

const heroStats = [
  "Approx. 20 Katha",
  "14 Proposed Floors (B1 + B2 + G + 11)",
  "Kanchpur, Dhaka–Chattogram Highway",
];

const commercialOpportunities = [
  {
    icon: FaShoppingBag,
    floors: "Ground – Level 03",
    title: "Retail & Brand Showrooms",
    description:
      "High-visibility storefronts, brand concourses, cafés, and essential banking services designed for daily highway and local footfall.",
  },
  {
    icon: FaBriefcase,
    floors: "Levels 05 – 06",
    title: "Corporate Offices & Banking",
    description:
      "Dedicated corporate suites, executive lounges, and commercial bank branches supporting regional business and industrial operations.",
  },
  {
    icon: FaHeartbeat,
    floors: "Levels 07 – 11",
    title: "Healthcare & Diagnostics",
    description:
      "Planned multi-floor medical center featuring specialist doctor chambers, diagnostic imaging, OPD, and day-care facilities.",
  },
  {
    icon: FaFilm,
    floors: "Level 04 & Rooftop",
    title: "Entertainment & Lifestyle",
    description:
      "Proposed cineplex, food court, fitness gym, kids' play zone, prayer hall, and rooftop leisure amenities.",
  },
];

interface FloorAllocation {
  id: string;
  level: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
}

const masterplanFloors: FloorAllocation[] = [
  {
    id: "rooftop",
    level: "Rooftop",
    title: "Rooftop Leisure & Aviation Deck",
    category: "Proposed Leisure",
    summary:
      "Elevated leisure deck planned with a swimming pool, spa, landscaped seating, and proposed aviation-related facilities.",
    highlights: [
      "Proposed swimming pool & spa deck",
      "Landscaped rooftop dining & lounge",
      "Proposed helipad / aviation-related facility",
    ],
  },
  {
    id: "07-11",
    level: "07 – 11",
    title: "Healthcare, Medical & Diagnostic Zone",
    category: "Proposed Healthcare",
    summary:
      "Five upper floors dedicated to regional healthcare, specialist consultations, diagnostics, and emergency support.",
    highlights: [
      "Specialist doctor chambers & OPD",
      "Diagnostic imaging & laboratory center",
      "Dedicated medical lifts & backup power support",
    ],
  },
  {
    id: "05-06",
    level: "05 – 06",
    title: "Corporate Offices & Banking",
    category: "Proposed Corporate",
    summary:
      "Two mid-rise floors planned for corporate headquarters, regional offices, executive lounges, and bank branches.",
    highlights: [
      "Flexible corporate office suites",
      "Bank branch & financial service spaces",
      "Controlled digital access & high-speed connectivity",
    ],
  },
  {
    id: "04",
    level: "04",
    title: "Cineplex, Food Court & Lifestyle",
    category: "Proposed Entertainment",
    summary:
      "Dedicated entertainment and family lifestyle floor connecting dining, cinema, fitness, and prayer amenities.",
    highlights: [
      "Cineplex & multi-cuisine food court",
      "Modern gym & spa zone",
      "Kids' play zone & prayer room with ablution area",
    ],
  },
  {
    id: "01-03",
    level: "01 – 03",
    title: "Retail Concourse & Brand Showrooms",
    category: "Proposed Retail",
    summary:
      "Three levels of high-visibility retail concourses tailored for national and international brand showrooms.",
    highlights: [
      "Wide pedestrian retail concourses",
      "Combinable unit configurations",
      "Escalator & passenger lift connectivity",
    ],
  },
  {
    id: "ground",
    level: "Ground",
    title: "Retail, Services & Cafés",
    category: "Proposed Ground Plaza",
    summary:
      "Direct highway-facing entrance lobby with flagship retail stores, cafés, and ATM services.",
    highlights: [
      "Grand commercial entrance lobby",
      "Flagship brand storefronts & cafés",
      "24/7 ATM & customer service zone",
    ],
  },
  {
    id: "b1-b2",
    level: "B1 – B2",
    title: "Parking & Building Infrastructure",
    category: "Proposed Substructure",
    summary:
      "Two basement levels engineered for vehicle parking, wide ramp circulation, security, and essential MEP services.",
    highlights: [
      "Double-basement parking levels",
      "Wide entry and exit ramp access",
      "Fire control, security & MEP service core",
    ],
  },
];

const unitCategories = [
  {
    grade: "Bronze",
    type: "Category A",
    size: "100 sq. ft.",
    use: "Compact retail kiosk or food court counter",
    cardClass:
      "bg-gradient-to-br from-[#FBF4EE] via-[#F6E8DC] to-[#EDD5C0] border-[#CD8B5B]/45 hover:border-[#A86538]",
    barClass: "bg-[#A86538]",
    badgeClass: "bg-[#A86538]/12 text-[#7A441F] border-[#CD8B5B]/40",
    titleClass: "text-neutral-950",
    sizeClass: "text-[#7A441F]",
    descClass: "text-neutral-700 border-[#CD8B5B]/25",
  },
  {
    grade: "Silver",
    type: "Category B",
    size: "200 sq. ft.",
    use: "Boutique retail outlet or service desk",
    cardClass:
      "bg-gradient-to-br from-[#F8FAFC] via-[#EEF2F6] to-[#E2E8F0] border-[#94A3B8]/55 hover:border-[#64748B]",
    barClass: "bg-[#64748B]",
    badgeClass: "bg-[#64748B]/12 text-[#334155] border-[#94A3B8]/40",
    titleClass: "text-neutral-950",
    sizeClass: "text-[#334155]",
    descClass: "text-neutral-600 border-neutral-300/80",
  },
  {
    grade: "Gold",
    type: "Category C",
    size: "300 sq. ft.",
    use: "Standard brand shop or café unit",
    cardClass:
      "bg-gradient-to-br from-[#FEFBF0] via-[#FCF3D4] to-[#F5E2A8] border-[#D4A63A]/55 hover:border-[#B58318]",
    barClass: "bg-[#C4911F]",
    badgeClass: "bg-[#C4911F]/15 text-[#7C5606] border-[#D4A63A]/45",
    titleClass: "text-neutral-950",
    sizeClass: "text-[#7C5606]",
    descClass: "text-neutral-700 border-[#D4A63A]/30",
  },
  {
    grade: "Diamond",
    type: "Category D",
    size: "500 sq. ft.",
    use: "Mid-size showroom or specialty outlet",
    cardClass:
      "bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#BAE6FD]/70 border-[#38BDF8]/55 hover:border-[#0284C7]",
    barClass: "bg-[#0284C7]",
    badgeClass: "bg-[#0284C7]/12 text-[#0369A1] border-[#38BDF8]/45",
    titleClass: "text-neutral-950",
    sizeClass: "text-[#0369A1]",
    descClass: "text-neutral-700 border-[#38BDF8]/30",
  },
  {
    grade: "Platinum",
    type: "Category E",
    size: "1,000 sq. ft.",
    use: "Anchor showroom or flagship restaurant space",
    cardClass:
      "bg-gradient-to-br from-[#13293D] via-[#0E2436] to-[#0A1F2D] border-[#B99A68]/50 hover:border-[#B99A68]",
    barClass: "bg-gradient-to-r from-[#E2E8F0] via-[#B99A68] to-[#E2E8F0]",
    badgeClass: "bg-white/10 text-[#E2E8F0] border-white/20",
    titleClass: "text-white",
    sizeClass: "text-[#E2E8F0]",
    descClass: "text-neutral-300 border-white/15",
  },
];

const buildingAmenities = [
  {
    icon: FaCogs,
    title: "Intelligent Building Management (IBMS)",
    description:
      "Planned centralized climate control, automated lighting, and energy-efficient power management across public and corporate zones.",
  },
  {
    icon: FaLayerGroup,
    title: "Dedicated Vertical Mobility",
    description:
      "High-speed passenger elevators, heavy-duty service lifts for commercial goods, and dedicated medical lifts for healthcare floors.",
  },
  {
    icon: FaBolt,
    title: "Uninterrupted Power Infrastructure",
    description:
      "Industrial-grade backup power planned to support continuous commercial retail, office, and healthcare operations.",
  },
  {
    icon: FaShieldAlt,
    title: "Security & Access Control",
    description:
      "Planned 24/7 CCTV surveillance across public concourses paired with controlled access for corporate and medical floors.",
  },
  {
    icon: FaCar,
    title: "Double-Basement Parking (B1–B2)",
    description:
      "Two basement levels featuring wide entry/exit ramps and structured parking circulation for visitors and tenants.",
  },
];

const ecosystemPillars = [
  {
    name: "Sampan Trade Emporium",
    role: "Commercial, Corporate & Healthcare Hub",
    land: "Approx. 20 Katha • 14 Proposed Floors",
    href: null,
  },
  {
    name: "Express Highway Inn",
    role: "24/7 Dining, Club Lounge & Hospitality",
    land: "Approx. 60 Katha • Highway Anchor",
    href: "/our-divisions/hospitality-highway-travel/express-highway-inn",
  },
  {
    name: "Sampan Condominium",
    role: "Serviced Apartments & Apart-Hotel",
    land: "Approx. 20 Katha • G + 9 Proposed Floors",
    href: "/our-divisions/real-state-and-land-investment/sampan-condominium",
  },
];

const locationHighlights = [
  {
    title: "Dhaka–Chattogram Highway Frontage",
    description:
      "Positioned directly along Bangladesh's primary economic corridor for continuous commuter and commercial visibility.",
  },
  {
    title: "Near Kanchpur Bridge",
    description:
      "Situated at Kanchpur near Kanchpur Bridge, connecting Dhaka with the eastern industrial belt.",
  },
  {
    title: "Integrated District Footfall",
    description:
      "Connected to Express Highway Inn and Sampan Condominium within the ~100 Katha Sampan Business District.",
  },
  {
    title: "Industrial & Executive Catchment",
    description:
      "Serves surrounding manufacturing zones, corporate commuters, and regional residents seeking retail and healthcare.",
  },
];

export default function SampanTradeEmporiumClient() {
  const containerRef = useRef<HTMLElement>(null);
  const [selectedFloorId, setSelectedFloorId] = useState<string>("07-11");
  const [visitSubmitted, setVisitSubmitted] = useState(false);

  const selectedFloor =
    masterplanFloors.find((f) => f.id === selectedFloorId) ||
    masterplanFloors[0];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set([".line-mask", ".fade-up", ".hero-fade-up"], {
          y: 0,
          yPercent: 0,
          autoAlpha: 1,
        });

        const heroTl = gsap.timeline();
        heroTl
          .fromTo(
            ".hero-line-mask",
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.85,
              ease: "power3.out",
              stagger: 0.08,
            }
          )
          .from(
            ".hero-fade-up",
            {
              y: 12,
              autoAlpha: 0,
              duration: 0.45,
              ease: "power2.out",
              stagger: 0.06,
              clearProps: "transform",
            },
            0.15
          );

        gsap.utils.toArray<HTMLElement>("h2").forEach((heading) => {
          const lines = heading.querySelectorAll<HTMLElement>(".line-mask");
          if (!lines.length) return;
          gsap.fromTo(
            lines,
            { yPercent: 100 },
            {
              yPercent: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.08,
              scrollTrigger: {
                trigger: heading,
                start: "top 92%",
                once: true,
              },
            }
          );
        });

        gsap.utils
          .toArray<HTMLElement>(".fade-up:not(.hero-fade-up)")
          .forEach((el) => {
            gsap.fromTo(
              el,
              { y: 14, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.5,
                ease: "power2.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: el,
                  start: "top 92%",
                  once: true,
                },
              }
            );
          });

        const heroEl = document.getElementById("hero");
        if (heroEl) {
          gsap.fromTo(
            ".parallax-hero",
            { yPercent: 0 },
            {
              yPercent: 18,
              ease: "none",
              scrollTrigger: {
                trigger: heroEl,
                start: "top top",
                end: "bottom top",
                scrub: 1,
              },
            }
          );
        }
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [".line-mask", ".fade-up", ".hero-line-mask", ".hero-fade-up"],
          {
            y: 0,
            yPercent: 0,
            autoAlpha: 1,
          }
        );
        gsap.set(".parallax-hero", { y: 0, yPercent: 0 });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <main
      ref={containerRef}
      data-no-reveal
      className="bg-white text-neutral-900 antialiased selection:bg-[#006291] selection:text-white font-sans"
    >
      {/* ================= 01 / HERO ================= */}
      <section
        id="hero"
        className="relative min-h-[620px] lg:h-screen lg:max-h-[880px] flex flex-col justify-center overflow-hidden bg-[#0A1F2D] text-white pt-20 pb-10 border-b border-white/10"
      >
        {/* Full Architectural Render Background */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <div className="parallax-hero absolute inset-0 w-full h-[125%] -top-[10%]">
            <img
              src={HERO_IMAGE}
              alt="Sampan Trade Emporium Architectural Visualization"
              sizes="100vw"
              fetchPriority="high"
              loading="eager"
              className="w-full h-full object-cover object-[center_22%]"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,31,45,0.9)_0%,rgba(10,31,45,0.68)_48%,rgba(10,31,45,0.28)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,31,45,0.88)_0%,transparent_40%,rgba(10,31,45,0.35)_100%)]" />
        </div>

        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 my-auto">
          <div className="max-w-3xl space-y-5">
            <div className="hero-fade-up flex items-center gap-3">
              <span className="h-0.5 w-8 bg-[#B99A68]" />
              <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#B99A68]">
                THE SAMPAN BUSINESS DISTRICT
              </p>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              <span className="block overflow-hidden pb-1 -mb-1">
                <span className="hero-line-mask block">
                  Sampan Trade Emporium
                </span>
              </span>
            </h1>

            <p className="hero-fade-up max-w-xl text-base sm:text-lg text-neutral-200 leading-relaxed font-light">
              An integrated commercial destination for retail, corporate
              business, healthcare and lifestyle.
            </p>

            {/* Key Specifications Strip */}
            <div className="hero-fade-up pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-mono text-neutral-200">
              {heroStats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B99A68] shrink-0" />
                  <span>{stat}</span>
                </div>
              ))}
            </div>

            {/* Primary Actions */}
            <div className="hero-fade-up pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo("overview")}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#006291] hover:bg-[#0077B0] text-white font-mono text-xs font-bold uppercase tracking-[0.18em] px-7 py-4 transition-colors shadow-lg cursor-pointer"
              >
                <span>Explore Project</span>
                <FiArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("brochure")}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-[#0A1F2D]/60 hover:bg-white/10 hover:border-white/60 text-white font-mono text-xs font-bold uppercase tracking-[0.18em] px-7 py-4 backdrop-blur-md transition-colors cursor-pointer"
              >
                <span>Download Brochure</span>
                <FiArrowUpRight className="text-base text-[#B99A68]" />
              </button>
            </div>
          </div>
        </div>

        <p className="relative z-20 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16 pt-6 text-[11px] font-mono text-white/60">
          Architectural Visualization • Proposed Commercial Development
        </p>
      </section>

      {/* ================= 02 / PROJECT OVERVIEW ================= */}
      <section
        id="overview"
        className="scroll-mt-24 sm:scroll-mt-28 bg-white py-20 lg:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="fade-up flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#006291]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#006291]">
                  02 / Project Overview
                </p>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-950 leading-[1.08]">
                <div className="overflow-hidden pb-1 -mb-1">
                  <div className="line-mask">Commercial anchor of</div>
                </div>
                <div className="overflow-hidden mt-1 pb-1 -mb-1">
                  <div className="line-mask text-[#006291]">
                    the 3-in-1 district.
                  </div>
                </div>
              </h2>

              <p className="fade-up text-base text-neutral-600 leading-relaxed">
                Sampan Trade Emporium is the planned commercial tower within the
                integrated Sampan Business District at Kanchpur, positioned
                alongside Express Highway Inn and Sampan Condominium on the
                Dhaka–Chattogram Highway.
              </p>

              <p className="fade-up text-base text-neutral-600 leading-relaxed">
                Designed to bring retail showrooms, lifestyle entertainment,
                corporate offices, and specialist healthcare together under one
                vertical structure, the project serves industrial professionals,
                regional residents, and highway travelers.
              </p>
            </div>

            {/* Architecture & Specification Metrics Grid */}
            <div className="fade-up lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#F5F7F9] border border-neutral-200 p-6 space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#006291]">
                  Land Footprint
                </span>
                <p className="text-2xl font-bold text-neutral-950">
                  Approx. 20 Katha
                </p>
                <p className="text-sm text-neutral-600">
                  Part of the ~100 Katha Sampan Business District
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F7F9] border border-neutral-200 p-6 space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#006291]">
                  Proposed Structure
                </span>
                <p className="text-2xl font-bold text-neutral-950">
                  B1 + B2 + G + 11
                </p>
                <p className="text-sm text-neutral-600">
                  14 proposed storeys plus rooftop leisure deck
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F7F9] border border-neutral-200 p-6 space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#006291]">
                  Strategic Corridor
                </span>
                <p className="text-2xl font-bold text-neutral-950">Kanchpur</p>
                <p className="text-sm text-neutral-600">
                  Near Kanchpur Bridge, Dhaka–Chattogram Highway
                </p>
              </div>

              <div className="rounded-2xl bg-[#F5F7F9] border border-neutral-200 p-6 space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#006291]">
                  Developer Credential
                </span>
                <p className="text-2xl font-bold text-neutral-950">
                  REHAB 1257/2012
                </p>
                <p className="text-sm text-neutral-600">
                  Developed by Sampan Developments Limited
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 03 / COMMERCIAL OPPORTUNITIES ================= */}
      <section
        id="opportunities"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#F5F7F9] py-20 lg:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="fade-up flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-[#006291]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#006291]">
                  03 / Commercial Opportunities
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-950 leading-[1.08]">
                <div className="overflow-hidden pb-1 -mb-1">
                  <div className="line-mask">Four vertical zones</div>
                </div>
                <div className="overflow-hidden mt-1 pb-1 -mb-1">
                  <div className="line-mask text-[#006291]">
                    built for demand.
                  </div>
                </div>
              </h2>
            </div>
            <p className="fade-up max-w-md text-base text-neutral-600 leading-relaxed">
              Planned floor zoning separates high-footfall retail and dining
              from corporate suites and specialist healthcare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commercialOpportunities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={idx}
                  className="fade-up rounded-2xl bg-white border border-neutral-200 p-6 flex flex-col justify-between space-y-5 hover:border-[#006291]/50 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-[#006291]/10 text-[#006291] flex items-center justify-center">
                        <Icon className="text-lg" />
                      </div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B99A68]">
                        {item.floors}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-neutral-950 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 04 / INTERACTIVE VERTICAL MASTERPLAN ================= */}
      <section
        id="masterplan"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#0A1F2D] text-white py-20 lg:py-24 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="fade-up flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-[#B99A68]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#B99A68]">
                  04 / Vertical Masterplan
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                <div className="overflow-hidden pb-1 -mb-1">
                  <div className="line-mask">Proposed floor-by-floor</div>
                </div>
                <div className="overflow-hidden mt-1 pb-1 -mb-1">
                  <div className="line-mask text-[#B99A68]">allocation.</div>
                </div>
              </h2>
            </div>
            <p className="fade-up max-w-md text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
              Select any floor group to inspect the proposed zoning for retail,
              entertainment, corporate offices, healthcare, and rooftop leisure.
            </p>
          </div>

          <div className="fade-up grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Floor Stack Diagram */}
            <div className="lg:col-span-6 space-y-2.5">
              {masterplanFloors.map((floor) => {
                const isSelected = floor.id === selectedFloor.id;
                return (
                  <button
                    key={floor.id}
                    type="button"
                    onClick={() => setSelectedFloorId(floor.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left rounded-xl p-4 sm:px-5 border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? "bg-[#006291] border-[#B99A68] text-white shadow-lg"
                        : "bg-white/[0.04] border-white/10 text-neutral-200 hover:bg-white/[0.08] hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`w-20 shrink-0 font-mono text-xs font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg text-center ${
                          isSelected
                            ? "bg-white/15 text-[#B99A68]"
                            : "bg-black/30 text-[#B99A68]"
                        }`}
                      >
                        {floor.level}
                      </span>
                      <span className="font-semibold text-sm sm:text-base truncate">
                        {floor.title}
                      </span>
                    </div>
                    <FiArrowRight
                      className={`shrink-0 text-base transition-transform duration-200 ${
                        isSelected
                          ? "text-[#B99A68] translate-x-0.5"
                          : "text-white/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Adjacent Information Panel */}
            <div className="lg:col-span-6 rounded-2xl bg-white/[0.05] border border-white/15 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#B99A68]/20 border border-[#B99A68]/40 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#B99A68]">
                  Level: {selectedFloor.level}
                </span>
                <span className="font-mono text-xs uppercase tracking-wider text-neutral-300">
                  {selectedFloor.category}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {selectedFloor.title}
                </h3>
                <p className="text-base text-neutral-300 leading-relaxed font-light">
                  {selectedFloor.summary}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#B99A68]">
                  Planned Highlights
                </p>
                <ul className="space-y-2.5">
                  {selectedFloor.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-neutral-200"
                    >
                      <FaCheckCircle className="text-[#B99A68] text-sm mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="pt-4 border-t border-white/10 text-xs font-mono text-neutral-400">
                Note: All floor allocations are proposed and subject to final
                architectural schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 05 / COMMERCIAL SPACE OPTIONS ================= */}
      <section
        id="spaces"
        className="scroll-mt-24 sm:scroll-mt-28 bg-white py-20 lg:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="fade-up flex items-center gap-3 mb-3">
                <span className="h-0.5 w-8 bg-[#006291]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#006291]">
                  05 / Commercial Space Options
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-950 leading-[1.08]">
                <div className="overflow-hidden pb-1 -mb-1">
                  <div className="line-mask">Retail &amp; food court</div>
                </div>
                <div className="overflow-hidden mt-1 pb-1 -mb-1">
                  <div className="line-mask text-[#006291]">
                    unit categories.
                  </div>
                </div>
              </h2>
            </div>
            <p className="fade-up max-w-md text-base text-neutral-600 leading-relaxed">
              Flexible modular categories designed for kiosks, boutique outlets,
              and full-scale showrooms. Units can be combined (e.g., A+B, B+C)
              for larger footprints.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {unitCategories.map((unit, idx) => (
              <div
                key={idx}
                className={`fade-up relative overflow-hidden rounded-2xl border p-6 flex flex-col justify-between space-y-5 transition-colors shadow-xs ${unit.cardClass}`}
              >
                <div className={`absolute top-0 left-0 right-0 h-1 ${unit.barClass}`} />
                <div className="space-y-2.5 pt-1">
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${unit.badgeClass}`}
                  >
                    {unit.type}
                  </span>
                  <h3 className={`text-xl font-bold ${unit.titleClass}`}>
                    {unit.grade}
                  </h3>
                  <p className={`text-2xl font-bold font-mono pt-1 ${unit.sizeClass}`}>
                    {unit.size}
                  </p>
                </div>
                <p
                  className={`text-sm leading-relaxed pt-3 border-t ${unit.descClass}`}
                >
                  {unit.use}
                </p>
              </div>
            ))}
          </div>

          <p className="fade-up mt-6 text-xs font-mono text-neutral-500">
            Sizes represent Sampan Trade Emporium retail &amp; food court unit
            categories. Contact our sales team to confirm current availability.
          </p>
        </div>
      </section>

      {/* ================= 06 / BUILDING AMENITIES ================= */}
      <section
        id="amenities"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#F5F7F9] py-20 lg:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-2xl mb-12">
            <div className="fade-up flex items-center gap-3 mb-3">
              <span className="h-0.5 w-8 bg-[#006291]" />
              <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#006291]">
                06 / Building Amenities
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-950 leading-[1.08]">
              <div className="overflow-hidden pb-1 -mb-1">
                <div className="line-mask">Planned commercial</div>
              </div>
              <div className="overflow-hidden mt-1 pb-1 -mb-1">
                <div className="line-mask text-[#006291]">
                  infrastructure.
                </div>
              </div>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {buildingAmenities.map((amenity, idx) => {
              const Icon = amenity.icon;
              return (
                <div
                  key={idx}
                  className="fade-up rounded-2xl bg-white border border-neutral-200 p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#006291]/10 text-[#006291] flex items-center justify-center shrink-0">
                    <Icon className="text-lg" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-bold text-neutral-950">
                      {amenity.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed">
                      {amenity.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 07 / 3-IN-1 ECOSYSTEM ================= */}
      <section
        id="ecosystem"
        className="scroll-mt-24 sm:scroll-mt-28 bg-white py-20 lg:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="fade-up lg:col-span-7">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 group">
                <img
                  src={ECOSYSTEM_IMAGE}
                  alt="The Sampan 3-in-1 Ecosystem Architectural Visualization"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute bottom-3 left-3 rounded-lg bg-black/75 backdrop-blur-sm px-3 py-1.5 font-mono text-[11px] text-white">
                  Architectural Visualization • The Sampan 3-in-1 Ecosystem
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="fade-up flex items-center gap-3">
                  <span className="h-0.5 w-8 bg-[#006291]" />
                  <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#006291]">
                    07 / 3-in-1 Ecosystem
                  </p>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 leading-tight">
                  <div className="overflow-hidden pb-1 -mb-1">
                    <div className="line-mask">Connected to hospitality</div>
                  </div>
                  <div className="overflow-hidden mt-1 pb-1 -mb-1">
                    <div className="line-mask text-[#006291]">
                      &amp; serviced living.
                    </div>
                  </div>
                </h2>
                <p className="fade-up text-base text-neutral-600 leading-relaxed">
                  Spanning approximately 100 Katha at Kanchpur, the Sampan
                  Business District integrates commercial retail, 24/7 highway
                  hospitality, and serviced apartments into one destination.
                </p>
              </div>

              <div className="fade-up border-t border-neutral-200 divide-y divide-neutral-200">
                {ecosystemPillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-base font-bold text-neutral-950">
                        {pillar.name}
                      </h3>
                      <p className="text-sm text-neutral-600">{pillar.role}</p>
                      <p className="text-xs font-mono text-[#006291] mt-0.5">
                        {pillar.land}
                      </p>
                    </div>
                    {pillar.href && (
                      <Link
                        href={pillar.href}
                        className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-neutral-300 hover:border-[#006291] px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-900 hover:text-[#006291] transition-colors"
                      >
                        <span>View</span>
                        <FiArrowUpRight className="text-sm" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 08 / LOCATION & CONNECTIVITY ================= */}
      <section
        id="location"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#F5F7F9] py-20 lg:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="fade-up flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#006291]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#006291]">
                  08 / Location &amp; Connectivity
                </p>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-950 leading-[1.08]">
                <div className="overflow-hidden pb-1 -mb-1">
                  <div className="line-mask">Strategic highway</div>
                </div>
                <div className="overflow-hidden mt-1 pb-1 -mb-1">
                  <div className="line-mask text-[#006291]">
                    access at Kanchpur.
                  </div>
                </div>
              </h2>

              <div className="fade-up flex items-start gap-3 text-base text-neutral-700">
                <FaMapMarkerAlt className="text-[#006291] text-lg mt-1 shrink-0" />
                <div>
                  <p className="font-bold text-neutral-950">
                    Sampan Trade Emporium
                  </p>
                  <p className="text-neutral-600">
                    Kanchpur, near Kanchpur Bridge, Dhaka–Chattogram Highway
                  </p>
                </div>
              </div>

              <div className="fade-up grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {locationHighlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white border border-neutral-200 p-4 space-y-1"
                  >
                    <h3 className="text-sm font-bold text-neutral-950">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="fade-up lg:col-span-6">
              <div className="rounded-2xl bg-white border border-neutral-200 p-6 space-y-5 shadow-sm">
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-950">
                  Find us on the map
                </h3>
                <div className="relative h-[360px] sm:h-[400px] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
                  <iframe
                    title="Sampan Trade Emporium Location Map"
                    src={MAP_EMBED_URL}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  />
                </div>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between rounded-xl bg-[#006291] hover:bg-[#0077B0] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors"
                >
                  <span>Get Directions</span>
                  <FiArrowUpRight className="text-base" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 09 / DOWNLOAD BROCHURE ================= */}
      <section
        id="brochure"
        className="scroll-mt-24 sm:scroll-mt-28 bg-[#0A1F2D] text-white py-16 lg:py-20 border-b border-white/10"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="fade-up rounded-2xl bg-white/[0.04] border border-white/15 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <FaFileAlt className="text-[#B99A68] text-sm" />
                <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#B99A68]">
                  09 / Project Documentation
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Download the Sampan Trade Emporium Brochure
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                Get the complete 3-in-1 Ecosystem architectural overview,
                proposed floor allocation, and unit category details in PDF
                format.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <a
                href={BROCHURE_PDF_URL}
                download="Sampan-Trade-Emporium-3-in-1-Brochure.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#B99A68] hover:bg-[#cbb082] text-neutral-950 px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                <FiDownload className="text-base" />
                <span>Download Brochure</span>
              </a>

              <a
                href="tel:+8801906896327"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 hover:border-white px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors"
              >
                <FaPhoneAlt className="text-[#B99A68] text-xs" />
                <span>+880 1906-896327</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 10 / BOOK A VISIT ================= */}
      <section
        id="visit"
        className="scroll-mt-24 sm:scroll-mt-28 bg-white py-20 lg:py-24 border-b border-neutral-200"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-2xl bg-[#F5F7F9] border border-neutral-200 p-6 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="fade-up flex items-center gap-3">
                  <span className="h-0.5 w-8 bg-[#006291]" />
                  <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#006291]">
                    10 / Book a Visit
                  </p>
                </div>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 leading-tight">
                  <div className="overflow-hidden pb-1 -mb-1">
                    <div className="line-mask">Schedule a site tour</div>
                  </div>
                  <div className="overflow-hidden mt-1 pb-1 -mb-1">
                    <div className="line-mask text-[#006291]">
                      or unit enquiry.
                    </div>
                  </div>
                </h2>

                <p className="fade-up text-base text-neutral-600 leading-relaxed">
                  Speak with our commercial property team regarding retail unit
                  categories, corporate floor availability, or a guided visit to
                  the Kanchpur site.
                </p>

                <div className="fade-up space-y-2.5 pt-2 text-sm text-neutral-700">
                  <div className="flex items-center gap-2.5">
                    <FaCheckCircle className="text-[#006291] shrink-0" />
                    <span>Commercial retail &amp; food court unit enquiries</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FaCheckCircle className="text-[#006291] shrink-0" />
                    <span>Corporate &amp; healthcare floor consultations</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <FaCheckCircle className="text-[#006291] shrink-0" />
                    <span>Guided Kanchpur site inspection</span>
                  </div>
                </div>
              </div>

              <div className="fade-up lg:col-span-6 rounded-2xl bg-white border border-neutral-200 p-6 sm:p-8 shadow-sm">
                {visitSubmitted ? (
                  <div className="py-12 text-center space-y-4">
                    <FaCheckCircle className="text-4xl text-[#006291] mx-auto" />
                    <h3 className="text-2xl font-bold text-neutral-950">
                      Enquiry Received
                    </h3>
                    <p className="text-sm text-neutral-600 max-w-sm mx-auto">
                      Thank you for your interest in Sampan Trade Emporium. Our
                      team will contact you shortly.
                    </p>
                  </div>
                ) : (
                  <EnquiryForm
                    enquiryType="site-visit"
                    onSuccess={() => setVisitSubmitted(true)}
                    details={{ projectName: "Sampan Trade Emporium" }}
                    className="space-y-4 text-xs font-mono"
                  >
                    <div className="border-b border-neutral-200 pb-3">
                      <h3 className="text-base font-bold text-neutral-950 font-sans">
                        Book a Visit / Request Brochure
                      </h3>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="te-name"
                        className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="te-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-[#F5F7F9] border border-neutral-300 focus:border-[#006291] px-4 py-3 text-sm font-sans text-neutral-950 outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="te-phone"
                        className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="te-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full rounded-xl bg-[#F5F7F9] border border-neutral-300 focus:border-[#006291] px-4 py-3 text-sm font-sans text-neutral-950 outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="te-email"
                        className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                      >
                        Email Address
                      </label>
                      <input
                        id="te-email"
                        name="email"
                        type="email"
                        placeholder="name@company.com"
                        className="w-full rounded-xl bg-[#F5F7F9] border border-neutral-300 focus:border-[#006291] px-4 py-3 text-sm font-sans text-neutral-950 outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="te-notes"
                        className="text-neutral-700 font-bold uppercase tracking-wider text-[11px]"
                      >
                        Preferred Unit or Enquiry Note
                      </label>
                      <textarea
                        id="te-notes"
                        name="notes"
                        rows={3}
                        placeholder="e.g., Category C (300 sq. ft.) retail inquiry or site visit date"
                        className="w-full rounded-xl bg-[#F5F7F9] border border-neutral-300 focus:border-[#006291] px-4 py-3 text-sm font-sans text-neutral-950 outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#006291] hover:bg-[#0077B0] text-white font-mono text-xs font-bold uppercase tracking-[0.2em] py-4 transition-colors shadow-sm cursor-pointer"
                    >
                      Request a Site Visit
                    </button>
                  </EnquiryForm>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
