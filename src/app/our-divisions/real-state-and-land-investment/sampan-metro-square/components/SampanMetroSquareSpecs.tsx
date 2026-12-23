// "use client";

// import { useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import { FiDownload } from "react-icons/fi";

// if (typeof window !== "undefined") {
//   gsap.registerPlugin(useGSAP, ScrollTrigger);
// }

// const BROCHURE_PDF_URL = "/pdfs/Sampan_Metro_Square_Brochure.pdf";
// const LEFT_IMAGE =
//   "/images/our-divisions/sampan-development-ltd/hero/sampan-metro-square.webp";
// const RIGHT_IMAGE =
//   "/images/our-divisions/sampan-metro-square/Sampan_Metro_Square_Birds_Eye.webp";

// const keyFigures = [
//   { label: "Land area", value: "12 Katha", note: "30 ft roads on both sides" },
//   { label: "Apartments", value: "72 units", note: "6 per floor, planned" },
//   { label: "Apartment size", value: "1,300 sq. ft.", note: "Approx., including common spaces" },
//   { label: "Building", value: "B+G+12", note: "Proposed" },
// ];

// const projectSpecs = [
//   { label: "Project Type", value: "Residential Development" },
//   { label: "Project Address", value: "Plot 33–36, Block A, Ashulia Model Town, Dhaka" },
//   { label: "Car Parking", value: "Basement & Ground Floor (Proposed)" },
//   { label: "Ownership Model", value: "Land-Share Development" },
//   { label: "Developer", value: "Sampan Development Limited" },
// ];

// export default function SampanMetroSquareSpecs() {
//   const sectionRef = useRef<HTMLElement>(null);

//   useGSAP(
//     () => {
//       if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

//       // One quiet reveal for the heading and key figures
//       gsap.from(".ms-spec-intro", {
//         y: 20,
//         opacity: 0,
//         duration: 0.75,
//         ease: "power3.out",
//         scrollTrigger: {
//           trigger: ".ms-spec-intro",
//           start: "top 88%",
//           once: true,
//         },
//       });
//     },
//     { scope: sectionRef }
//   );

//   return (
//     <section
//       ref={sectionRef}
//       id="blueprint"
//       className="scroll-mt-24 sm:scroll-mt-28 bg-white text-[#16392C] py-20 lg:py-28 border-b border-[#E2E8E3]"
//     >
//       {/* Inline margin keeps the container centred even if global CSS overrides mx-auto */}
//       <div
//         className="w-full max-w-[1320px] px-6 sm:px-10 lg:px-16"
//         style={{ marginInline: "auto" }}
//       >
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-start">
//           {/* Left: heading, key figures, details, button, street view */}
//           <div>
//             <div className="ms-spec-intro">
//               <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight leading-[1.1]">
//                 Project Specifications
//               </h2>

//               <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
//                 {keyFigures.map((item) => (
//                   <div key={item.label}>
//                     <dt className="text-[15px] text-[#555F59]">{item.label}</dt>
//                     <dd className="mt-1 text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-tight text-[#006341]">
//                       {item.value}
//                     </dd>
//                     <dd className="mt-1 text-sm text-[#555F59]">{item.note}</dd>
//                   </div>
//                 ))}
//               </dl>
//             </div>

//             <dl className="mt-10 border-t border-[#E2E8E3] divide-y divide-[#E2E8E3]">
//               {projectSpecs.map((spec) => (
//                 <div
//                   key={spec.label}
//                   className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4 items-baseline"
//                 >
//                   <dt className="sm:col-span-4 text-[15px] text-[#555F59]">{spec.label}</dt>
//                   <dd className="sm:col-span-8 text-base font-medium">{spec.value}</dd>
//                 </div>
//               ))}
//             </dl>

//             <a
//               href={BROCHURE_PDF_URL}
//               target="_blank"
//               rel="noopener noreferrer"
//               download="Sampan_Metro_Square_Brochure.pdf"
//               className="mt-8 inline-flex items-center gap-2.5 rounded-[6px] bg-[#006341] hover:bg-[#004D33] px-7 py-3.5 text-[15px] font-semibold text-white transition-colors"
//             >
//               <span>Download Brochure</span>
//               <FiDownload className="text-base" aria-hidden="true" />
//             </a>

//             <div className="mt-12 aspect-[16/10] w-full overflow-hidden bg-[#F7F9F7]">
//               <img
//                 src={LEFT_IMAGE}
//                 alt="Sampan Metro Square ground-floor entrance and landscaped frontage"
//                 className="w-full h-full object-cover object-[center_78%]"
//               />
//             </div>
//           </div>

//           {/* Right: tall render that stays in view on desktop */}
//           <figure className="order-first lg:order-none lg:sticky lg:top-28">
//             <img
//               src={RIGHT_IMAGE}
//               alt="Aerial view of Sampan Metro Square"
//               className="w-full aspect-[3/4] lg:aspect-auto lg:h-[calc(100vh-11rem)] object-cover object-[60%_center] bg-[#F7F9F7]"
//             />
//             <figcaption className="mt-3 text-[13px] text-[#555F59]">
//               Conceptual architectural visualisation
//             </figcaption>
//           </figure>
//         </div>
//       </div>
//     </section>
//   );
// }


"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FiDownload } from "react-icons/fi";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const BROCHURE_PDF_URL = "/pdfs/Sampan_Metro_Square_Brochure.pdf";
const SKETCH_IMAGE =
  "/images/our-divisions/sampan-metro-square/Sampan_Metro_Square_architectural_ink_sketch.webp";
const RIGHT_IMAGE =
  "/images/our-divisions/sampan-metro-square/Sampan_Metro_Square_Birds_Eye.webp";

// Traced SVG paths aligned to 1536x1024 Sampan_Metro_Square_architectural_ink_sketch.webp
const outlinePaths = [
  "M 508 266 L 654 185 L 705 210 L 705 152 L 861 51 L 1152 243 L 1152 695 L 504 695 Z",
  "M 861 51 L 861 655",
  "M 504 695 L 504 845 L 1155 840 L 1155 695",
];

const structuralPaths = [
  "M 572 232 L 572 685",
  "M 622 204 L 622 680",
  "M 705 152 L 705 668",
  "M 772 108 L 772 662",
  "M 945 108 L 945 662",
  "M 1002 146 L 1002 672",
  "M 1068 188 L 1068 682",
  "M 1118 220 L 1118 690",
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
    const yLeft = 290 + i * 32;
    const yCenter = 112 + i * 44;
    const yRight = 270 + i * 34;
    return `M 508 ${yLeft} L 861 ${yCenter} L 1152 ${yRight}`;
  }),
];

const facadeDetailPaths = [
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => {
    const yC = 136 + i * 44;
    const yL = 185 + i * 41;
    const yR = 175 + i * 42;
    return `M 772 ${yL} L 861 ${yC} L 945 ${yR}`;
  }),
  "M 915 698 L 915 838",
  "M 945 698 L 945 838",
  "M 975 698 L 975 838",
  "M 1005 698 L 1005 838",
  "M 1035 698 L 1035 838",
  "M 1065 698 L 1065 838",
  "M 1095 698 L 1095 838",
  "M 1125 698 L 1125 838",
];

const surroundingsPaths = [
  "M 688 756 L 925 764 L 925 782 L 688 776 Z",
  "M 720 778 L 720 855",
  "M 760 778 L 760 854",
  "M 800 779 L 800 852",
  "M 840 780 L 840 850",
  "M 885 781 L 885 848",
  "M 0 888 L 1536 862",
  "M 0 905 L 1536 878",
  "M 0 960 L 1536 935",
  "M 110 855 L 110 640 M 65 710 Q 30 620 95 560 Q 155 520 190 610 Q 210 680 140 715",
  "M 280 852 L 280 685 M 225 745 Q 195 660 275 625 Q 350 610 365 695 Q 360 755 305 760",
  "M 1315 842 L 1315 655 M 1255 725 Q 1225 625 1310 580 Q 1395 570 1410 665 Q 1395 735 1340 740",
];

const keyFigures = [
  { label: "Land area", value: "12 Katha", note: "30 ft roads on both sides" },
  { label: "Apartments", value: "72 units", note: "6 per floor, planned" },
  { label: "Apartment size", value: "1,300 sq. ft.", note: "Approx., including common spaces" },
  { label: "Building", value: "B+G+12", note: "Proposed" },
];

const projectSpecs = [
  { label: "Project Type", value: "Residential Development" },
  { label: "Project Address", value: "Plot 33–36, Block A, Ashulia Model Town, Dhaka" },
  { label: "Road Width", value: "30 ft on both sides" },
  { label: "Car Parking", value: "Basement & Ground Floor (Proposed)" },
  { label: "Ownership Model", value: "Land-Share Development" },
  { label: "Developer", value: "Sampan Development Limited" },
];

export default function SampanMetroSquareSpecs() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        gsap.set(".ms-sketch-final", { opacity: 1 });
        gsap.set(".ms-sketch-svg", { opacity: 0 });
        return;
      }

      // Stationary heading & specs; animate architectural sketch once on viewport entry (4.5s)
      const prepareStroke = (selector: string) => {
        const paths =
          sectionRef.current?.querySelectorAll<SVGPathElement>(selector) || [];
        paths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
        });
      };

      prepareStroke(".sketch-outline");
      prepareStroke(".sketch-structure");
      prepareStroke(".sketch-facade");
      prepareStroke(".sketch-surroundings");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".ms-spec-gallery",
          start: "top 78%",
          once: true,
        },
      });

      // 0 - 0.8s: Building outline
      tl.to(
        ".sketch-outline",
        {
          strokeDashoffset: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power2.inOut",
        },
        0
      );

      // 0.8 - 1.8s: Floors and structural lines
      tl.to(
        ".sketch-structure",
        {
          strokeDashoffset: 0,
          duration: 1.0,
          stagger: 0.03,
          ease: "power2.inOut",
        },
        0.8
      );

      // 1.8 - 2.8s: Balconies, windows & facade details
      tl.to(
        ".sketch-facade",
        {
          strokeDashoffset: 0,
          duration: 1.0,
          stagger: 0.03,
          ease: "power2.inOut",
        },
        1.8
      );

      // 2.8 - 3.8s: Trees, entrance & surroundings
      tl.to(
        ".sketch-surroundings",
        {
          strokeDashoffset: 0,
          duration: 1.0,
          stagger: 0.05,
          ease: "power2.inOut",
        },
        2.8
      );

      // 3.8 - 4.5s: Completed ink sketch shading fades in
      tl.to(
        ".ms-sketch-final",
        {
          opacity: 1,
          duration: 0.7,
          ease: "power2.out",
        },
        3.8
      ).to(
        ".ms-sketch-svg",
        {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        3.9
      );

      // Subtle scroll zoom-in for the right bird's-eye image
      gsap.fromTo(
        ".ms-spec-zoom-right",
        { scale: 1 },
        {
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: ".ms-spec-gallery",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="blueprint"
      className="scroll-mt-24 sm:scroll-mt-28 bg-white text-[#16392C] pt-20 pb-20 lg:pt-24 lg:pb-24 border-b border-[#E2E8E3]"
    >
      {/* Consistent max-w-[1440px] container width and equal outer margins */}
      <div className="w-full max-w-[1440px] px-6 sm:px-10 lg:px-16" style={{ marginInline: "auto" }}>
        {/* 1. Standalone Heading */}
        <div className="ms-spec-intro">
          <h2 className="text-[clamp(2rem,3.5vw,3rem)] font-semibold tracking-tight leading-[1.1]">
            Project Specifications
          </h2>
        </div>

        {/* 2. Architectural Sketch (Stroke-Drawing Reveal) + Bird's-Eye Render */}
        <figure className="ms-spec-gallery mt-10">
          <div className="grid grid-cols-1 lg:grid-cols-[58fr_42fr] gap-5 lg:h-[580px]">
            {/* Left: 4.5s SVG Stroke-Drawing Reveal -> Completed Ink Sketch WebP */}
            <div className="relative overflow-hidden aspect-[3/2] lg:aspect-auto lg:h-full min-h-0 bg-white border border-[#E2E8E3]">
              <img
                src={SKETCH_IMAGE}
                alt="Architectural ink sketch of Sampan Metro Square"
                className="ms-sketch-final opacity-0 w-full h-full object-cover object-[center_65%]"
              />
              <svg
                viewBox="0 0 1536 1024"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                className="ms-sketch-svg pointer-events-none absolute inset-0 w-full h-full"
              >
                <g
                  fill="none"
                  stroke="#16392C"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {outlinePaths.map((d, i) => (
                    <path
                      key={`out-${i}`}
                      d={d}
                      strokeWidth="2.4"
                      className="sketch-outline"
                    />
                  ))}
                  {structuralPaths.map((d, i) => (
                    <path
                      key={`str-${i}`}
                      d={d}
                      strokeWidth="1.5"
                      strokeOpacity="0.85"
                      className="sketch-structure"
                    />
                  ))}
                  {facadeDetailPaths.map((d, i) => (
                    <path
                      key={`fac-${i}`}
                      d={d}
                      strokeWidth="1.2"
                      strokeOpacity="0.75"
                      className="sketch-facade"
                    />
                  ))}
                  {surroundingsPaths.map((d, i) => (
                    <path
                      key={`sur-${i}`}
                      d={d}
                      strokeWidth="1.4"
                      strokeOpacity="0.7"
                      className="sketch-surroundings"
                    />
                  ))}
                </g>
              </svg>
            </div>

            <div className="relative overflow-hidden aspect-[3/4] lg:aspect-auto lg:h-full min-h-0">
              <img
                src={RIGHT_IMAGE}
                alt="Bird's-eye view of Sampan Metro Square"
                className="ms-spec-zoom-right w-full h-full object-cover object-[60%_center] brightness-[1.04] contrast-[1.01] saturate-[0.95] sepia-[0.04]"
              />
            </div>
          </div>
          <figcaption className="mt-3 text-[13px] text-[#555F59]">
            Conceptual architectural visualisations
          </figcaption>
        </figure>

        {/* 3. Four Key Specifications */}
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {keyFigures.map((item) => (
            <div key={item.label} className="border-t-2 border-[#006344] pt-4">
              <dt className="text-[15px] text-[#555F59]">{item.label}</dt>
              <dd className="mt-1 text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-tight text-[#006344]">
                {item.value}
              </dd>
              <dd className="mt-1 text-sm text-[#555F59]">{item.note}</dd>
            </div>
          ))}
        </dl>

        {/* 4. Balanced 2-Column Detailed Specification Table (3 rows left, 3 rows right) */}
        <dl className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-x-16 border-b border-[#E2E8E3]">
          {projectSpecs.map((spec) => (
            <div
              key={spec.label}
              className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 py-4 items-baseline border-t border-[#E2E8E3]"
            >
              <dt className="sm:col-span-4 text-[15px] text-[#555F59]">{spec.label}</dt>
              <dd className="sm:col-span-8 text-base font-medium text-[#16392C]">{spec.value}</dd>
            </div>
          ))}
        </dl>

        {/* 5. Download Brochure Button Below Table, Left-Aligned */}
        <div className="mt-8">
          <a
            href={BROCHURE_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            download="Sampan_Metro_Square_Brochure.pdf"
            className="inline-flex items-center gap-2.5 rounded-[2px] bg-[#006344] hover:bg-[#004D34] h-[50px] px-7 text-[15px] font-semibold text-white transition-colors"
          >
            <span>Download Brochure</span>
            <FiDownload className="text-base" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
