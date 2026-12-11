import { SteyziPageContent } from "@/components/sections/steyzi-page";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Steyzi: PG & Hostel Management SaaS",
  description:
    "Steyzi unifies bed maps, KYC, UPI rent, gate passes, and a resident portal for PG owners and hostels in India—built and shipped by Vedasynk.",
  path: "/steyzi",
});

export default function SteyziPage() {
  return <SteyziPageContent />;
}
