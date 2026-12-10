"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { searchablePages } from "@/lib/content";

export function SearchResults() {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") || "").trim().slice(0, 100);
  const results = query
    ? searchablePages.filter((page) =>
        `${page.title} ${page.description} ${page.slug}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
      )
    : [];

  if (!query) {
    return (
      <div className="empty-state search-empty">
        <span className="empty-symbol" aria-hidden="true">⌕</span>
        <h2>Start with a search.</h2>
        <p>Search approved public information about the school.</p>
      </div>
    );
  }

  return (
    <>
      <p className="eyebrow">{results.length} {results.length === 1 ? "RESULT" : "RESULTS"} FOR “{query}”</p>
      {results.length ? (
        <div className="search-result-list">
          {results.map((result) => (
            <Link href={`/${result.slug}`} className="search-result" key={result.slug}>
              <div><span className="result-type">SCHOOL INFORMATION</span><h2>{result.title}</h2><p>{result.description}</p></div>
              <span className="result-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state search-empty">
          <span className="empty-symbol" aria-hidden="true">⌕</span>
          <h2>No results found.</h2>
          <p>Try a different search term, or explore the main sections of the website.</p>
          <Link className="text-link" href="/academics">Browse academics <span aria-hidden="true">↗</span></Link>
        </div>
      )}
    </>
  );
}
