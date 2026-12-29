"use client";

import BrochureDownloadModal from "@/components/BrochureDownloadModal";

export default function SampanMetroSquareBrochureModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <BrochureDownloadModal
      isOpen={isOpen}
      onClose={onClose}
      brochureId="sampan-metro-square"
      projectName="Sampan Metro Square"
      tagline="Ashulia Model Town, Dhaka"
      description="Download the complete Sampan Metro Square brochure with architectural floor plans, project specifications, amenities, and land-share details."
      highlights={[
        "12 Katha Land Area · 30 ft Roads on Both Sides",
        "B+G+12 Residential Building · 72 Exclusive Units",
        "1,300 sq. ft. Proposed Apartments (Approx.)",
      ]}
      image="/images/our-divisions/sampan-metro-square/sampanmetrosquare.jpeg"
      theme="metro-square"
    />
  );
}
