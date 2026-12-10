import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nyamatahs.example"),
  title: {
    default: "Nyamata High School | Character & Knowledge",
    template: "%s | Nyamata High School",
  },
  description:
    "Discover Nyamata High School in Bugesera District, Rwanda, and find school, academic and admissions information for learners and families.",
  openGraph: {
    title: "Nyamata High School",
    description: "Character and knowledge at Nyamata High School in Bugesera District, Rwanda.",
    type: "website",
    locale: "en_RW",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
