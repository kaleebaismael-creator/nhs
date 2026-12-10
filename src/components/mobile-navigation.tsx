"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/navigation";

export function MobileNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <button
        ref={menuButton}
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span /><span />
      </button>
      <nav
        className={`mobile-nav${menuOpen ? " is-open" : ""}`}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {navigation.map((item) => (
          <Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}<span aria-hidden="true">↗</span>
          </Link>
        ))}
        <Link href="/events" onClick={() => setMenuOpen(false)}>
          Events<span aria-hidden="true">↗</span>
        </Link>
        <Link href="/contact" onClick={() => setMenuOpen(false)}>
          Contact<span aria-hidden="true">↗</span>
        </Link>
        <Link className="mobile-admissions" href="/admissions" onClick={() => setMenuOpen(false)}>
          Admissions information<span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </>
  );
}
