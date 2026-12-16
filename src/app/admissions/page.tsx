import type { Metadata } from "next";
import { AdmissionsContent } from "@/components/admissions-content";
import { getSanityAdmissionsGuide } from "@/lib/sanity-content";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Learn about Nyamata High School admissions, curriculum pathways, required academic records, day and boarding options, and application guidance.",
  openGraph: {
    title: "Admissions | Nyamata High School",
    description:
      "Discover admissions guidance and curriculum pathways at Nyamata High School.",
    type: "website",
  },
};

export default async function AdmissionsPage() {
  const guide = await getSanityAdmissionsGuide();
  return <AdmissionsContent guide={guide} />;
}
