"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaBed, FaBath, FaCompass, FaCheckCircle, FaBuilding, FaExpand, FaTimes } from "react-icons/fa";

export interface UnitTypeItem {
  id: string;
  name: string;
  category: string;
  sizeSqFt: string;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  priceRange: string;
  orientation: string;
  highlights: string[];
  image?: string;
  link?: string;
  href?: string;
}

export interface UnitTypesAndSizesProps {
  id?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  units: UnitTypeItem[];
  bgTheme?: "divisions-green" | "about-ivory" | "white";
  revealFullImageOnHover?: boolean;
  onSelectUnit?: (unitId: string) => void;
}

export default function UnitTypesAndSizes({
  id = "unit-types",
  badge = "Unit Configurations",
  title = "Apartment Unit Configurations",
  subtitle = "Explore available apartment unit layouts, floor areas, dimensions, and orientation specs.",
  units,
  bgTheme = "divisions-green",
  revealFullImageOnHover = false,
  onSelectUnit,
}: UnitTypesAndSizesProps) {
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [mobilePreview, setMobilePreview] = useState<{ src: string; name: string } | null>(null);
  const [floatingPreview, setFloatingPreview] = useState<{
    src: string;
    name: string;
    origin: { left: number; top: number; width: number; height: number };
    target: { left: number; top: number; width: number; height: number };
    expanded: boolean;
  } | null>(null);

  const intentTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const unmountTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (intentTimerRef.current) window.clearTimeout(intentTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    if (unmountTimerRef.current) window.clearTimeout(unmountTimerRef.current);
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  useEffect(() => {
    if (!mobilePreview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobilePreview(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobilePreview]);

  const startHoverExpand = (
    containerEl: HTMLDivElement,
    src: string,
    name: string
  ) => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(max-width: 767px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    clearTimers();

    intentTimerRef.current = window.setTimeout(() => {
      const rect = containerEl.getBoundingClientRect();
      const imgEl = containerEl.querySelector<HTMLImageElement>("img");
      const natW = imgEl?.naturalWidth || rect.width;
      const natH = imgEl?.naturalHeight || rect.height;
      const ratio = natW / natH;

      const pad = 24;
      const maxH = Math.min(window.innerHeight * 0.75, 760);
      const maxW = Math.min(window.innerWidth - pad * 2, 860);

      let targetW = Math.max(rect.width * 1.45, maxH * ratio);
      let targetH = targetW / ratio;

      if (targetH > maxH) {
        targetH = maxH;
        targetW = targetH * ratio;
      }
      if (targetW > maxW) {
        targetW = maxW;
        targetH = targetW / ratio;
      }

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const left = Math.max(
        pad,
        Math.min(window.innerWidth - targetW - pad, centerX - targetW / 2)
      );
      const top = Math.max(
        pad,
        Math.min(window.innerHeight - targetH - pad, centerY - targetH / 2)
      );

      const origin = {
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      };

      setFloatingPreview({
        src,
        name,
        origin,
        target: { left, top, width: targetW, height: targetH },
        expanded: false,
      });

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setFloatingPreview((prev) => (prev ? { ...prev, expanded: true } : null));
        });
      });
    }, 250);
  };

  const scheduleHoverShrink = () => {
    if (intentTimerRef.current) window.clearTimeout(intentTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);

    closeTimerRef.current = window.setTimeout(() => {
      setFloatingPreview((prev) => (prev ? { ...prev, expanded: false } : null));
      unmountTimerRef.current = window.setTimeout(() => {
        setFloatingPreview(null);
      }, 650);
    }, 70);
  };

  const cancelHoverShrink = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    if (unmountTimerRef.current) window.clearTimeout(unmountTimerRef.current);
    setFloatingPreview((prev) => (prev ? { ...prev, expanded: true } : null));
  };

  const categories = ["all", ...Array.from(new Set(units.map((u) => u.category)))];

  const filteredUnits = filterCategory === "all"
    ? units
    : units.filter((u) => u.category === filterCategory);

  const containerClasses = {
    "divisions-green": "bg-[#f3f6f2] text-[#183b2b] border-b border-[#183b2b]/15",
    "about-ivory": "bg-[#F5F5F2] text-neutral-950 border-b border-neutral-300/60",
    "white": "bg-white text-[#183b2b] border-b border-neutral-200",
  }[bgTheme];

  return (
    <section id={id} className={`py-24 relative overflow-hidden ${containerClasses}`}>

      {/* Signature DivisionsSection Radial Ambient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_4%,rgba(0,161,116,0.09),transparent_26%),radial-gradient(circle_at_94%_92%,rgba(239,99,107,0.07),transparent_23%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">

        {/* Header */}
        <div className="mb-14 max-w-3xl">
          {/* <div className="inline-flex items-center gap-2 border border-[#ca8a04]/40 bg-[#ca8a04]/10 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#ca8a04] mb-4">
            <FaBuilding className="text-xs" />
            <span>{badge}</span>
          </div> */}
          <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-current">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed opacity-80 font-normal">
              {subtitle}
            </p>
          )}
        </div>

        {/* Filter Tabs */}
        {/* {categories.length > 2 && (
          <div className="flex flex-wrap gap-2 mb-12 border-b border-current/15 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  filterCategory === cat
                    ? "bg-[#183b2b] text-white shadow-md"
                    : "bg-white text-current hover:bg-[#ca8a04] hover:text-neutral-950 border border-current/20"
                }`}
              >
                {cat === "all" ? "All Unit Types" : cat}
              </button>
            ))}
          </div>
        )} */}

        {/* Cards Grid with Photo Space */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredUnits.map((unit) => {
            const hasImage = Boolean(unit.image && unit.image.trim().length > 0);
            const displayImage = hasImage ? unit.image! : "/images/projects/unit-coming-soon.jpg";

            return (
              <div
                key={unit.id}
                className={`border border-current/15 bg-white flex flex-col justify-between overflow-hidden shadow-sm transition-shadow duration-500 relative group ${
                  revealFullImageOnHover ? "hover:shadow-md" : "hover:shadow-xl hover:-translate-y-1 transition-all"
                }`}
              >
                {/* Photo Space with Coming Soon Fallback */}
                <div
                  onMouseEnter={
                    revealFullImageOnHover
                      ? (e) => startHoverExpand(e.currentTarget, displayImage, unit.name)
                      : undefined
                  }
                  onMouseLeave={revealFullImageOnHover ? scheduleHoverShrink : undefined}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900 border-b border-current/10"
                >
                  <img
                    src={displayImage}
                    alt={unit.name}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`w-full h-full object-cover object-center ${
                      revealFullImageOnHover
                        ? ""
                        : "transition-transform duration-700 ease-out group-hover:scale-105"
                    }`}
                  />
                  {revealFullImageOnHover && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setMobilePreview({ src: displayImage, name: unit.name });
                      }}
                      aria-label={`View complete photograph of ${unit.name}`}
                      className="md:hidden absolute bottom-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-md bg-neutral-950/75 text-white backdrop-blur-sm transition-colors hover:bg-neutral-950 cursor-pointer"
                    >
                      <FaExpand className="text-xs" aria-hidden="true" />
                    </button>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-900 bg-white/95 px-2.5 py-1 shadow-sm backdrop-blur-sm">
                      {unit.category}
                    </span>
                  </div>

                  {/* Coming Soon Indicator */}
                  {!hasImage && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 bg-black/80 border border-amber-500/40 px-3 py-1 shadow-md backdrop-blur-sm">
                        Upcoming Unit
                      </span>
                    </div>
                  )}

                  {/* Orientation Tag */}
                  <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-white font-mono text-[11px]">
                    <span className="flex items-center gap-1.5 font-bold tracking-wider drop-shadow-md">
                      <FaCompass className="text-amber-400" />
                      {unit.orientation}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-current leading-snug tracking-tight">
                      {unit.name}
                    </h3>

                    {/* Specs Strip */}
                    {/* <div className="grid grid-cols-3 gap-2 p-3.5 bg-[#f3f6f2] border border-current/10 font-mono text-xs text-center">
                      <div>
                        <span className="block opacity-60 text-[10px] uppercase">Size</span>
                        <span className="font-bold text-[#ca8a04]">{unit.sizeSqFt}</span>
                      </div>
                      <div>
                        <span className="block opacity-60 text-[10px] uppercase">Bedrooms</span>
                        <span className="font-bold flex items-center justify-center gap-1 text-current">
                          <FaBed className="text-xs" /> {unit.bedrooms > 0 ? unit.bedrooms : "N/A"}
                        </span>
                      </div>
                      <div>
                        <span className="block opacity-60 text-[10px] uppercase">Baths</span>
                        <span className="font-bold flex items-center justify-center gap-1 text-current">
                          <FaBath className="text-xs" /> {unit.bathrooms}
                        </span>
                      </div>
                    </div> */}

                    {/* Highlights */}
                    <div className="space-y-2 pt-1 text-xs">
                      {unit.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 opacity-90">
                          <FaCheckCircle className="text-[#ca8a04] text-[11px] shrink-0 mt-0.5" />
                          <span className="leading-snug text-neutral-800">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-5 border-t border-current/15 flex items-center justify-between">
                    <div>
                      {/* <span className="text-[10px] font-mono uppercase block opacity-60">Estimated Price</span>
                      <span className="font-mono font-bold text-lg text-[#ca8a04]">{unit.priceRange}</span> */}
                    </div>

                    {unit.link || unit.href ? (
                      <Link
                        href={unit.link || unit.href!}
                        className="bg-[#183b2b] hover:bg-[#ca8a04] text-white hover:text-neutral-950 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-sm inline-flex items-center justify-center cursor-pointer"
                      >
                        Learn More
                      </Link>
                    ) : (
                      <button
                        onClick={() => onSelectUnit && onSelectUnit(unit.id)}
                        className="bg-[#183b2b] hover:bg-[#ca8a04] text-white hover:text-neutral-950 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-sm cursor-pointer"
                      >
                        Learn More.
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Desktop Floating Architectural Image Reveal (no backdrop, no close button) */}
      {floatingPreview &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onMouseEnter={cancelHoverShrink}
            onMouseLeave={scheduleHoverShrink}
            aria-hidden={!floatingPreview.expanded}
            style={{
              left: floatingPreview.expanded
                ? floatingPreview.target.left
                : floatingPreview.origin.left,
              top: floatingPreview.expanded
                ? floatingPreview.target.top
                : floatingPreview.origin.top,
              width: floatingPreview.expanded
                ? floatingPreview.target.width
                : floatingPreview.origin.width,
              height: floatingPreview.expanded
                ? floatingPreview.target.height
                : floatingPreview.origin.height,
              borderRadius: floatingPreview.expanded ? "12px" : "0px",
              boxShadow: floatingPreview.expanded
                ? "0 28px 60px -12px rgba(16, 33, 44, 0.36), 0 12px 24px -8px rgba(16, 33, 44, 0.2)"
                : "0 0 0 0 rgba(0, 0, 0, 0)",
              transition:
                "left 650ms cubic-bezier(0.22, 1, 0.36, 1), top 650ms cubic-bezier(0.22, 1, 0.36, 1), width 650ms cubic-bezier(0.22, 1, 0.36, 1), height 650ms cubic-bezier(0.22, 1, 0.36, 1), border-radius 650ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 650ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="fixed z-[90] overflow-hidden bg-neutral-900 pointer-events-auto"
          >
            <img
              src={floatingPreview.src}
              alt={floatingPreview.name}
              className="h-full w-full object-cover object-center select-none"
            />
          </div>,
          document.body
        )}

      {mobilePreview &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            onClick={() => setMobilePreview(null)}
            role="dialog"
            aria-modal="true"
            aria-label={mobilePreview.name}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full flex flex-col items-center rounded-xl bg-neutral-950 border border-white/15 p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setMobilePreview(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/75 text-white cursor-pointer"
              >
                <FaTimes className="text-sm" aria-hidden="true" />
              </button>
              <img
                src={mobilePreview.src}
                alt={mobilePreview.name}
                className="max-h-[80vh] w-full object-contain rounded-lg"
              />
              <p className="mt-2.5 text-sm font-medium text-white/90 text-center">
                {mobilePreview.name}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
