"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FiArrowUpRight, FiCompass } from "react-icons/fi";

interface ConnectivityItem {
  id: string;
  stat: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

type MapCategory = "All Locations" | "Education" | "Transport" | "Daily Essentials";

interface MapDestination {
  id: string;
  name: string;
  shortLabel: string;
  category: Exclude<MapCategory, "All Locations">;
  categoryEyebrow: string;
  distance: string;
  travelTime: string;
  description: string;
  image: string;
  directionsUrl: string;
  iconType: "metro" | "university" | "airport" | "highway" | "bank";
  x: number;
  y: number;
  routePath: string;
}

const ORIGIN_XY: [number, number] = [205.9, 468.9];

const CONNECTIVITY_ITEMS: ConnectivityItem[] = [
  {
    id: "metro-rail",
    stat: "20 min",
    title: "Uttara Metro Rail",
    description: "Convenient access to Dhaka's metro network.",
    image: "/images/our-divisions/sampan-metro-square/metro-rail.jpeg",
    alt: "Uttara Metro Rail connectivity from Sampan Metro Square",
  },
  {
    id: "universities",
    stat: "8+",
    title: "Nearby Universities",
    description: "Surrounded by universities and educational institutions.",
    image: "/images/our-divisions/sampan-metro-square/university.jpeg",
    alt: "Universities and educational institutions near Ashulia Model Town",
  },
  {
    id: "banking",
    stat: "5+",
    title: "Banking Institutions",
    description: "Easy access to everyday banking services.",
    image: "/images/our-divisions/sampan-metro-square/bank.jpg",
    alt: "Banking institutions near Sampan Metro Square",
  },
  {
    id: "highway-airport",
    stat: "Well Connected",
    title: "Highway & Airport Access",
    description: "Road connectivity to key destinations across Dhaka.",
    image: "/images/our-divisions/sampan-metro-square/airport.jpeg",
    alt: "Highway and airport connectivity from Ashulia Model Town",
  },
];

const CATEGORIES: MapCategory[] = [
  "All Locations",
  "Education",
  "Transport",
  "Daily Essentials",
];

// Projected into 1600x1000 matching neighbourhood-map-desktop.webp & neighbourhood-map-mobile.webp
const MAP_DESTINATIONS: MapDestination[] = [
  {
    id: "uttara-metro",
    name: "Uttara Metro Rail",
    shortLabel: "Metro Rail",
    category: "Transport",
    categoryEyebrow: "TRANSPORT & CONNECTIVITY",
    distance: "6.5 km",
    travelTime: "20 min",
    description:
      "Convenient road access via Birulia Bridge to MRT Line 6 at Uttara North Metro Station.",
    image: "/images/our-divisions/sampan-metro-square/metro-rail.jpeg",
    directionsUrl:
      "https://www.google.com/maps/dir/23.8704,90.3148/23.86931,90.36755",
    iconType: "metro",
    x: 939.8,
    y: 486.7,
    routePath:
      "M205.9 469 L170 466.2 L169.6 461.1 L135.8 455.4 L149.8 583.4 L149.3 639 L156.8 680 L299.4 670.8 L367.2 678.9 L389.6 692.4 L422.8 730.8 L435.1 735.3 L471.8 735 L571.6 789.5 L579.8 769.9 L676.7 635.2 L697.3 648.6 L900.6 679.6 L917.5 550.7 L933.7 514.6 L938.4 486.6",
  },
  {
    id: "daffodil",
    name: "Daffodil International University",
    shortLabel: "Daffodil Univ.",
    category: "Education",
    categoryEyebrow: "EDUCATION",
    distance: "1.8 km",
    travelTime: "4 min",
    description:
      "Daffodil Smart City campus in Birulia, just north-east of Ashulia Model Town.",
    image: "/images/our-divisions/sampan-metro-square/university.jpeg",
    directionsUrl:
      "https://www.google.com/maps/dir/23.8704,90.3148/23.87909,90.32148",
    iconType: "university",
    x: 298.9,
    y: 326.4,
    routePath:
      "M205.9 469 L202.9 468.8 L208.9 375.8 L281.1 383.5 L291.1 387.1 L296.7 391.6 L295 383.9 L296 362 L293.6 361.6 L296.5 326.1",
  },
  {
    id: "city-university",
    name: "City University",
    shortLabel: "City Univ.",
    category: "Education",
    categoryEyebrow: "EDUCATION",
    distance: "0.7 km",
    travelTime: "2 min",
    description:
      "Khagan permanent campus situated immediately northwest of Ashulia Model Town.",
    image: "/images/our-divisions/sampan-metro-square/university.jpeg",
    directionsUrl:
      "https://www.google.com/maps/dir/23.8704,90.3148/23.87275,90.3095",
    iconType: "university",
    x: 132.2,
    y: 430.3,
    routePath:
      "M205.9 469 L170 466.2 L169.6 461.1 L158.7 458.7 L135.8 455.4 L138.9 435.8 L132.5 436.1",
  },
  {
    id: "eastern-uni",
    name: "Eastern University",
    shortLabel: "Eastern Univ.",
    category: "Education",
    categoryEyebrow: "EDUCATION",
    distance: "0.8 km",
    travelTime: "2 min",
    description:
      "Located directly within Ashulia Model Town, a two-minute drive from the site.",
    image: "/images/our-divisions/sampan-metro-square/university.jpeg",
    directionsUrl:
      "https://www.google.com/maps/dir/23.8704,90.3148/23.86643,90.31461",
    iconType: "university",
    x: 203.3,
    y: 575.0,
    routePath:
      "M205.9 469 L202.9 468.8 L201.9 482.8 L228.8 484.7 L225.1 538.7 L208.2 537.3",
  },
  {
    id: "birulia-bridge",
    name: "Birulia Bridge & Highway Corridor",
    shortLabel: "Highways",
    category: "Transport",
    categoryEyebrow: "TRANSPORT & CONNECTIVITY",
    distance: "5.1 km",
    travelTime: "5 min",
    description:
      "Key river crossing linking Ashulia Model Town directly with Uttara and Mirpur corridors.",
    image: "/images/our-divisions/sampan-metro-square/airport.jpeg",
    directionsUrl:
      "https://www.google.com/maps/dir/23.8704,90.3148/23.85181,90.3388",
    iconType: "highway",
    x: 539.8,
    y: 773.6,
    routePath:
      "M205.9 469 L170 466.2 L169.6 461.1 L135.8 455.4 L135.7 472.3 L144 516.3 L149.8 583.4 L151.8 614.5 L149.3 639 L156.8 680 L187.5 675.6 L231.6 676.8 L299.4 670.8 L322.6 671.6 L367.2 678.9 L378.7 683.3 L389.6 692.4 L422.8 730.8 L435.1 735.3 L453.1 732.4 L471.8 735 L502 754.1 L539.8 773.7",
  },
  {
    id: "airport",
    name: "Hazrat Shahjalal International Airport",
    shortLabel: "Int'l Airport",
    category: "Transport",
    categoryEyebrow: "TRANSPORT & CONNECTIVITY",
    distance: "12 km",
    travelTime: "25 min",
    description:
      "Dhaka's international air gateway, accessible via Abdullahpur and Airport Road.",
    image: "/images/our-divisions/sampan-metro-square/airport.jpeg",
    directionsUrl:
      "https://www.google.com/maps/dir/23.8704,90.3148/23.84314,90.4053",
    iconType: "airport",
    x: 1465,
    y: 880,
    routePath:
      "M205.9 469 L135.8 455.4 L153.2 394.2 L135.9 288 L151.8 213.8 L352.3 136.7 L456 75.2 L455.1 57.5 L434 23 L860.1 111.1 L957.1 77.3 L1046.3 79.2 L1104 29.7 L1125.8 20.6 L1147.3 24.7 L1183.9 45.4 L1227.4 108.5 L1240.3 147.8 L1285.9 315.7 L1261.8 322.8 L1264.6 403.9 L1399.6 399.2 L1397.6 628.1 L1532.1 829.5 L1488.6 861.2",
  },
  {
    id: "banks-essentials",
    name: "Nearby Banks & Schools",
    shortLabel: "Banks & Schools",
    category: "Daily Essentials",
    categoryEyebrow: "DAILY ESSENTIALS",
    distance: "1.2 km",
    travelTime: "3 min",
    description:
      "5+ commercial bank branches, 16+ schools and everyday services along Ashulia Model Town road.",
    image: "/images/our-divisions/sampan-metro-square/bank.jpg",
    directionsUrl: "https://maps.app.goo.gl/3JKeytsHT6AzjtCt5",
    iconType: "bank",
    x: 112,
    y: 528,
    routePath: "M205.9 469 L170 466.2 L135.8 455.4 L144 504.9",
  },
];

function MarkerIcon({
  type,
  color,
}: {
  type: MapDestination["iconType"];
  color: string;
}) {
  switch (type) {
    case "metro":
      return (
        <g
          transform="translate(-10, -10) scale(0.83)"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="3" width="16" height="14" rx="3" />
          <path d="M4 11h16" />
          <path d="M12 3v8" />
          <circle cx="8" cy="14" r="1" fill={color} />
          <circle cx="16" cy="14" r="1" fill={color} />
          <path d="M8 17l-2 4" />
          <path d="M16 17l2 4" />
        </g>
      );
    case "university":
      return (
        <g
          transform="translate(-10, -10) scale(0.83)"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </g>
      );
    case "airport":
      return (
        <g
          transform="translate(-10, -10) scale(0.83)"
          fill="none"
          stroke={color}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </g>
      );
    case "highway":
      return (
        <g
          transform="translate(-10, -10) scale(0.83)"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 19L8 5" />
          <path d="M16 5l4 14" />
          <path d="M12 6v3" />
          <path d="M12 13v4" />
        </g>
      );
    case "bank":
      return (
        <g
          transform="translate(-10, -10) scale(0.83)"
          fill="none"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 21h18" />
          <path d="M3 10h18" />
          <path d="M5 6l7-3 7 3" />
          <path d="M4 10v11" />
          <path d="M20 10v11" />
          <path d="M8 14v3" />
          <path d="M12 14v3" />
          <path d="M16 14v3" />
        </g>
      );
  }
}

export default function SampanMetroSquareConnectivity() {
  const [activeCategory, setActiveCategory] = useState<MapCategory>("All Locations");
  const [selectedId, setSelectedId] = useState<string>("uttara-metro");
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  const mapWrapperRef = useRef<HTMLDivElement | null>(null);
  const routePathRef = useRef<SVGPathElement | null>(null);
  const pulseRingRef = useRef<SVGCircleElement | null>(null);
  const pulseTweenRef = useRef<gsap.core.Tween | null>(null);

  const visibleDestinations = MAP_DESTINATIONS.filter(
    (d) => activeCategory === "All Locations" || d.category === activeCategory
  );
  const selected =
    MAP_DESTINATIONS.find((dest) => dest.id === selectedId) ?? MAP_DESTINATIONS[0];

  // Lazy-load map assets & pause pulsing animation when outside viewport
  useEffect(() => {
    const el = mapWrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsSectionVisible(true);
          pulseTweenRef.current?.play();
        } else {
          pulseTweenRef.current?.pause();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Subtle pulsing ring at Metro Square base (pauses outside viewport & respects reduced-motion)
  useEffect(() => {
    const ringEl = pulseRingRef.current;
    if (!ringEl || !isSectionVisible) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const tween = gsap.fromTo(
      ringEl,
      { attr: { r: 28 }, opacity: 0.55 },
      {
        attr: { r: 58 },
        opacity: 0,
        duration: 2.3,
        repeat: -1,
        ease: "power1.out",
      }
    );
    pulseTweenRef.current = tween;

    return () => {
      tween.kill();
      pulseTweenRef.current = null;
    };
  }, [isSectionVisible]);

  // Draw active SVG route along verified road network over 750ms
  useEffect(() => {
    const pathEl = routePathRef.current;
    if (!pathEl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isMobile =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 767px)").matches;

    const length = pathEl.getTotalLength();

    if (prefersReduced) {
      gsap.set(pathEl, { strokeDasharray: "none", strokeDashoffset: 0 });
      return;
    }

    gsap.killTweensOf(pathEl);
    gsap.fromTo(
      pathEl,
      { strokeDasharray: length, strokeDashoffset: length },
      {
        strokeDashoffset: 0,
        duration: isMobile ? 0.55 : 0.8,
        ease: "power2.out",
      }
    );
  }, [selected.id]);

  const handleCategoryChange = (cat: MapCategory) => {
    setActiveCategory(cat);
    if (cat === "All Locations") return;
    if (selected.category !== cat) {
      const firstMatch = MAP_DESTINATIONS.find((d) => d.category === cat);
      if (firstMatch) setSelectedId(firstMatch.id);
    }
  };

  return (
    <section
      id="connectivity"
      className="scroll-mt-24 bg-[#F7F6F2] text-[#123D30] py-20 lg:py-28 border-b border-[#E2E8E3]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Top Part: 4-Column Location & Connectivity Highlights */}
        <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#006247]">
            LOCATION &amp; CONNECTIVITY
          </p>
          <h2 className="text-[44px] sm:text-[52px] font-semibold leading-[1.08] tracking-tight text-[#123D30]">
            Closer to Everything That Matters.
          </h2>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#5C6862]">
            Located in Ashulia Model Town, Sampan Metro Square brings education, transportation and
            everyday essentials within easy reach.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {CONNECTIVITY_ITEMS.map((item) => (
            <article key={item.id} className="flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#E9ECE6]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="pt-5 space-y-1.5">
                <p className="text-[36px] xl:text-[42px] font-semibold leading-[1.08] tracking-tight text-[#006344]">
                  {item.stat}
                </p>
                <h3 className="text-[20px] sm:text-[21px] font-medium leading-snug text-[#123D30]">
                  {item.title}
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#5C6862] line-clamp-2">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Part: Lightweight 4-Layer Interactive Neighbourhood Map */}
        <div ref={mapWrapperRef} className="mt-20 lg:mt-24 pt-16 border-t border-[#E2E8E3]">
          <div className="max-w-2xl space-y-3 mb-7">
            <h3 className="text-[32px] sm:text-[40px] font-semibold leading-[1.1] tracking-tight text-[#123D30]">
              Everything Within Reach.
            </h3>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#5C6862]">
              Explore the connectivity, educational institutions and everyday conveniences
              surrounding Sampan Metro Square.
            </p>
          </div>

          {/* Horizontally Scrollable Category Filters */}
          <div
            role="tablist"
            aria-label="Filter nearby destinations by category"
            className="flex items-center gap-2.5 overflow-x-auto pb-3 mb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#006344] text-white"
                      : "bg-white text-[#123D30] hover:bg-[#E7ECE5]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* 65:35 Desktop Layout (Stacked on Mobile) */}
          <div className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-8 lg:gap-10 items-start">
            {/* Left (65%): 4-Layer Shared-Coordinate Map Container */}
            <div className="relative h-[400px] lg:h-[580px] w-full overflow-hidden rounded-2xl bg-[#F0F1E9] touch-pan-y">
              {/* Layer 1 — Responsive Static WebP Map (lazy-loaded near viewport) */}
              {isSectionVisible && (
                <picture className="pointer-events-none absolute inset-0 h-full w-full">
                  <source
                    media="(max-width: 767px)"
                    srcSet="/images/our-divisions/sampan-metro-square/neighbourhood-map-mobile.webp"
                  />
                  <img
                    src="/images/our-divisions/sampan-metro-square/neighbourhood-map-desktop.webp"
                    alt="Geographically accurate map of Ashulia Model Town, Turag River, Uttara and Airport"
                    className="h-full w-full object-cover object-center select-none"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              )}

              {/* Layers 2, 3 & 4 — Shared 1600x1000 SVG Coordinate Overlay */}
              <svg
                viewBox="0 0 1600 1000"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
                role="img"
                aria-label="Interactive routes and landmarks around Sampan Metro Square"
              >
                {/* Layer 2 — Animated SVG Route along verified road network */}
                <path
                  ref={routePathRef}
                  key={selected.id}
                  d={selected.routePath}
                  fill="none"
                  stroke="#006344"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Layer 4 — Metro Square Architectural Marker + Subtle Pulsing Ring */}
                <g transform={`translate(${ORIGIN_XY[0]}, ${ORIGIN_XY[1]})`}>
                  <circle
                    ref={pulseRingRef}
                    cx="0"
                    cy="0"
                    r="28"
                    fill="none"
                    stroke="#006344"
                    strokeWidth="2.5"
                    opacity="0.45"
                  />
                  <image
                    href="/images/our-divisions/sampan-metro-square/metro-square-marker.webp"
                    x="-46"
                    y="-82"
                    width="92"
                    height="104"
                  />
                  <rect
                    x="-84"
                    y="16"
                    width="168"
                    height="26"
                    rx="13"
                    fill="#123D30"
                  />
                  <text
                    x="0"
                    y="33"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                  >
                    Sampan Metro Square
                  </text>
                </g>

                {/* Layer 3 — Interactive Destination Markers (Circular icons + labels below) */}
                {visibleDestinations.map((dest) => {
                  const isSelected = dest.id === selected.id;
                  const labelW = dest.shortLabel.length * 8.2 + 18;
                  return (
                    <g
                      key={dest.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSelected}
                      aria-label={`Select ${dest.name}`}
                      onClick={() => setSelectedId(dest.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(dest.id);
                        }
                      }}
                      transform={`translate(${dest.x}, ${dest.y})`}
                      className="cursor-pointer focus:outline-none"
                      style={{
                        opacity: isSelected ? 1 : 0.85,
                        transition: "opacity 250ms ease",
                      }}
                    >
                      {/* Invisible larger touch target for mobile accessibility */}
                      <circle cx="0" cy="0" r="34" fill="transparent" />

                      <circle
                        cx="0"
                        cy="0"
                        r={isSelected ? 24 : 21}
                        fill={isSelected ? "#006344" : "#F0F1E9"}
                        stroke={isSelected ? "#006344" : "#006344"}
                        strokeWidth={isSelected ? 0 : 1.75}
                      />

                      <MarkerIcon
                        type={dest.iconType}
                        color={isSelected ? "#FFFFFF" : "#006344"}
                      />

                      <rect
                        x={-labelW / 2}
                        y="28"
                        width={labelW}
                        height="22"
                        rx="6"
                        fill={isSelected ? "#123D30" : "rgba(240, 241, 233, 0.92)"}
                      />
                      <text
                        x="0"
                        y="43"
                        textAnchor="middle"
                        fill={isSelected ? "#FFFFFF" : "#123D30"}
                        fontSize="12.5"
                        fontWeight="600"
                        fontFamily="ui-sans-serif, system-ui, sans-serif"
                      >
                        {dest.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Compass */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#006344]"
                title="North"
              >
                <FiCompass className="text-base" />
              </div>
            </div>

            {/* Right (35%): Destination Photograph & Details Panel */}
            <div className="flex flex-col space-y-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#E5EAE4]">
                <img
                  key={selected.id}
                  src={selected.image}
                  alt={selected.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-opacity duration-500 ease-in-out motion-reduce:transition-none"
                />
              </div>

              <div className="space-y-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#006247]">
                  {selected.categoryEyebrow}
                </p>

                <h4 className="text-[26px] sm:text-[30px] font-semibold leading-tight tracking-tight text-[#123D30]">
                  {selected.name}
                </h4>

                <dl className="grid grid-cols-2 gap-6 pt-1 border-t border-[#E2E8E3]">
                  <div className="pt-4">
                    <dd className="text-[28px] sm:text-[32px] font-semibold leading-none text-[#006344]">
                      {selected.travelTime}
                    </dd>
                    <dt className="mt-1.5 text-xs text-[#5C6862]">Estimated travel time</dt>
                  </div>
                  <div className="pt-4">
                    <dd className="text-[28px] sm:text-[32px] font-semibold leading-none text-[#006344]">
                      {selected.distance}
                    </dd>
                    <dt className="mt-1.5 text-xs text-[#5C6862]">Approximate distance</dt>
                  </div>
                </dl>

                <p className="text-[15px] leading-relaxed text-[#5C6862]">
                  {selected.description}
                </p>

                <a
                  href={selected.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#006344] hover:text-[#123D30] transition-colors"
                >
                  <span>View directions</span>
                  <FiArrowUpRight className="text-base" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-10 text-xs text-[#5C6862]">
          Travel times and distances are approximate and should be verified prior to final decision.
        </p>
      </div>
    </section>
  );
}
