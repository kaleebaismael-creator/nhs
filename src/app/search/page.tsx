import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SearchResults } from "@/components/search-results";

export const metadata: Metadata = {
  title: "Search",
  description: "Search public information on the Nyamata High School website.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero search-hero">
        <div className="page-hero-content">
          <div className="breadcrumbs"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>Search</span></div>
          <p className="eyebrow"><span className="eyebrow-line" />SITE SEARCH</p>
          <h1>Find what<br />you’re looking for.</h1>
          <form action="/search" className="search-form" role="search">
            <label className="sr-only" htmlFor="site-search">Search public information</label>
            <input id="site-search" type="search" name="q" maxLength={100} placeholder="Try “academics” or “admissions”" />
            <button type="submit" aria-label="Submit search">Search <span aria-hidden="true">↗</span></button>
          </form>
        </div>
      </section>
      <section className="search-results section-wrap">
        <Suspense fallback={<div className="empty-state search-empty">Loading search…</div>}>
          <SearchResults />
        </Suspense>
      </section>
    </main>
  );
}
