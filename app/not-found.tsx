import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-not-found" tabIndex={-1} className="not-found-page">
      <span className="eyebrow accent">404 · A DIFFERENT DIRECTION</span>
      <h1>A little<br /><em>off course.</em></h1>
      <p>This page couldn’t be found. There’s still a world of DanDee to discover.</p>
      <div className="hero-actions">
        <Link className="primary-button" href="/">Return home</Link>
        <Link className="text-button" href="/#worlds">Explore the worlds</Link>
      </div>
    </main>
  );
}
