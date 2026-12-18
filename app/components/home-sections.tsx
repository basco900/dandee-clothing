"use client";

import Image from "next/image";
import Link from "next/link";
import SignatureLooks from "./signature-looks";
import { useStorefront, Wordmark } from "./storefront-shell";

export default function HomeSections() {
  const { openStory, openCampaign } = useStorefront();

  return (
    <main id="main-home" tabIndex={-1}>
      <section className="signature-hero" aria-label="Introducing DanDee Clothing">
        <div className="signature-intro">
          <span className="eyebrow">AN INDEPENDENT POINT OF VIEW</span>
          <a className="campaign-link" href="#campaign">Discover the campaign <span aria-hidden="true">+</span></a>
        </div>
        <div className="signature-stage">
          <h1 className="signature-wordmark" aria-label="DanDee Clothing"><Wordmark hero /></h1>
          <SignatureLooks />
          <span className="signature-side-note" aria-hidden="true">INDIVIDUAL BY NATURE.</span>
          <span className="signature-mobile-label" aria-hidden="true">Clothing</span>
        </div>
        <div className="signature-bottom">
          <p>Less ordinary.<br /><em>More you.</em></p>
          <div className="hero-actions">
            <a className="primary-button" href="#worlds">Explore the worlds</a>
            <button className="text-button" onClick={() => openCampaign("signature")}>View the look</button>
          </div>
          <span className="signature-credit">FOR HIM. FOR HER.<br />FOR YOURSELF.</span>
        </div>
      </section>

      <section
        id="campaign"
        className="nocturne-section"
        aria-labelledby="campaign-title"
      >
        <div className="nocturne-background">
          <Image
            src="/images/dandee-nocturne.webp"
            alt="The DanDee campaign: a young man and woman in dark tailored layers, lit by a beam of afternoon light."
            fill
            sizes="100vw"
          />
        </div>
        <div className="nocturne-content">
          <span className="eyebrow">THE DANDEE EXPRESSION</span>
          <h2 id="campaign-title">
            Quiet
            <br />
            confidence.
            <br />
            <em>Lasting presence.</em>
          </h2>
          <p>A point of view. A way of being.</p>
          <button
            className="primary-button"
            onClick={() => openCampaign("nocturne")}
          >
            View the campaign
          </button>
        </div>
        <div className="nocturne-footer">
          <span>A STUDY IN LIGHT &amp; SILHOUETTE</span>
          <a className="campaign-link" href="#worlds">
            Discover your world <span aria-hidden="true">+</span>
          </a>
        </div>
      </section>

      <section
        id="worlds"
        className="worlds-section"
        aria-labelledby="worlds-title"
      >
        <div className="section-heading">
          <span className="eyebrow accent">FIND YOUR EXPRESSION</span>
          <h2 id="worlds-title">
            Two worlds.
            <br />
            <em>One point of view.</em>
          </h2>
        </div>
        <div className="worlds-grid">
          <Link
            className="world-card world-card--men"
            href="/men"
            aria-label="Enter the world of men"
          >
            <div className="world-card-image" aria-hidden="true">
              <Image
                src="/images/dandee-men-portrait.webp"
                alt=""
                fill
                quality={90}
                sizes="(max-width: 360px) 90vw, (max-width: 900px) 46vw, 700px"
              />
            </div>
            <div className="world-card-copy">
              <span className="eyebrow">THE MASCULINE EXPRESSION</span>
              <h3>For him.</h3>
              <span className="world-card-link">
                Enter his world <span aria-hidden="true">+</span>
              </span>
            </div>
          </Link>
          <Link
            className="world-card world-card--women"
            href="/women"
            aria-label="Enter the world of women"
          >
            <div className="world-card-image" aria-hidden="true">
              <Image
                src="/images/dandee-women-portrait.webp"
                alt=""
                fill
                quality={90}
                sizes="(max-width: 360px) 90vw, (max-width: 900px) 46vw, 700px"
              />
            </div>
            <div className="world-card-copy">
              <span className="eyebrow">THE FEMININE EXPRESSION</span>
              <h3>For her.</h3>
              <span className="world-card-link">
                Enter her world <span aria-hidden="true">+</span>
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section
        id="edit"
        className="editorial-section"
        aria-labelledby="edit-title"
      >
        <div className="editorial-content">
          <span className="eyebrow accent">THE DANDEE EDIT</span>
          <h2 id="edit-title">
            The art of
            <br />
            <em>being you.</em>
          </h2>
          <p>
            A considered silhouette. A different point of view. An invitation to
            make it your own.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={openStory}>
              Inside DanDee
            </button>
            <a className="text-button" href="#worlds">
              Explore the worlds
            </a>
          </div>
        </div>
        <figure className="editorial-art">
          <div className="editorial-image">
            <Image
              src="/images/dandee-editorial-triptych.webp"
              alt="The DanDee edit: three staggered portraits of menswear and womenswear in charcoal and cream."
              fill
              sizes="(max-width: 900px) 90vw, 530px"
            />
          </div>
          <figcaption>
            <span>CONSIDERED STYLE. INDIVIDUAL CHARACTER.</span>
            <button
              className="campaign-link"
              onClick={() => openCampaign("editorial")}
            >
              View the edit <span aria-hidden="true">+</span>
            </button>
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
