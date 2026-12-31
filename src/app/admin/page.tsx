import type { Metadata } from "next";
import { AdminCrm } from "@/components/admin/admin-crm";

export const metadata: Metadata = {
  title: "Leads Admin",
  description: "Internal Vedasynk Technologies lead management CRM.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminPage() {
  return <AdminCrm />;
}
