"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { searchDestinations } from "../lib/site-search";
import navbarLogo from "../../public/brand/dandee-logo-navbar.png";

type Panel = "story" | "menu" | "campaign" | "search" | "bag";
export type Campaign = "signature" | "nocturne" | "editorial";
type CampaignDetail = { title: string; image: string; alt: string; caption: string; landscape: boolean };
type FashionLook = { name: string; src: string; alt: string };
const campaigns = {
  signature: {
    title: "The DanDee expression.",
    image: "/images/dandee-nocturne-cutout.png",
    alt: "A woman in chocolate tailoring and a man in a charcoal suit in an architectural studio.",
    caption: "Considered silhouettes. An independent point of view.",
    landscape: false,
  },
  nocturne: {
    title: "Quiet confidence.",
    image: "/images/dandee-nocturne.webp",
    alt: "A young male and female model in dark tailoring in a softly lit architectural studio.",
    caption: "A study in light, silhouette, and lasting presence.",
    landscape: true,
  },
  editorial: {
    title: "The art of being you.",
    image: "/images/dandee-editorial-triptych.webp",
    alt: "Three editorial portraits exploring DanDee menswear and womenswear.",
    caption: "One point of view. Many ways to make it your own.",
    landscape: false,
  },
};

const StorefrontContext = createContext<{
  openStory: () => void;
  openCampaign: (campaign: Campaign) => void;
  openLook: (look: FashionLook) => void;
} | null>(null);

export function useStorefront() {
  const context = useContext(StorefrontContext);
  if (!context) throw new Error("Storefront actions require StorefrontShell.");
  return context;
}

export function Wordmark({ hero = false }: { hero?: boolean }) {
  return (
    <span className={hero ? "wordmark wordmark--hero" : "wordmark"}>
      <span className="wordmark-name">{hero ? "Dandee" : "DanDee"}<span className="brand-period">.</span></span>
      <span className="wordmark-signature" data-text="Clothing">Clothing</span>
    </span>
  );
}

function Icon({ name }: { name: "close" | "menu" | "search" | "bag" }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "close" && <path d="m5 5 14 14M19 5 5 19" />}
      {name === "menu" && <path d="M4 8h16M4 16h16" />}
      {name === "search" && <><circle cx="10.8" cy="10.8" r="6.6" /><path d="m16 16 4.4 4.4" /></>}
      {name === "bag" && <><path d="M5.5 8h13l1 12H4.5l1-12Z" /><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2" /></>}
    </svg>
  );
}

export function StorefrontShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [campaign, setCampaign] = useState<Campaign>("signature");
  const [campaignOverride, setCampaignOverride] = useState<CampaignDetail | null>(null);
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const firstResultRef = useRef<HTMLAnchorElement>(null);
  const isPanelOpen = panel !== null;
  const activeCampaign = campaignOverride ?? campaigns[campaign];
  const matches = searchDestinations(query);
  const mainId = pathname === "/home" ? "main-home" : pathname === "/home/men" ? "main-men" : pathname === "/home/women" ? "main-women" : "main-not-found";
  const title = panel === "campaign" ? activeCampaign.title
    : panel === "story" ? "Made for the way you are."
    : panel === "bag" ? "Your bag"
    : panel === "search" ? "Search DanDee"
    : "Explore DanDee";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isPanelOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isPanelOpen]);

  useEffect(() => {
    if (!panel) return;
    const frame = requestAnimationFrame(() => {
      if (panel === "search") searchRef.current?.focus();
      else titleRef.current?.focus({ preventScroll: true });
      dialogRef.current?.scrollTo({ top: 0 });
    });
    return () => cancelAnimationFrame(frame);
  }, [panel]);

  // On the homepage the header sits on the hero; it turns to glass once the page scrolls.
  const overHero = pathname === "/home";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!overHero) return;
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [overHero]);

  function openCampaign(next: Campaign) { setCampaignOverride(null); setCampaign(next); setPanel("campaign"); }
  function openLook(look: FashionLook) {
    setCampaignOverride({ title: `${look.name}.`, image: look.src, alt: look.alt, caption: "An individual point of view. The DanDee expression.", landscape: false });
    setPanel("campaign");
  }
  function close() { setPanel(null); }
  function openSearch() { setQuery(""); setPanel("search"); }
  function current(href: string) { return pathname === href ? "page" as const : undefined; }

  return (
    <StorefrontContext.Provider value={{ openStory: () => setPanel("story"), openCampaign, openLook }}>
      <div id="page-top" />
      <a className="skip-link" href={`#${mainId}`}>Skip to content</a>
      <aside className="announcement" aria-label="DanDee announcement">
        <Link href="/home#worlds">
          <span>Considered style. For him. For her.</span>
          <span className="announcement-action">Explore <span aria-hidden="true">↗</span></span>
        </Link>
      </aside>
      <div className={overHero ? "header-wrap header-wrap--over-hero" : "header-wrap"} data-scrolled={overHero ? scrolled : undefined}>
        <header className="header">
          <div className="header-leading">
            <nav className="desktop-nav" aria-label="Collections">
              <Link className="nav-link" href="/home/men" aria-current={current("/home/men")}>Men</Link>
              <Link className="nav-link" href="/home/women" aria-current={current("/home/women")}>Women</Link>
            </nav>
            <button className="icon-button mobile-menu" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={panel === "menu"} aria-controls="site-dialog" onClick={() => setPanel("menu")}><Icon name="menu" /></button>
            <button className="icon-button mobile-search" aria-label="Search DanDee" aria-haspopup="dialog" aria-expanded={panel === "search"} aria-controls="site-dialog" onClick={openSearch}><Icon name="search" /></button>
          </div>
          <Link className="header-brand" href="/home" aria-label="DanDee Clothing home">
            <Image className="header-logo" src={navbarLogo} alt="" unoptimized loading="eager" />
          </Link>
          <nav className="header-actions" aria-label="About and shopping">
            <button className="nav-link header-about" aria-haspopup="dialog" aria-expanded={panel === "story"} aria-controls="site-dialog" onClick={() => setPanel("story")}>About</button>
            <div className="header-tools">
              <button className="icon-button desktop-search" aria-label="Search DanDee" aria-haspopup="dialog" aria-expanded={panel === "search"} aria-controls="site-dialog" onClick={openSearch}><Icon name="search" /></button>
              <button className="icon-button" aria-label="Open shopping bag" aria-haspopup="dialog" aria-expanded={panel === "bag"} aria-controls="site-dialog" onClick={() => setPanel("bag")}><Icon name="bag" /></button>
            </div>
          </nav>
        </header>
      </div>
      {children}
      <footer className="site-footer">
        <Link className="footer-brand" href="/home" aria-label="DanDee Clothing home"><Wordmark /></Link>
        <p>Less ordinary. <em>More you.</em></p>
        <div className="footer-bottom">
          <nav aria-label="Footer">
            <Link href="/home/men" aria-current={current("/home/men")}>Men</Link>
            <Link href="/home/women" aria-current={current("/home/women")}>Women</Link>
            <button onClick={() => setPanel("story")}>Our story</button>
          </nav>
          <span>© 2026 DanDee Clothing</span>
          <a className="back-to-top" href="#page-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
      <dialog id="site-dialog" ref={dialogRef} className={`brand-dialog ${panel === "campaign" ? "brand-dialog--campaign" : ""}`} aria-labelledby="panel-title" onCancel={(event) => { event.preventDefault(); close(); }} onKeyDown={(event) => { if (event.key === "Escape") { event.preventDefault(); close(); } }} onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
        <div className="dialog-content">
          <div className="dialog-top">
            <span className="eyebrow">DANDEE CLOTHING</span>
            <button className="icon-button" aria-label="Close panel" onClick={close}><Icon name="close" /></button>
          </div>
          <h2 id="panel-title" ref={titleRef} tabIndex={-1}>{title}</h2>
          {panel === "story" && <div className="panel-copy">
            <span className="eyebrow accent">AN INDEPENDENT POINT OF VIEW</span>
            <p>DanDee is an expression of individuality. A belief that the best thing you can wear is a little of yourself.</p>
            <p>Bold silhouettes. Quiet confidence. Clothes that make room for your character.</p>
            <p className="story-signoff">Less ordinary. More you.</p>
            <Link className="primary-button" href="/home#worlds" onClick={close}>Discover your world</Link>
          </div>}
          {panel === "menu" && <nav className="mobile-panel-nav" aria-label="Mobile navigation">
            <Link href="/home/men" aria-current={current("/home/men")} onClick={close}>Men</Link>
            <Link href="/home/women" aria-current={current("/home/women")} onClick={close}>Women</Link>
            <button onClick={() => setPanel("story")}>About</button>
            <button onClick={openSearch}>Search</button>
          </nav>}
          {panel === "bag" && <div className="bag-panel">
            <div className="bag-panel-icon" aria-hidden="true"><Icon name="bag" /></div>
            <p>Your bag is empty.</p>
            <span>Find something that feels like you.</span>
            <div className="bag-collections">
              <Link className="primary-button" href="/home/men" onClick={close}>Explore men</Link>
              <Link className="text-button" href="/home/women" onClick={close}>Explore women <span aria-hidden="true">↗</span></Link>
            </div>
          </div>}
          {panel === "search" && <div className="search-panel">
            <form role="search" onSubmit={(event) => { event.preventDefault(); firstResultRef.current?.focus(); }}>
              <label className="sr-only" htmlFor="brand-search">Search DanDee</label>
              <div className="search-input-wrap">
                <Icon name="search" />
                <input ref={searchRef} id="brand-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search DanDee" aria-describedby="search-status" autoComplete="off" />
                {query && <button type="button" className="icon-button" aria-label="Clear search" onClick={() => { setQuery(""); searchRef.current?.focus(); }}><Icon name="close" /></button>}
              </div>
            </form>
            <p className="search-status eyebrow" id="search-status" role="status">{query.trim() ? `${matches.length} ${matches.length === 1 ? "result" : "results"}` : "Explore DanDee"}</p>
            <div className="search-results">
              {matches.length ? matches.map((item, index) => <Link ref={index === 0 ? firstResultRef : undefined} key={item.href} href={item.href} onClick={close}><span>{item.title}<small>{item.description}</small></span><span aria-hidden="true">↗</span></Link>)
                : <p>No results for “{query}”. Try “men”, “women”, or “campaign”.</p>}
            </div>
          </div>}
          {panel === "campaign" && <div className="campaign-panel">
            <div className={`campaign-image ${activeCampaign.landscape ? "campaign-image--landscape" : ""}`}>
              <Image src={activeCampaign.image} alt={activeCampaign.alt} fill quality={90} sizes="(max-width: 600px) 90vw, 680px" />
            </div>
            <div className="campaign-caption"><span className="eyebrow accent">THE DANDEE EXPRESSION</span><p>{activeCampaign.caption}</p></div>
          </div>}
        </div>
      </dialog>
    </StorefrontContext.Provider>
  );
}
