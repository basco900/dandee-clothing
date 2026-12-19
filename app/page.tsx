import type { Metadata, Viewport } from "next";
import "./coming-soon.css";

export const metadata: Metadata = {
  title: "DanDee Clothing — Coming soon",
  description: "An independent house of considered style, for him and for her. The doors open soon.",
  openGraph: {
    title: "DanDee Clothing — Coming soon",
    description: "A new expression of style. Made to be your own.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a08",
  colorScheme: "dark",
};

export default function ComingSoon() {
  return (
    <main className="cs" id="main-coming-soon" aria-labelledby="coming-soon-title">
      <div className="cs-atmosphere" aria-hidden="true">
        <span className="cs-horizon" />
      </div>

      <section className="cs-center">
        <div className="cs-mark-wrap">
          <span className="cs-mark" role="img" aria-label="DanDee emblem" />
        </div>

        <p className="cs-eyebrow">A considered arrival</p>

        <h1 className="cs-title" id="coming-soon-title">
          <span className="sr-only">DanDee Clothing is </span>
          <span className="cs-title-line">Coming</span> <em className="cs-title-soon">soon.</em>
        </h1>

        <p className="cs-message">A new expression of style.<br />Made to be your own.</p>
        <span className="cs-rule" aria-hidden="true" />
        <p className="cs-audience">For him. For her.</p>
      </section>

      <footer className="cs-foot">
        <p className="cs-legal">© 2026 DanDee Clothing</p>
        <div className="cs-brand" aria-hidden="true">
          <span className="cs-brand-name">DanDee<span className="cs-brand-dot">.</span></span>
          <span className="cs-brand-signature">Clothing</span>
        </div>
      </footer>
    </main>
  );
}
