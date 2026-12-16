import type { Metadata } from "next";
import { TeamContent } from "@/components/team-content";
import { getSanityTeamDirectory } from "@/lib/sanity-content";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the leaders, educators and student representatives who shape life and learning at Nyamata High School.",
  openGraph: {
    title: "Our Team | Nyamata High School",
    description:
      "Learn about leadership, teaching and student representation at Nyamata High School.",
    type: "website",
  },
};

export default async function TeamPage() {
  const directory = await getSanityTeamDirectory();
  return <TeamContent directory={directory ?? undefined} />;
}
