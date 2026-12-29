"use client";

import { useState } from "react";
import { FiDownload } from "react-icons/fi";
import SampanMetroSquareBrochureModal from "./SampanMetroSquareBrochureModal";

const AERIAL_IMAGE =
  "/images/our-divisions/sampan-metro-square/Sampan_Metro_Square_Birds_Eye.webp";

const keyFigures = [
  { label: "Land area", value: "12 Katha" },
  { label: "Apartments", value: "72 units" },
  { label: "Apartment size", value: "1,300 sq. ft." },
  { label: "Proposed building", value: "B+G+12" },
];

const projectSpecs = [
  { label: "Project type", value: "Residential Development" },
  { label: "Road width", value: "30 ft on both sides" },
  { label: "Ownership model", value: "Land-Share Development" },
  { label: "Project address", value: "Plot 33–36, Block A, Ashulia Model Town, Dhaka" },
  { label: "Car parking", value: "Basement & Ground Floor (Proposed)" },
  { label: "Developer", value: "Sampan Development Limited" },
];

export default function SampanMetroSquareSpecs() {
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  return (
    <section
      id="blueprint"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#F7F6F2] text-[#103D32] py-16 sm:py-20 lg:py-24 border-b border-[#E2E8E3]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight leading-[1.1] text-[#103D32] mb-10">
          Project Specifications
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Bird's-Eye Architectural Render */}
          <figure className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl bg-[#E9ECE6]">
              <img
                src={AERIAL_IMAGE}
                alt="Aerial perspective of Sampan Metro Square"
                loading="lazy"
                className="w-full aspect-[4/5] lg:aspect-[5/6] object-cover object-[60%_center]"
              />
            </div>
            <figcaption className="mt-3 text-[13px] text-[#5C6862]">
              Illustrative aerial perspective
            </figcaption>
          </figure>

          {/* Right: 4 Key Figures + Specifications + Brochure Modal Trigger */}
          <div className="lg:col-span-6 flex flex-col">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-7">
              {keyFigures.map((item) => (
                <div key={item.label} className="border-t-2 border-[#006344] pt-4">
                  <dt className="text-sm text-[#5C6862]">{item.label}</dt>
                  <dd className="mt-1 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight text-[#006344]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <dl className="mt-8 border-t border-[#E2E8E3] divide-y divide-[#E2E8E3]">
              {projectSpecs.map((spec) => (
                <div key={spec.label} className="py-4 space-y-1">
                  <dt className="text-xs font-medium text-[#5C6862]">{spec.label}</dt>
                  <dd className="text-[15px] font-medium text-[#103D32]">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => setIsBrochureOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#006344] hover:bg-[#004D34] h-[52px] px-7 text-[15px] font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Download Brochure</span>
                <FiDownload className="text-base" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <SampanMetroSquareBrochureModal
        isOpen={isBrochureOpen}
        onClose={() => setIsBrochureOpen(false)}
      />
    </section>
  );
}
