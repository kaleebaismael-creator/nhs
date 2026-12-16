import type { Metadata } from "next";
import { ContactContent } from "@/components/contact-content";
import { contactPageContent } from "@/lib/contact";
import { getSanityContactContent } from "@/lib/sanity-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find Nyamata High School’s location, contact information, office directory and enquiry guidance.",
  openGraph: {
    title: "Contact | Nyamata High School",
    description:
      "Connect with Nyamata High School, explore the school location and find verified contact information.",
    type: "website",
  },
};

export default async function ContactPage() {
  const settings = await getSanityContactContent();
  const contact = settings?.contact;
  const content = settings
    ? {
        ...contactPageContent,
        phoneNumber: contact?.phoneNumber ?? null,
        emailAddress: contact?.emailAddress ?? null,
        physicalAddress: contact?.physicalAddress ?? contactPageContent.physicalAddress,
        mapDirectionsUrl: contact?.mapDirectionsUrl ?? contactPageContent.mapDirectionsUrl,
        mapEmbedUrl: contact?.mapEmbedUrl ?? contactPageContent.mapEmbedUrl,
        officeHours: contact?.officeHours ?? null,
        offices: settings.offices ?? contactPageContent.offices,
        socialLinks: settings.socialLinks ?? contactPageContent.socialLinks,
      }
    : contactPageContent;

  return <ContactContent content={content} />;
}
