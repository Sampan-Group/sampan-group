"use client";

import { FaPhoneAlt } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14662.089219414334!2d89.765406!3d23.260465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ffc915b3e67a43%3A0xc9ccd3be4ea97668!2sSampan%20Highway%20Inn%20Restaurant%20%26%20Party%20Centre!5e0!3m2!1sen!2sbd!4v1788938537834!5m2!1sen!2sbd";

const googleMapsDeepLink =
  "https://maps.app.goo.gl/KXSdwQf41PxZLmvf8";

const hubDistances = [
  { hub: "Dhaka / Jatrabari", distance: "103 km" },
  { hub: "Padma Bridge (Mawa)", distance: "72 km" },
  { hub: "Bhanga Junction", distance: "30 km" },
  { hub: "Khulna City", distance: "98 km" },
];

export default function LocationAndWaypoint() {
  return (
    <section id="location" className="scroll-mt-24 sm:scroll-mt-28 bg-[#F8FAFC] text-neutral-900 py-20 lg:py-24 border-b border-neutral-200 relative overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        
        {/* Main Grid: Left Details & Right Map Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Find Us Information */}
          <div className="fade-up lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-8 bg-[#C3161C]" />
              <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#005A91]">
                05 / LOCATION &amp; DIRECTIONS
              </p>
            </div>

            <h2 className="text-[clamp(2.25rem,4.5vw,3.8rem)] font-bold tracking-tight text-neutral-950 leading-[1.1]">
              <div className="overflow-hidden pb-2 -mb-2">
                <div className="line-mask">A welcome stop</div>
              </div>
              <div className="overflow-hidden mt-1 pb-2 -mb-2">
                <div className="line-mask text-[#005A91]">along your way.</div>
              </div>
            </h2>

            <div className="space-y-1 text-base text-neutral-600 leading-relaxed">
              <p className="font-bold text-neutral-950 text-lg">Sampan Highway Inn</p>
              <p className="text-neutral-700 font-medium">KM 103, Kashiani</p>
              <p className="text-neutral-600">Dhaka–Khulna Highway, Bangladesh</p>
            </div>

            {/* Contact Number underneath address */}
            <div>
              <a
                href="tel:+8801929918408"
                className="inline-flex items-center gap-2.5 rounded-xl border border-neutral-300 hover:border-[#005A91] bg-white text-neutral-900 hover:text-[#005A91] font-mono text-xs font-bold uppercase tracking-wider px-5 py-3.5 transition-colors shadow-xs"
              >
                <FaPhoneAlt className="text-[#005A91] text-xs" />
                <span>+880 1929-918408</span>
              </a>
            </div>

            {/* Distance from Key Locations */}
            <div className="pt-5 border-t border-neutral-200 space-y-3">
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
                DISTANCE FROM KEY LOCATIONS
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {hubDistances.map((item, idx) => (
                  <div key={idx} className="rounded-xl p-4 bg-white border border-neutral-200/90 shadow-xs">
                    <span className="text-neutral-600 block text-xs font-medium">{item.hub}</span>
                    <span className="mt-1 block text-lg font-bold text-[#005A91] font-mono">
                      {item.distance}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps Card */}
          <div className="fade-up lg:col-span-6">
            <div className="rounded-2xl bg-white border border-neutral-200/90 shadow-sm p-6 space-y-5">
              
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-950">
                Find us on the map
              </h3>

              {/* Embedded Map */}
              <div className="relative h-[360px] sm:h-[400px] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
                <iframe
                  title="Sampan Highway Inn Map Location"
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "contrast(1.05)" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Single Get Directions CTA */}
              <a
                href={googleMapsDeepLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between rounded-xl bg-[#FCB813] hover:bg-[#E6A20B] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.18em] text-neutral-950 transition-colors shadow-sm"
              >
                <span>GET DIRECTIONS</span>
                <FiArrowUpRight className="text-base" />
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

