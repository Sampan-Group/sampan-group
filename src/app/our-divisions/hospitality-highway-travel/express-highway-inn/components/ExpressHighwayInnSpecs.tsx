"use client";

import { FiDownload } from "react-icons/fi";

const BROCHURE_PDF_URL =
  "/images/pdf/3%20IN%201%20Brochure%20Express%20outline%20for%20Print%20Outline%20For%20Print.pdf";

const KEY_HIGHLIGHTS = [
  {
    value: "60 Katha",
    label: "Approximate land area",
  },
  {
    value: "24/7",
    label: "Planned dining & transit services",
  },
  {
    value: "Exclusive",
    label: "Club & lounge membership",
  },
];

const SPECIFICATIONS = [
  {
    label: "Project Type",
    value: "Hospitality & Transit Hub",
  },
  {
    label: "Location",
    value: "Dhaka–Chattogram Highway, Kanchpur",
  },
  {
    label: "Access Model",
    value: "Membership & Public Access Zones",
  },
  {
    label: "Automotive Facilities",
    value: "Open Parking, Car Wash & EV Charging",
  },
  {
    label: "Development",
    value: "Sampan's 3-in-1 Ecosystem",
  },
  {
    label: "Developer",
    value: "Sampan Development Limited",
  },
];

export default function ExpressHighwayInnSpecs() {
  return (
    <section
      id="masterplan"
      className="scroll-mt-24 bg-[#F7F7F5] text-[#10253A] py-20 lg:py-24 border-b border-[#E2E5E8]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Heading & Revised Project Description */}
        <div className="max-w-3xl space-y-3 mb-10">
          <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-[#10253A]">
            Project Specifications
          </h2>
          <p className="text-lg sm:text-xl font-medium text-[#007ABA]">
            A Destination Beyond the Journey.
          </p>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#535C65]">
            Express Highway Inn is a planned 24/7 hospitality and transit hub along the
            Dhaka–Chattogram Highway. Spanning approximately 60 katha, the development brings
            together premium dining, exclusive club and lounge facilities, retail convenience and
            automotive services as part of the Sampan 3-in-1 ecosystem.
          </p>
        </div>

        {/* Balanced Two-Image Layout (Aerial Exterior + Interior Lounge) */}
        <figure>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="overflow-hidden rounded-lg bg-[#E9ECEF]">
              <img
                src="/images/our-divisions/express-highway-inn/specs-aerial.webp"
                alt="Express Highway Inn exterior aerial view"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
            <div className="overflow-hidden rounded-lg bg-[#E9ECEF]">
              <img
                src="/images/our-divisions/express-highway-inn/specs-lounge.webp"
                alt="Express Highway Inn executive lounge interior"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
          </div>
          <figcaption className="mt-3 text-[13px] text-[#535C65]">
            Conceptual architectural visualisations
          </figcaption>
        </figure>

        {/* Three Key Project Highlights */}
        <dl className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="border-t-2 border-[#007ABA] pt-4">
              <dd className="text-[clamp(1.6rem,2.5vw,2.2rem)] font-semibold leading-tight text-[#10253A]">
                {item.value}
              </dd>
              <dt className="mt-1 text-sm text-[#535C65]">{item.label}</dt>
            </div>
          ))}
        </dl>

        {/* Additional Specifications with Thin Horizontal Dividers */}
        <dl className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-x-16 border-b border-[#E2E5E8]">
          {SPECIFICATIONS.map((spec) => (
            <div
              key={spec.label}
              className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4 items-baseline border-t border-[#E2E5E8]"
            >
              <dt className="sm:col-span-5 text-sm text-[#535C65]">{spec.label}</dt>
              <dd className="sm:col-span-7 text-[15px] font-medium text-[#10253A]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Download Brochure Button */}
        <div className="mt-8">
          <a
            href={BROCHURE_PDF_URL}
            download="Sampan-Business-District-3-in-1-Brochure.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-lg bg-[#007ABA] hover:bg-[#006399] h-[50px] px-7 text-[15px] font-semibold text-white transition-colors"
          >
            <span>Download Brochure</span>
            <FiDownload className="text-base" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
