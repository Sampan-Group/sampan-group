"use client";

import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How does the land-share ownership model work at Sampan Metro Square?",
    answer:
      "Under the land-share model, 72 exclusive shares are allotted across the 12 Katha footprint. Each participant receives a proportional undivided share of the land through direct deed registration and mutation, and contributes transparently toward construction costs without developer intermediary markups.",
  },
  {
    question: "What are the proposed building specifications and apartment sizes?",
    answer:
      "Sampan Metro Square is planned as a B+G+12 residential building with 72 apartments (6 units per floor), with proposed unit sizes of approximately 1,300 sq. ft. including common spaces, along with basement and ground-floor car parking.",
  },
  {
    question: "Where is the project located and what roads connect to it?",
    answer:
      "The site is located at Plot 33–36, Block A, Ashulia Model Town, Dhaka, with 30 ft roads on both sides and direct access toward Uttara Metro Rail, surrounding universities, and Hazrat Shahjalal International Airport.",
  },
  {
    question: "How can I verify land documents or schedule a guided site visit?",
    answer:
      "You can book a private site visit using the form below to tour the Ashulia Model Town site with our property consultants, inspect project documentation, and request complimentary AC transport pickup from Dhaka City.",
  },
];

export default function SampanMetroSquareFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 bg-[#EEF2EC] text-[#103D32] py-20 lg:py-24 border-b border-[#E2E8E3]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#006247]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="text-[36px] sm:text-[44px] font-semibold leading-[1.1] tracking-tight text-[#103D32]">
              Clarity Before You Visit.
            </h2>
            <p className="text-[15px] leading-relaxed text-[#5C6862]">
              Key details on land-share ownership, project specifications and booking a site tour.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#D7E0D9] divide-y divide-[#D7E0D9]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[17px] sm:text-[18px] font-medium text-[#103D32]">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6D4C9] text-[#006341]">
                      {isOpen ? (
                        <FiMinus className="text-sm" aria-hidden="true" />
                      ) : (
                        <FiPlus className="text-sm" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-10 text-[15px] leading-relaxed text-[#5C6862]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
