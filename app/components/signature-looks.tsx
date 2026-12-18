"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import generatedLooks from "../lib/looks.json";

type Look = {
  id: string;
  /** The fashion sense this look portrays, shown in the hero indicator. */
  name: string;
  /** A transparent cutout: figures full-length, feet near the bottom edge. */
  src: string;
  alt: string;
  /** Image width / height. */
  ratio: number;
};

// Stand-ins, shown until real look images exist. Drop look-<attire>.png (transparent background) into
// public/images and restart `npm run dev`: scripts/prepare-looks.mjs writes app/lib/looks.json and those replace these.
const STAND_INS: Look[] = [
  {
    id: "corporate",
    name: "Corporate",
    src: "/images/dandee-nocturne-cutout.png",
    alt: "A young woman in chocolate tailoring and a young man in a charcoal suit, standing together.",
    ratio: 1024 / 1536,
  },
  {
    id: "native",
    name: "Native",
    src: "/images/dandee-duo-cutout.webp",
    alt: "A man in a long charcoal coat and a woman in cream tailoring, side by side.",
    ratio: 1086 / 1448,
  },
  {
    id: "vintage",
    name: "Vintage",
    src: "/images/dandee-signature-campaign.webp",
    alt: "A man in a double-breasted charcoal suit and a woman in a cream jacket with wide trousers.",
    ratio: 1122 / 1402,
  },
  {
    id: "evening",
    name: "Evening",
    src: "/images/dandee-signature-motion.webp",
    alt: "A man in a charcoal overcoat and a woman in a burgundy coat, walking in stride.",
    ratio: 1122 / 1402,
  },
];

const LOOKS: Look[] = generatedLooks.length ? generatedLooks : STAND_INS;

export default function SignatureLooks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const portraitRef = useRef<HTMLDivElement>(null);

  const show = useCallback((next: number) => setActive(next), []);

  // Rest the rotation while the hero is off screen.
  useEffect(() => {
    const node = portraitRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const look = LOOKS[active];
  const resting = paused || !inView;

  return (
    <>
      <div className="signature-portrait" ref={portraitRef}>
        {LOOKS.map((item, index) => {
          const state = index === active ? "is-active" : "is-idle";
          return (
            <div
              key={item.id}
              className={`signature-cut ${state}`}
              style={{ "--ratio": item.ratio } as CSSProperties}
              role={index === active ? "img" : undefined}
              aria-label={index === active ? `${item.name}: ${item.alt}` : undefined}
              aria-hidden={index === active ? undefined : true}
            >
              <Image
                src={item.src}
                alt=""
                fill
                quality={90}
                sizes="(max-width: 600px) 90vw, 600px"
                preload={index === 0}
                loading={index === 0 ? undefined : "eager"}
                fetchPriority={index === 0 ? undefined : "low"}
              />
            </div>
          );
        })}
      </div>

      <div className="signature-looks" data-paused={resting} role="group" aria-label="Looks" style={{ "--count": LOOKS.length } as CSSProperties}>
        <span className="signature-look-name" key={look.id}>
          <span className="signature-look-index">{String(active + 1).padStart(2, "0")}</span>
          {look.name}
        </span>
        <div className="signature-look-steps">
          {LOOKS.map((item, index) => (
            <button
              key={item.id}
              className="signature-look-step"
              aria-label={`Show the ${item.name.toLowerCase()} look`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => show(index)}
            >
              <span className="signature-look-track">
                <span
                  className="signature-look-fill"
                  onAnimationEnd={index === active ? () => show((active + 1) % LOOKS.length) : undefined}
                />
              </span>
            </button>
          ))}
        </div>
        <button className="signature-look-toggle" aria-label={paused ? "Play looks" : "Pause looks"} onClick={() => setPaused((value) => !value)}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            {paused ? <path d="M3.5 2.2v9.6L11.5 7Z" fill="currentColor" /> : <path d="M4 2.5v9M10 2.5v9" stroke="currentColor" strokeWidth="1.5" />}
          </svg>
        </button>
      </div>
    </>
  );
}
