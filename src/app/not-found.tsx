import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <div className="not-found-inner">
        <span className="not-found-code">404</span>
        <p className="eyebrow">PAGE NOT FOUND</p>
        <h1>This page isn’t<br />part of the story.</h1>
        <p>The address may have changed, or the page may not be available yet.</p>
        <Link className="button button-navy" href="/">Back to homepage <span aria-hidden="true">↗</span></Link>
      </div>
    </main>
  );
}
