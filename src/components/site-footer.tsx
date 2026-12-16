import Link from "next/link";
import Image from "next/image";
import { CopyrightYear } from "@/components/copyright-year";
import type { SanitySiteSettings } from "@/lib/sanity-content";

const footerLinks = [
  { label: "About the school", href: "/about" },
  { label: "Our team", href: "/staff" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "News & events", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter({ settings }: { settings?: SanitySiteSettings | null }) {
  const schoolName = settings?.schoolName || "Nyamata High School";
  const [brandPrimary, ...brandSecondary] = schoolName.split(" ");
  const location = settings?.contact?.physicalAddress || "V36J+FRP, Nyamata, Rwanda";
  const directionsUrl =
    settings?.contact?.mapDirectionsUrl ||
    "https://www.google.com/maps/place/Nyamata+High+School/@-2.138796,30.0820778,17z";
  const mapUrl =
    settings?.contact?.mapEmbedUrl ||
    "https://www.google.com/maps?output=embed&q=Nyamata%20High%20School%2C%20V36J%2BFRP%2C%20Nyamata%2C%20Rwanda";

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <Link className="brand brand-footer" href="/">
            <Image
              className="brand-logo"
              src={settings?.crestUrl || "/nyamata-crest.webp"}
              alt=""
              width={52}
              height={52}
            />
            <span className="brand-name">
              <strong>{brandPrimary}</strong>
              <span>{brandSecondary.join(" ")}</span>
            </span>
          </Link>
          <p className="footer-tagline">
            {settings?.motto || "CHARACTER AND KNOWLEDGE"}
          </p>
          <p className="footer-location-line">
            <span aria-hidden="true" />
            {location}
          </p>
        </div>
        <div className="footer-nav-wrap">
          <h2>Explore the school</h2>
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </nav>
        </div>
        <div className="footer-note">
          <h2>Take the next step</h2>
          <p className="footer-note-title">Start with a conversation.</p>
          <p>
            Explore the information available to families, or get in touch with
            the school.
          </p>
          <div className="footer-actions">
            <Link className="footer-admissions-link" href="/admissions">
              Admissions <span aria-hidden="true">↗</span>
            </Link>
            <Link className="footer-contact-link" href="/contact">
              Contact us
            </Link>
          </div>
        </div>
      </div>
      <section className="footer-map" aria-labelledby="footer-map-title">
        <div className="footer-map-info">
          <h2 id="footer-map-title">Find us</h2>
          <p>Nyamata High School</p>
          <address>{location}</address>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="footer-map-frame">
          <iframe
            title="Map showing Nyamata High School in Nyamata, Rwanda"
            src={mapUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
      <div className="footer-bottom">
        <span>© <CopyrightYear /> {schoolName}</span>
        <nav aria-label="Legal information">
          <Link href="/privacy">Privacy</Link>
          <Link href="/accessibility">Accessibility</Link>
        </nav>
        <span className="footer-location">Nyamata · Rwanda</span>
      </div>
    </footer>
  );
}
