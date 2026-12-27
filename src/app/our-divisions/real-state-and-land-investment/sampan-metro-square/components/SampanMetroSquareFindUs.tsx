"use client";

import { FiMapPin, FiNavigation } from "react-icons/fi";

const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3648.5407189150123!2d90.31223757402395!3d23.870437478588713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c3000c8cf04b%3A0x2edcd08f02adb65c!2sSampan%20Metro%20Square!5e0!3m2!1sen!2sbd!4v1788852483456!5m2!1sen!2sbd";

const GOOGLE_MAPS_DIRECTIONS_URL = "https://maps.app.goo.gl/3JKeytsHT6AzjtCt5";

export default function SampanMetroSquareFindUs() {
  const scrollToSiteVisit = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = document.getElementById("site-visit");
    if (el) {
      el.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="find-us"
      className="scroll-mt-24 bg-white text-[#123D30] py-20 lg:py-24 border-b border-[#E2E8E3]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <h2 className="text-[40px] sm:text-[48px] font-semibold leading-[1.08] tracking-tight text-[#123D30] mb-10 lg:mb-12">
          Find Us.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[35fr_65fr] gap-8 lg:gap-12 items-center">
          {/* Left (35%): Address & CTAs */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-[28px] font-semibold tracking-tight text-[#123D30]">
                Sampan Metro Square
              </h3>
              <p className="flex items-start gap-3 text-[15px] sm:text-base leading-relaxed text-[#5C6862]">
                <FiMapPin
                  className="mt-1 shrink-0 text-lg text-[#006344]"
                  aria-hidden="true"
                />
                <span>
                  Ashulia Model Town (Amin Mohammad Group), Block A, Roads 11 &amp; 12, Plots
                  33–36, Ashulia, Dhaka.
                </span>
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 pt-1">
              <a
                href={GOOGLE_MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#006344] hover:text-[#123D30] transition-colors"
              >
                <FiNavigation className="text-sm" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <button
                type="button"
                onClick={scrollToSiteVisit}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-lg bg-[#006344] hover:bg-[#004D33] px-8 py-3.5 text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Book a Site Visit
              </button>
            </div>
          </div>

          {/* Right (65%): Lazy-Loaded Google Maps Embed */}
          <div className="h-[360px] sm:h-[420px] lg:h-[470px] w-full overflow-hidden rounded-[12px] bg-[#E5EAE4]">
            <iframe
              src={GOOGLE_MAPS_EMBED_URL}
              title="Sampan Metro Square location on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
