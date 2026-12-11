import Link from "next/link";
import Image from "next/image";
import { CopyrightYear } from "@/components/copyright-year";

const footerLinks = [
  { label: "About the school", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "News & events", href: "/news" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <Link className="brand brand-footer" href="/">
            <Image
              className="brand-logo"
              src="/nyamata-crest.webp"
              alt=""
              width={52}
              height={52}
            />
            <span className="brand-name">
              <strong>Nyamata</strong>
              <span>High School</span>
            </span>
          </Link>
          <p>A school community in Nyamata, Bugesera District, Rwanda.</p>
        </div>
        <div className="footer-nav-wrap">
          <h2>Explore</h2>
          <nav className="footer-nav" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
          </nav>
        </div>
        <div className="footer-note">
          <h2>Stay connected</h2>
          <p>
            Official contact information and social channels will be listed once
            confirmed by the school.
          </p>
          <Link className="text-link text-link-light" href="/contact">
            Contact information <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© <CopyrightYear /> Nyamata High School</span>
        <div>
          <Link href="/privacy">Privacy</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
        <span className="footer-location">Nyamata · Rwanda</span>
      </div>
    </footer>
  );
}
