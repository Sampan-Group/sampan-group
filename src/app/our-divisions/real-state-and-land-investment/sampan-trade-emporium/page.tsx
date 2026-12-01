import type { Metadata } from "next";
import SampanTradeEmporiumClient from "./components/SampanTradeEmporiumClient";

export const metadata: Metadata = {
  title: "Sampan Trade Emporium | The Sampan Business District",
  description:
    "An integrated commercial destination for retail, corporate business, healthcare and lifestyle at Kanchpur on the Dhaka–Chattogram Highway.",
  openGraph: {
    title: "Sampan Trade Emporium | The Sampan Business District",
    description:
      "Approx. 20 Katha • 14 Proposed Floors (B1 + B2 + G + 11) • Retail, Corporate Offices, Healthcare & Lifestyle at Kanchpur.",
    images: [
      {
        url: "/images/our-divisions/sampan-trade-emporium/sampan-trade-emporium-hero.webp",
        width: 819,
        height: 1024,
        alt: "Sampan Trade Emporium Architectural Visualization",
      },
    ],
  },
};

export default function SampanTradeEmporiumPage() {
  return <SampanTradeEmporiumClient />;
}
