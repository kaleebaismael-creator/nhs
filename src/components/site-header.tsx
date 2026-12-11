import Link from "next/link";
import Image from "next/image";
import { navigation } from "@/lib/navigation";
import { MobileNavigation } from "@/components/mobile-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Nyamata High School home">
          <Image
            className="brand-logo"
            src="/nyamata-crest.webp"
            alt=""
            width={52}
            height={52}
            priority
          />
          <span className="brand-name">
            <strong>Nyamata</strong>
            <span>High School</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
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
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
