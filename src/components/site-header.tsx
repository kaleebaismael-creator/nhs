import Link from "next/link";
import Image from "next/image";
import { navigation } from "@/lib/navigation";
import { MobileNavigation } from "@/components/mobile-navigation";
import type { SanitySiteSettings } from "@/lib/sanity-content";

export function SiteHeader({ settings }: { settings?: SanitySiteSettings | null }) {
  const schoolName = settings?.schoolName || "Nyamata High School";
  const [brandPrimary, ...brandSecondary] = schoolName.split(" ");
  const navItems = settings?.navigationLinks?.length
    ? [...settings.navigationLinks]
        .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
        .map(({ label, href }) => ({ label, href }))
    : navigation;

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label={`${schoolName} home`}>
          <Image
            className="brand-logo"
            src={settings?.crestUrl || "/nyamata-crest.webp"}
            alt=""
            width={52}
            height={52}
            priority
          />
          <span className="brand-name">
            <strong>{brandPrimary}</strong>
            <span>{brandSecondary.join(" ")}</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="search-link" href="/search" aria-label="Search the website">
            <span aria-hidden="true">⌕</span>
          </Link>
          <Link className="button button-small button-navy" href="/admissions">
            Admissions <span aria-hidden="true">↗</span>
          </Link>
          <MobileNavigation items={navItems} />
        </div>
      </div>
    </header>
  );
}
