import type { Metadata } from "next";
import VirtualTourClient from "@components/virtual-tour/VirtualTourClient";

export const metadata: Metadata = {
  title: "Virtual Campus Tour | SOIT RGPV Bhopal",
  description:
    "Explore the School of Information Technology (SOIT), RGPV Bhopal with an interactive 360° virtual tour and high-resolution photography of campus facilities, departments, classrooms, and labs.",
  keywords: [
    "SOIT RGPV Virtual Tour",
    "RGPV Campus 360 Tour",
    "School of Information Technology Campus Tour",
    "RGPV Bhopal Campus",
  ],
};

export default function VirtualTourPage() {
  return (
    <div className="
      size-full min-h-[calc(100dvh-5rem)] overflow-hidden bg-slate-950
    ">
      <VirtualTourClient />
    </div>
  );
}