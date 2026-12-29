"use client";

import { useState } from "react";
import { FaFileAlt, FaPhoneAlt } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import SampanMetroSquareBrochureModal from "./SampanMetroSquareBrochureModal";

export default function SampanMetroSquareBrochure() {
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  return (
    <section
      id="brochure"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#0C281E] text-white py-16 lg:py-20 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-3">
            <FaFileAlt className="text-[#A5D8BA] text-sm" aria-hidden="true" />
            <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#A5D8BA]">
              Project Documentation
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Explore the project in detail.
          </h2>
          <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
            Download the complete Sampan Metro Square PDF brochure covering floor plans, building
            specifications, amenities, and land-share ownership details.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
          <button
            type="button"
            onClick={() => setIsBrochureOpen(true)}
            className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#A5D8BA] hover:bg-[#bfe6cf] text-[#0C281E] px-7 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer"
          >
            <FiDownload className="text-base" aria-hidden="true" />
            <span>Download Project Brochure</span>
          </button>

          <a
            href="tel:+8801906896327"
            className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 hover:border-white px-6 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors"
          >
            <FaPhoneAlt className="text-[#A5D8BA] text-xs" aria-hidden="true" />
            <span>+880 1906-896327</span>
          </a>
        </div>
      </div>

      <SampanMetroSquareBrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />
    </section>
  );
}
