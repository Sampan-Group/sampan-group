"use client";

import React, { useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

interface AmenityItem {
  id: string;
  title: string;
  dayImage: string;
  nightImage: string;
}

const POOL_AMENITY: AmenityItem = {
  id: "rooftop-pool",
  title: "Rooftop Swimming Pool",
  dayImage:
    "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Rooftop_Pool_Day.webp",
  nightImage:
    "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Rooftop_Pool_Night.webp",
};

const STACKED_RIGHT_AMENITIES: AmenityItem[] = [
  {
    id: "drone-pad",
    title: "Future-Ready Drone Landing Pad",
    dayImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Drone_Landing_Pad_Day.webp",
    nightImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Drone_Landing_Pad_Night.webp",
  },
  {
    id: "gymnasium",
    title: "Modern Gymnasium",
    dayImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Gym_Green_View_Day.webp",
    nightImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Gym_Green_View_Night.webp",
  },
];

const GRID_AMENITIES: AmenityItem[] = [
  {
    id: "community-hall",
    title: "Community & Meeting Hall",
    dayImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Community_Hall_Windowless_Day.webp",
    nightImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Community_Hall_Windowless_Night.webp",
  },
  {
    id: "library",
    title: "Dedicated Library",
    dayImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Dedicated_Library_Day.webp",
    nightImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Dedicated_Library_Night.webp",
  },
  {
    id: "prayer-room",
    title: "Serene Prayer Room",
    dayImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Prayer_Room_Day.webp",
    nightImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Prayer_Room_Night.webp",
  },
  {
    id: "bbq-area",
    title: "Rooftop BBQ Area",
    dayImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_BBQ_Stations_Day.webp",
    nightImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_BBQ_Stations_Night.webp",
  },
  {
    id: "vertical-transit",
    title: "Vertical Transit & Corridors",
    dayImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Vertical_Transit_Corridors_Day.webp",
    nightImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Vertical_Transit_Corridors_Night.webp",
  },
  {
    id: "security-system",
    title: "Advanced Security System",
    dayImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Security_System_Day.webp",
    nightImage:
      "/images/our-divisions/sampan-metro-square/amenities/Metro_Square_Security_System_Night.webp",
  },
];

function AmenityGalleryCard({
  item,
  imageHeightClass,
  isFeatured = false,
  hoveredId,
  setHoveredId,
  isTappedNight,
  onToggleNight,
}: {
  item: AmenityItem;
  imageHeightClass: string;
  isFeatured?: boolean;
  hoveredId: string | null;
  setHoveredId: React.Dispatch<React.SetStateAction<string | null>>;
  isTappedNight: boolean;
  onToggleNight: (id: string) => void;
}) {
  const isNight = hoveredId === item.id || isTappedNight;

  return (
    <article
      onMouseEnter={() => setHoveredId(item.id)}
      onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
    >
      <div
        className={`relative w-full overflow-hidden rounded-2xl bg-[#14392B] ${imageHeightClass}`}
      >
        <img
          src={item.dayImage}
          alt={`${item.title} — Day view`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          src={item.nightImage}
          alt={`${item.title} — Night view`}
          loading="lazy"
          aria-hidden={!isNight}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[800ms] ease-in-out motion-reduce:transition-none ${
            isNight ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Subtle bottom gradient preserving upper image brightness */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.15) 28%, transparent 45%)",
          }}
        />

        {/* Minimal Sun/Moon indicator & mobile/keyboard toggle */}
        <button
          type="button"
          onClick={() => onToggleNight(item.id)}
          aria-pressed={isNight}
          aria-label={`Toggle ${isNight ? "day" : "night"} view for ${item.title}`}
          className={`absolute top-4 right-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-300 ${
            isNight
              ? "border-white/25 bg-[#103D32]/80 text-amber-200"
              : "border-white/25 bg-black/25 text-white hover:bg-black/40"
          }`}
        >
          {isNight ? (
            <FiMoon className="text-sm" aria-hidden="true" />
          ) : (
            <FiSun className="text-sm" aria-hidden="true" />
          )}
        </button>

        {/* Overlaid Amenity Title */}
        <h3
          className={`pointer-events-none absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 z-10 font-medium leading-snug tracking-tight text-white ${
            isFeatured ? "text-[22px] sm:text-[24px]" : "text-[18px] sm:text-[20px]"
          }`}
        >
          {item.title}
        </h3>
      </div>
    </article>
  );
}

export default function SampanMetroSquareAmenities() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tappedNightIds, setTappedNightIds] = useState<Record<string, boolean>>({});

  const toggleTapNight = (id: string) => {
    setTappedNightIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="amenities"
      className="scroll-mt-24 bg-[#0C281E] text-white py-20 lg:py-28 border-b border-white/10"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Split Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#A5D8BA]">
              BUILDING &amp; LIFESTYLE AMENITIES
            </p>
            <h2 className="text-[clamp(2.5rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Beyond Your Front Door.
            </h2>
          </div>

          <div className="max-w-md space-y-2.5">
            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-white/75">
              Discover thoughtfully planned spaces for relaxation, wellness, recreation and everyday
              convenience, designed to enrich life at Sampan Metro Square.
            </p>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-[#A5D8BA]">
              <FiSun className="text-sm" aria-hidden="true" />
              <span>Explore each space after dark by hovering over the image.</span>
            </p>
          </div>
        </div>

        {/* Architectural Bento Gallery */}
        <div className="space-y-6 lg:space-y-7">
          {/* Row 1: Featured Pool (7 cols desktop, spans 2 cols tablet) + Stacked Pair (5 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
            <div className="md:col-span-2 lg:col-span-7">
              <AmenityGalleryCard
                item={POOL_AMENITY}
                imageHeightClass="aspect-[16/10] lg:aspect-auto lg:h-[528px]"
                isFeatured
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
                isTappedNight={Boolean(tappedNightIds[POOL_AMENITY.id])}
                onToggleNight={toggleTapNight}
              />
            </div>

            <div className="md:col-span-2 lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6 lg:gap-7">
              {STACKED_RIGHT_AMENITIES.map((item) => (
                <AmenityGalleryCard
                  key={item.id}
                  item={item}
                  imageHeightClass="aspect-[16/10] lg:aspect-auto lg:h-[250px]"
                  hoveredId={hoveredId}
                  setHoveredId={setHoveredId}
                  isTappedNight={Boolean(tappedNightIds[item.id])}
                  onToggleNight={toggleTapNight}
                />
              ))}
            </div>
          </div>

          {/* Rows 2 & 3: Equal-sized 3-Column Editorial Grid (2-col on tablet) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {GRID_AMENITIES.map((item) => (
              <AmenityGalleryCard
                key={item.id}
                item={item}
                imageHeightClass="aspect-[16/10] lg:h-[280px] lg:aspect-auto"
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
                isTappedNight={Boolean(tappedNightIds[item.id])}
                onToggleNight={toggleTapNight}
              />
            ))}
          </div>
        </div>

        {/* Conceptual Visualisation Disclaimer */}
        <p className="mt-10 text-center text-xs text-white/60">
          Images are conceptual visualisations of proposed amenities. Final designs and specifications may vary.
        </p>
      </div>
    </section>
  );
}
