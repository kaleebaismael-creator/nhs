import type { Metadata } from "next";
import { NewsContent } from "@/components/news-content";
import { newsStories } from "@/lib/news";
import { getSanityNewsStories } from "@/lib/sanity-content";

export const metadata: Metadata = {
  title: "News & Stories",
  description:
    "Explore school features, student experiences, academic life and community stories from Nyamata High School.",
  openGraph: {
    title: "News & Stories | Nyamata High School",
    description:
      "Stories, experiences and ideas from the Nyamata High School community.",
    type: "website",
  },
};

export default async function NewsPage() {
  const cmsStories = await getSanityNewsStories();
  return <NewsContent stories={cmsStories?.length ? cmsStories : newsStories} />;
}
