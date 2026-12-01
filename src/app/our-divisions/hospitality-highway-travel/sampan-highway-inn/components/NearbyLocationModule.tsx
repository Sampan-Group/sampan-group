"use client";

import Link from "next/link";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./NearbyLocationModule.module.css";

interface NearbySpot {
  id: string;
  name: string;
  type: string;
  proximity: string;
  comingSoon?: boolean;
  image: string;
  description: string;
  link: string;
  external?: boolean;
}

const nearbySpots: NearbySpot[] = [
  {
    id: "white-house",
    name: "Sampan White House & Motel",
    type: "Accommodation",
    proximity: "Adjacent to Highway Inn",
    image: "/images/projects/Sampan-White-House-&-Motel.png",
    description: "A sister hospitality property providing flexible stays, quiet rooms, and private parking.",
    link: "/our-divisions/hospitality-highway-travel/sampan-white-house",
  },
  {
    id: "sampan-mart",
    name: "Sampan Mart 24/7",
    type: "Shopping",
    proximity: "In Complex",
    image: "/images/our-divisions/sampan-mart/sampan-mart.png",
    description: "Highway retail super shop stocked with travel essentials, groceries, and fresh snacks.",
    link: "/our-divisions/retail-super-shops/sampan-mart",
  },
  {
    id: "filling-station",
    name: "Sampan Filling Station",
    type: "Fuel Station",
    proximity: "Adjacent to Highway Inn",
    image: "/images/our-divisions/sampan-highway-inn/latest/sampan-filling-station-bus-bay.webp",
    description: "Highway refuel, octane, and diesel station with dedicated vehicle bays.",
    link: "/our-divisions/automotive-fuel-mobility/sampan-filling-station",
  },
  {
    id: "lpg-station",
    name: "Sampan LPG Station",
    type: "LPG Station",
    proximity: "Adjacent to Highway Inn",
    image: "/images/our-divisions/lpg-filling-station/hero.jpeg",
    description: "LPG autogas conversion and dispenser refueling station.",
    link: "/our-divisions/automotive-fuel-mobility/sampan-lpg-filling-station",
  },
  {
    id: "sweet-box",
    name: "Sampan Sweet Box",
    type: "Sweets & Treats",
    proximity: "In Complex",
    image: "/images/facilities/highway_inn/sweet-shop.jpg",
    description: "Traditional mishti, fresh chhana sweets, gift boxes, and highway travel treats.",
    link: "/our-divisions/retail-super-shops/sampan-sweet-box",
  },
  {
    id: "short-drive-range",
    name: "Sampan Short Drive Range",
    type: "Recreation",
    proximity: "Adjacent to Highway Inn",
    comingSoon: true,
    image: "/images/our-divisions/sampan-golf-academy/range-hero.jpeg",
    description: "Upcoming short-game golf practice range and driving bays for travelers.",
    link: "/our-divisions/golf-zone/sampan-short-drive-range",
  },
  {
    id: "mini-sampan",
    name: "Mini Sampan Super Shop",
    type: "Convenience Store",
    proximity: "In Complex",
    image: "/images/our-divisions/mini-sampan-super-shop/Web-Banner-new.jpg",
    description: "Express retail kiosk for instant refreshments and travel accessories.",
    link: "/our-divisions/retail-super-shops/mini-sampan-super-shop",
  },
];

export default function NearbyLocationModule() {
  return (
    <section id="nearby" className="scroll-mt-24 sm:scroll-mt-28 relative overflow-hidden border-b border-[#061B2B]/10 bg-[#EEF5FA] py-24 text-[#061B2B] sm:py-32">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="fade-up flex items-center gap-3 mb-3">
              <span className="h-0.5 w-8 bg-[#C3161C]" />
              <p className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-[#005A91]">
                Around Sampan
              </p>
            </div>
            <h2 className={`${styles.heading} font-bold tracking-tight text-neutral-950 leading-[1.05]`}>
              <div className="overflow-hidden">
                <div className="line-mask">More to explore.</div>
              </div>
              <div className="overflow-hidden mt-1">
                <div className="line-mask text-[#005A91]">All close by.</div>
              </div>
            </h2>
          </div>
          <p className="fade-up max-w-md text-base text-neutral-600 leading-relaxed font-light">
            Discover nearby Sampan destinations, travel essentials, and convenient services along your journey.
          </p>
        </div>

        {/* Wide pairs frame a row of three, following the photo-led reference. */}
        <div className="grid auto-rows-[360px] grid-cols-1 gap-4 sm:auto-rows-[380px] sm:grid-cols-2 lg:auto-rows-[400px] lg:grid-cols-12 lg:gap-6">
          {nearbySpots.map((spot, index) => (
            <Link
              key={spot.id}
              href={spot.link}
              target={spot.external ? "_blank" : undefined}
              rel={spot.external ? "noopener noreferrer" : undefined}
              aria-labelledby={`nearby-${spot.id}-title`}
              aria-describedby={`nearby-${spot.id}-description`}
              className={`${styles.card} group relative isolate block rounded-2xl overflow-hidden bg-[#061B2B] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0069A8] ${index === 6 ? "sm:col-span-2 lg:col-span-6" : index >= 2 && index <= 4 ? "lg:col-span-4" : "lg:col-span-6"}`}
            >
                <div className="parallax-img absolute -top-[14%] left-0 h-[128%] w-full">
                  <img
                    src={spot.image}
                    alt={spot.name}
                    loading="lazy"
                    sizes={index >= 2 && index <= 4 ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" : "(max-width: 640px) 100vw, 50vw"}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 via-40% to-transparent" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border border-white/15 transition-colors duration-300 group-hover:border-[#FCB813]/80 group-focus-visible:border-[#FCB813]/80" />

              <div className="absolute inset-x-0 top-5 flex flex-wrap items-center justify-between gap-2 px-5 sm:top-6 sm:px-6">
                <span className="rounded-full bg-black/50 backdrop-blur-md border border-white/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                  {spot.type}
                </span>
                {spot.comingSoon && (
                  <span className="rounded-full bg-[#FCB813] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-950 shadow-sm">
                    Coming Soon
                  </span>
                )}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <h3 id={`nearby-${spot.id}-title`} className="text-xl sm:text-2xl font-bold tracking-tight leading-snug text-white transition-colors duration-300 group-hover:text-[#FFE5A5] group-focus-visible:text-[#FFE5A5]">
                    {spot.name}
                  </h3>
                <div className={styles.details}>
                  <div className={styles.detailsInner}>
                  <p id={`nearby-${spot.id}-description`} className="mt-2.5 max-w-lg border-l-2 border-[#FCB813] pl-3 text-sm leading-relaxed text-white/90">
                    {spot.description}
                  </p>
                  </div>
                </div>
                <p className="mt-2.5 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/80">
                  <FaMapMarkerAlt aria-hidden="true" className="text-xs text-[#FCB813]" />
                  {spot.proximity}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#061B2B]/15 pt-6 text-sm sm:flex-row sm:items-center">
          <p className="text-neutral-600">A little more to discover, all close by.</p>
          <Link
            href="/our-divisions"
            className="group inline-flex w-fit items-center gap-2 border-b-2 border-[#005A91] pb-1 font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#005A91] transition-colors hover:border-[#06466E] hover:text-[#06466E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0069A8]"
          >
            <span>Explore all Sampan destinations</span>
            <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
