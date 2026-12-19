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

const socialLinks = [
  { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/dandee_clothings/" },
  { platform: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@dandee.clothings" },
  { platform: "x", label: "X", href: "https://x.com/dandee_clothings" },
] as const;

function SocialIcon({ platform }: { platform: "x" | "instagram" | "tiktok" }) {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {platform === "x" && <path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 15.6 6.4 22H3.2l7.4-8.5L.8 2h6.5l4.5 6 5.1-6h2Zm-1.1 18h1.7L6.4 3.9H4.6L17.8 20Z" />}
      {platform === "instagram" && <g fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none" /></g>}
      {platform === "tiktok" && <path fill="currentColor" d="M16.3 2c.3 2.6 1.8 4.1 4.7 4.3v3.2a9 9 0 0 1-4.7-1.4v7.1a6.3 6.3 0 1 1-5.4-6.3v3.3a3.1 3.1 0 1 0 2.2 3V2h3.2Z" />}
    </svg>
  );
}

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

        <h1 className="cs-title" id="coming-soon-title">
          <span className="sr-only">DanDee Clothing is </span>
          <span className="cs-title-line">Coming</span> <em className="cs-title-soon">soon.</em>
        </h1>

        <p className="cs-message">A new expression of style.<br />Made to be your own.</p>
        <span className="cs-rule" aria-hidden="true" />
        <p className="cs-audience">For him. For her.</p>
        <nav className="cs-socials" aria-label="Follow DanDee">
          {socialLinks.map(({ platform, label, href }) => (
            <a key={platform} className="cs-social" href={href} target="_blank" rel="noopener noreferrer" aria-label={`DanDee on ${label} (opens in a new tab)`} title={label}>
              <SocialIcon platform={platform} />
            </a>
          ))}
        </nav>
      </section>

      <footer className="cs-foot">
        <p className="cs-legal">© 2026 DanDee Clothing</p>
        <div className="cs-brand" aria-hidden="true">
          <span className="cs-brand-name">DanDee<span className="cs-brand-dot">.</span></span>
        </div>
      </footer>
    </main>
  );
}
