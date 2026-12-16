import type { Metadata } from "next";
import { GalleryContent } from "@/components/gallery-content";
import { getSanityGalleryContent } from "@/lib/sanity-content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photographs of Nyamata High School students, learning, sports, practical projects and school life.",
  openGraph: {
    title: "Gallery | Nyamata High School",
    description:
      "A photographic archive of the people and experiences that make Nyamata High School.",
    type: "website",
  },
};

export default async function GalleryPage() {
  const content = await getSanityGalleryContent();
  return <GalleryContent collections={content?.collections} photos={content?.photos} />;
}
