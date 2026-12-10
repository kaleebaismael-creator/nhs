"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Page rendering failed", error);
  }, [error]);

  return (
    <main id="main-content" className="not-found">
      <div className="not-found-inner">
        <p className="eyebrow">SOMETHING WENT WRONG</p>
        <h1>We couldn’t load<br />this page.</h1>
        <p>Please try again. If the issue continues, return to the homepage.</p>
        <div className="closing-actions">
          <button className="button button-navy" type="button" onClick={reset}>Try again</button>
          <Link className="text-link" href="/">Go to homepage <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </main>
  );
}
