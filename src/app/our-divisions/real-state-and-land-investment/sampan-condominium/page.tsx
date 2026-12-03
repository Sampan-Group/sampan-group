import type { Metadata } from "next";
import SampanCondominiumClient from "./components/SampanCondominiumClient";

export const metadata: Metadata = {
  title:
    "Sampan Condominium | Premium Serviced Apartments with Land Ownership",
  description:
    "Sampan Condominium at the Sampan Business District, Kanchpur — premium serviced apartments with land-share ownership, flexible stays, and connected lifestyle.",
};

export default function SampanCondominiumPage() {
  return <SampanCondominiumClient />;
}
