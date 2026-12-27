import type { Metadata } from "next";
import Link from "next/link";
import {
  FaBuilding,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaSubway,
  FaGraduationCap,
  FaUniversity,
  FaPlaneDeparture,
  FaDumbbell,
  FaSwimmingPool,
  FaUsers,
  FaPray,
  FaHelicopter,
  FaShieldAlt,
  FaCompass,
} from "react-icons/fa";
import SampanMetroSquareHero from "./components/SampanMetroSquareHero";
import SampanMetroSquareSpecs from "./components/SampanMetroSquareSpecs";
import SampanMetroSquareFloorPlan3D from "./components/SampanMetroSquareFloorPlan3D";
import SampanMetroSquareAmenities from "./components/SampanMetroSquareAmenities";
import SampanMetroSquareConnectivity from "./components/SampanMetroSquareConnectivity";
import SampanMetroSquareFindUs from "./components/SampanMetroSquareFindUs";
import SampanMetroSquareFAQ from "./components/SampanMetroSquareFAQ";
import SampanMetroSquareBrochure from "./components/SampanMetroSquareBrochure";
import UnitTypesAndSizes from "../components/UnitTypesAndSizes";
import LandShareStructure from "../components/LandShareStructure";
import FloorPlansViewer from "../components/FloorPlansViewer";
import LegalCredentialsModule from "../components/LegalCredentialsModule";
import WalkthroughRenderGallery from "../components/WalkthroughRenderGallery";
import RealEstateLocationMap from "../components/RealEstateLocationMap";
import RealEstateEnquiryForm from "../components/RealEstateEnquiryForm";
import DownloadableBrochureCTA from "../components/DownloadableBrochureCTA";
import SampanMetroSquareSiteVisit from "./components/SampanMetroSquareSiteVisit";
import SurroundingUniversitiesModule from "../components/SurroundingUniversitiesModule";

export const metadata: Metadata = {
  title: "Sampan Metro Square | Ashulia Land-Share Residential Project",
  description:
    "Own a piece of Ashulia's next address. A premium land-share residential project designed for those investing in a visionary future home, not just a plot.",
};

const facts = [
  { value: "12 Katha", label: "Land Footprint" },
  { value: "B+G 12", label: "Floors Architecture" },
  { value: "1,300± sq ft", label: "Expansive Units" },
  { value: "72 Shares", label: "Exclusive Allotted" },
];

const units = [
  {
    id: "type-a",
    name: "Type A - 1,300 sq ft Contemporary Suite",
    category: "3-Bedroom Layout",
    sizeSqFt: "1,300 sq ft",
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    priceRange: "BDT 58 Lacs",
    orientation: "South-East Facing",
    highlights: [
      "Spacious Master Suite with Private Balcony",
      "Open Concept Living & Dining Space",
      "Separate Servant / Utility Restroom",
    ],
  },
  {
    id: "type-b",
    name: "Type B - 1,480 sq ft Deluxe Corner Suite",
    category: "3-Bedroom Deluxe",
    sizeSqFt: "1,480 sq ft",
    bedrooms: 3,
    bathrooms: 3,
    balconies: 3,
    priceRange: "BDT 64 Lacs",
    orientation: "Corner Open View",
    highlights: [
      "Corner Unit with 3-Side Natural Cross Ventilation",
      "Fitted Gourmet Kitchen & Utility Veranda",
      "Dedicated Covered Car Parking Allocation",
    ],
  },
];

const landShareTiers = [
  {
    title: "Standard Residential Land Share",
    shareSize: "Undivided Proportional Katha",
    equityRatio: "1 Apartment Unit Share",
    keyBenefits: [
      "72 exclusive land shares allotted across 12 Katha footprint",
      "100% transparent construction cost sharing",
      "Direct mutual land deed registration & full owner mutation",
      "Zero developer intermediary profit markups",
    ],
  },
  {
    title: "Commercial & Corner Land Share",
    shareSize: "Premium Undivided Katha",
    equityRatio: "1 Unit + Parking Share",
    keyBenefits: [
      "Priority corner floor & panoramic unit selection",
      "Includes dedicated ground floor covered parking share",
      "100% transparent construction cost sharing",
      "High capital appreciation potential along the Ashulia Metro corridor",
    ],
  },
];

const locationBenefits = [
  {
    icon: FaSubway,
    title: "20 Mins to Metro Rail",
    description: "Only a 20-minute drive from the Uttara Metro Rail Station, ensuring rapid transit across Dhaka.",
    metric: "20 Mins",
    image: "/images/our-divisions/sampan-metro-square/metro-rail.jpeg",
  },
  {
    icon: FaGraduationCap,
    title: "8+ Universities & 16+ Schools",
    description: "Surrounded by 8+ reputable universities and 16+ top-tier academic institutions in the educational hub.",
    metric: "Education Hub",
    image: "/images/our-divisions/sampan-metro-square/university.jpeg",
  },
  {
    icon: FaUniversity,
    title: "5+ Major Banking Institutions",
    description: "Convenient proximity to 5+ major scheduled commercial banks and financial branches.",
    metric: "5+ Banks",
    image: "/images/our-divisions/sampan-metro-square/bank.jpg",
  },
  {
    icon: FaPlaneDeparture,
    title: "Direct Highway & Airport Access",
    description: "Direct access to the Ashulia Highway Interchange and Hazrat Shahjalal International Airport.",
    metric: "Rapid Corridor",
    image: "/images/our-divisions/sampan-metro-square/airport.jpeg",
  },
];

const elevatedAmenities = [
  {
    icon: FaBuilding,
    title: "B+G 12-Floor Modern Design",
    description: "Architectural B+G 12-floor building engineered for contemporary living with expansive units starting at 1,300+ sq ft.",
    tag: "Architecture",
    images: [
      { src: "/images/our-divisions/sampan-metro-square/metro-square.png", label: "Architecture" },
    ],
  },
  {
    icon: FaHelicopter,
    title: "Exclusive Rooftop Drone Port",
    description: "Future-ready rooftop drone landing station designed for aerial logistics and emergency accessibility.",
    tag: "Future-Ready",
    images: [
      { src: "/images/our-divisions/sampan-metro-square/drone.png", label: "Drone Port" },
    ],
  },
  {
    icon: FaSwimmingPool,
    title: "Gym & Private Swimming Pool",
    description: "State-of-the-art fitness gymnasium paired with an exclusive temperature-tempered private swimming pool.",
    tag: "Wellness",
    images: [
      { src: "/images/our-divisions/sampan-metro-square/modern-gym-interior.jpg.jpeg", label: "Fitness Gym" },
      { src: "/images/our-divisions/sampan-metro-square/swimming_pool.jpeg", label: "Infinity Pool" },
    ],
  },
  {
    icon: FaUsers,
    title: "Community Hall & Prayer Room",
    description: "Spacious multi-purpose community gathering hall alongside a serene, dedicated on-site prayer room.",
    tag: "Community",
    images: [
      { src: "/images/our-divisions/sampan-metro-square/community_hall.png", label: "Community Hall" },
      { src: "/images/our-divisions/sampan-metro-square/11.Prayers-Room.png", label: "Prayer Room" },
    ],
  },
];

const floorPlans = [
  {
    id: "fp-master",
    name: "Master Architectural Site Plan (12 Katha)",
    category: "Site Plan",
    sizeSqFt: "12 Katha Footprint",
    image: "/images/projects/unit-coming-soon.jpg",
    description: "Architectural footprint engineered on 12 Katha land with 40-ft road frontage, perimeter security, and landscaped setbacks.",
    features: ["12 Katha Master Land Footprint", "B+G 12-Floor Structural Grid", "Gated Security Guard Post"],
  },
  {
    id: "fp-typical",
    name: "Typical Floor Layout (B+G 12 Floors)",
    category: "Typical Floor",
    sizeSqFt: "Expansive Units (1,300+ sq ft)",
    image: "/images/concerns/sampan-dev-ltd.png",
    description: "Optimized residential floor layout with 3-side cross ventilation, high-speed passenger elevators, and dual fire exits.",
    features: ["Units starting at 1,300+ sq ft", "Dual High-Speed Elevators", "Continuous Natural Light Corridors"],
  },
];

const legalCredentials = [
  {
    authority: "Ministry of Land / AC Land",
    approvalTitle: "Clear Land Deed Titles & Mutation",
    referenceNumber: "CS, SA, RS & City Jorip Cleared",
    status: "100% Cleared",
    description: "All land parcels 100% mutated with clear land deed titles, zero encumbrances, and verified ownership records.",
  },
  {
    authority: "RAJUK / Local Municipality",
    approvalTitle: "Structural Building Clearance",
    referenceNumber: "B+G 12-Storey Engineering Clearance",
    status: "Approved",
    description: "Approved structural height and setback clearances under contemporary urban development guidelines.",
  },
];

const renders = [
  {
    id: "r-1",
    title: "Sampan Metro Square Exterior Elevation",
    category: "exterior" as const,
    categoryLabel: "Exterior Renders",
    image: "/images/projects/unit-coming-soon.jpg",
    type: "image" as const,
    description: "B+G 12-floor modern glass & contemporary facade designed for elevated urban living.",
  },
  {
    id: "r-2",
    title: "Living Room Interior Render",
    category: "interior" as const,
    categoryLabel: "Interior Vistas",
    image: "/images/projects/unit-coming-soon.jpg",
    type: "image" as const,
    description: "Expansive 3-bedroom living and dining area with ambient natural lighting and premium finishes.",
  },
];

const landmarks = [
  { landmark: "Eastern University (Ashulia Model Town)", distance: "0.8 km", driveTime: "2 Mins" },
  { landmark: "Manarat International University", distance: "1.2 km", driveTime: "3 Mins" },
  { landmark: "Daffodil International University (Smart Campus)", distance: "1.8 km", driveTime: "4 Mins" },
  { landmark: "Asian University of Bangladesh", distance: "2.0 km", driveTime: "4 Mins" },
  { landmark: "City University (Khagan Campus)", distance: "2.4 km", driveTime: "5 Mins" },
  { landmark: "Ahsanullah University (Campus Extension)", distance: "4.8 km", driveTime: "10 Mins" },
  { landmark: "BRAC University (Residential Campus)", distance: "5.5 km", driveTime: "12 Mins" },
  { landmark: "Uttara Metro Rail Station", distance: "6.5 km", driveTime: "20 Mins" },
  { landmark: "Hazrat Shahjalal Int'l Airport", distance: "12 km", driveTime: "25 Mins" },
];

export default function SampanMetroSquarePage() {
  return (
    <main className="bg-[#f3f6f2] text-[#183b2b] antialiased selection:bg-[#dc2626] selection:text-white">
      {/* 1. Hero */}
      <SampanMetroSquareHero />

      {/* 2. Project Specifications */}
      <SampanMetroSquareSpecs />

      {/* 3. Interactive 3D & 2D Floor Plan Experience */}
      <SampanMetroSquareFloorPlan3D />

      {/* 4. Building & Lifestyle Amenities - Beyond Your Front Door */}
      <SampanMetroSquareAmenities />

      {/* 5. Location & Connectivity - Closer to Everything That Matters */}
      <SampanMetroSquareConnectivity />

      {/* Google Maps Navigation & Directions */}
      <SampanMetroSquareFindUs />

      {/* 6. Land-Share Model - Equity & Ownership */}
      {/*  <LandShareStructure
        title="Equity & Ownership."
        subtitle="72 exclusive undivided land shares across 12 Katha with transparent construction cost sharing and direct deed registration."
        totalLandArea="12 Katha"
        totalSharesCount="72 Exclusive Shares"
        registrationStatus="Clear Land Deed Titles"
        tiers={landShareTiers}
        bgTheme="about-ivory"
        accentVariant="green"
      />*/}

      {/* 7. Frequently Asked Questions */}
      <SampanMetroSquareFAQ />

      {/* 8. Download Brochure */}
      <SampanMetroSquareBrochure />

      {/* 9. Book a Site Visit - Experience the Site */}
      <SampanMetroSquareSiteVisit />
    </main>
  );
}
