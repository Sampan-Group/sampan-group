"use client";

import { useState } from "react";
import EnquiryForm from "@/components/EnquiryForm";
import { FaCheckCircle } from "react-icons/fa";

export default function SampanMetroSquareSiteVisit() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="site-visit"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#F7F6F2] py-20 lg:py-24 border-b border-[#E2E8E3]"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="rounded-2xl bg-white border border-[#E2E8E3] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Side */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-0.5 w-8 bg-[#006341]" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.28em] text-[#006341]">
                  Private Site Visit
                </p>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#103D32] leading-tight">
                <span className="block">Experience the Site.</span>
                <span className="block mt-1 text-[#006341]">
                  Schedule your guided tour.
                </span>
              </h2>

              <p className="text-base text-[#5C6862] leading-relaxed">
                Take the first step towards your future home. Arrange a guided visit to Sampan
                Metro Square in Ashulia Model Town and explore the location and land-share details
                with our property consultants.
              </p>

              <div className="space-y-2.5 pt-2 text-sm text-[#103D32]">
                <div className="flex items-center gap-2.5">
                  <FaCheckCircle className="text-[#006341] shrink-0" aria-hidden="true" />
                  <span>Complimentary AC transport from Dhaka City</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FaCheckCircle className="text-[#006341] shrink-0" aria-hidden="true" />
                  <span>Dedicated property consultant</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FaCheckCircle className="text-[#006341] shrink-0" aria-hidden="true" />
                  <span>Project and land ownership information</span>
                </div>
              </div>
            </div>

            {/* Right Side Form Card */}
            <div className="lg:col-span-6 rounded-2xl bg-[#F7F6F2] border border-[#E2E8E3] p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <FaCheckCircle className="text-4xl text-[#006341] mx-auto" aria-hidden="true" />
                  <h3 className="text-2xl font-bold text-[#103D32]">
                    Enquiry Received
                  </h3>
                  <p className="text-sm text-[#5C6862] max-w-sm mx-auto">
                    Thank you for your interest in Sampan Metro Square. Our team will contact you
                    shortly to confirm your site visit.
                  </p>
                </div>
              ) : (
                <EnquiryForm
                  enquiryType="site-visit"
                  onSuccess={() => setSubmitted(true)}
                  details={{ projectName: "Sampan Metro Square" }}
                  className="space-y-4 text-xs font-mono"
                >
                  <div className="border-b border-[#E2E8E3] pb-3">
                    <h3 className="text-base font-bold text-[#103D32] font-sans">
                      Site Visit &amp; Residential Enquiry
                    </h3>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ms-visit-name"
                      className="text-[#103D32] font-bold uppercase tracking-wider text-[11px]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="ms-visit-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full rounded-xl bg-white border border-[#C6D4C9] focus:border-[#006341] px-4 py-3 text-sm font-sans text-[#103D32] outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="ms-visit-phone"
                        className="text-[#103D32] font-bold uppercase tracking-wider text-[11px]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="ms-visit-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+880 1XXX-XXXXXX"
                        className="w-full rounded-xl bg-white border border-[#C6D4C9] focus:border-[#006341] px-4 py-3 text-sm font-sans text-[#103D32] outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="ms-visit-date"
                        className="text-[#103D32] font-bold uppercase tracking-wider text-[11px]"
                      >
                        Preferred Visit Date *
                      </label>
                      <input
                        id="ms-visit-date"
                        name="visitDate"
                        type="date"
                        required
                        className="w-full rounded-xl bg-white border border-[#C6D4C9] focus:border-[#006341] px-4 py-3 text-sm font-sans text-[#103D32] [color-scheme:light] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ms-visit-interest"
                      className="text-[#103D32] font-bold uppercase tracking-wider text-[11px]"
                    >
                      Interested In
                    </label>
                    <select
                      id="ms-visit-interest"
                      name="interestedIn"
                      defaultValue="Site Visit"
                      className="w-full rounded-xl bg-white border border-[#C6D4C9] focus:border-[#006341] px-4 py-3 text-sm font-sans text-[#103D32] outline-none transition-colors"
                    >
                      <option value="Site Visit">Site Visit</option>
                      <option value="Residential Apartment (1,300 sq. ft.)">
                        Residential Apartment (1,300 sq. ft.)
                      </option>
                      <option value="Land-Share Ownership">
                        Land-Share Ownership
                      </option>
                      <option value="General Enquiry">General Enquiry</option>
                    </select>
                  </div>

                  <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none font-sans">
                    <input
                      type="checkbox"
                      name="transportPickup"
                      value="Yes - Request AC Car Pickup"
                      className="h-4 w-4 rounded border-[#C6D4C9] bg-white text-[#006341] accent-[#006341] focus:ring-1 focus:ring-[#006341]"
                    />
                    <span className="text-sm text-[#5C6862]">
                      I would like complimentary AC transport from Dhaka City.
                    </span>
                  </label>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="ms-visit-notes"
                      className="text-[#103D32] font-bold uppercase tracking-wider text-[11px]"
                    >
                      Additional Information
                    </label>
                    <textarea
                      id="ms-visit-notes"
                      name="notes"
                      rows={3}
                      placeholder="Any questions regarding unit layout, land share, or visit timing"
                      className="w-full rounded-xl bg-white border border-[#C6D4C9] focus:border-[#006341] px-4 py-3 text-sm font-sans text-[#103D32] outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#006341] hover:bg-[#004D33] text-white font-mono text-xs font-bold uppercase tracking-[0.2em] py-4 transition-colors shadow-sm cursor-pointer"
                  >
                    SUBMIT ENQUIRY
                  </button>
                </EnquiryForm>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
