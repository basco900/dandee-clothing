"use client";

import Image from "next/image";
import Link from "next/link";
import { useStorefront } from "./storefront-shell";

export default function WorldPage({ world }: { world: "men" | "women" }) {
  const { openCampaign } = useStorefront();
  const isMen = world === "men";
  const other = isMen ? "women" : "men";
  return (
    <main id={`main-${world}`} tabIndex={-1} className={`world-page world-page--${world}`}>
      <section className="world-detail" aria-labelledby={`${world}-title`}>
        <div className="world-detail-content">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/home">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{isMen ? "Men" : "Women"}</span>
          </nav>
          <span className="eyebrow accent">
            DANDEE {isMen ? "MENSWEAR" : "WOMENSWEAR"}
          </span>
          <h1 id={`${world}-title`}>
            The world
            <br />
            <em>of {world}.</em>
          </h1>
          <p>
            {isMen
              ? "Strong silhouettes. A quieter kind of confidence."
              : "A confident silhouette. An expression of your own."}
          </p>
          <div className="hero-actions">
            <a href={`#${world}-editorial`} className="primary-button">
              Explore the expression
            </a>
            <Link href={`/home/${other}`} className="text-button">
              The world of {other}
            </Link>
          </div>
        </div>
        <div
          className="world-detail-visual"
          role="img"
          aria-label={
            isMen
              ? "DanDee menswear: a charcoal wool coat, ivory knitwear, and relaxed tailoring."
              : "DanDee womenswear: a sculptural oxblood coat, dark silk, and ivory tailored trousers."
          }
        >
          <div className="world-detail-crop" aria-hidden="true">
            <Image
              src={`/images/dandee-${world}-portrait.webp`}
              alt=""
              fill
              quality={90}
              sizes="(max-width: 900px) 90vw, 700px"
              preload
            />
          </div>
        </div>
      </section>
      <section
        id={`${world}-editorial`}
        className="world-editorial"
        aria-labelledby={`${world}-expression-title`}
      >
        <div>
          <span className="eyebrow accent">
            THE {isMen ? "MASCULINE" : "FEMININE"} EXPRESSION
          </span>
          <h2 id={`${world}-expression-title`}>
            Dress with
            <br />
            <em>intention.</em>
          </h2>
          <p>
            {isMen
              ? "Relaxed proportions. Sculptural layers. An individual point of view, from the first detail to the final silhouette."
              : "Beautifully considered proportions. Strength in the silhouette. Room to move, and the freedom to make it your own."}
          </p>
          <button
            className="text-button"
            onClick={() => openCampaign("nocturne")}
          >
            Discover the campaign <span aria-hidden="true">+</span>
          </button>
        </div>
        <div className="world-editorial-image">
          <Image
            src="/images/dandee-nocturne.webp"
            alt="A study in contemporary menswear and womenswear, photographed in a softly lit architectural studio."
            fill
            sizes="(max-width: 900px) 90vw, 55vw"
          />
        </div>
      </section>
    </main>
  );
}
