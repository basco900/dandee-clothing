"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useReducer, type CSSProperties } from "react";
import generatedLooks from "../lib/looks.json";
import { initialLookPlayer, lookPlayerReducer, LOOK_TIMING } from "../lib/look-player";

export type Look = {
  id: string;
  /** The fashion sense this look portrays, shown in the hero indicator. */
  name: string;
  /** A transparent cutout: figures full-length, feet near the bottom edge. */
  src: string;
  /** Positions of the angled seams, in percent of the source image width. */
  cuts?: number[];
  alt: string;
  /** Image width / height. */
  ratio: number;
};

// Keep the four shipped looks available even before the generated manifest is prepared.
const FALLBACK_LOOKS: Look[] = [
  {
    id: "corporate",
    name: "Corporate",
    src: "/images/look-corporate.webp",
    cuts: [44, 76],
    alt: "A young woman in chocolate tailoring and a young man in a charcoal suit, standing together.",
    ratio: 1024 / 1536,
  },
  {
    id: "native",
    name: "Native",
    src: "/images/look-native.webp",
    cuts: [50, 78],
    alt: "A woman in a champagne iro-and-buba and gele beside a man in an oxblood agbada and fila cap.",
    ratio: 1024 / 1536,
  },
  {
    id: "vintage",
    name: "Vintage",
    src: "/images/look-vintage.webp",
    cuts: [45, 77],
    alt: "A woman and man in tobacco suede jackets, flared trousers, silk scarf detailing, and leather boots.",
    ratio: 1024 / 1536,
  },
  {
    id: "evening",
    name: "Evening",
    src: "/images/look-evening.webp",
    cuts: [45, 73],
    alt: "A woman in a one-shoulder black velvet gown beside a man in a black tuxedo and bow tie.",
    ratio: 1024 / 1536,
  },
];

const LOOKS: Look[] = generatedLooks.length ? generatedLooks : FALLBACK_LOOKS;

/** Every panel uses the full source at the same scale; only its visible polygon changes. */
function slicePanels(look: Look) {
  const [firstPosition, second] = look.cuts ?? [31, 74];
  const tilt = Math.min(24, (second - firstPosition - 12) / 1.8);
  // Give the center panel more room without moving the right seam or changing either angle.
  const first = firstPosition - 3;
  const firstBottom = first + tilt;
  const secondBottom = second - tilt * .65;
  const before = (value: number) => `calc(${value}% - var(--slice-gap))`;
  const after = (value: number) => `calc(${value}% + var(--slice-gap))`;
  const clips = [
    `polygon(0 0, ${before(first)} 0, ${before(firstBottom)} 100%, 0 100%)`,
    `polygon(${after(first)} 0, ${before(second)} 0, ${before(secondBottom)} 100%, ${after(firstBottom)} 100%)`,
    `polygon(${after(second)} 0, 100% 0, 100% 100%, ${after(secondBottom)} 100%)`,
  ];
  const slopes = [tilt, (tilt - tilt * .65) / 2, -tilt * .65];
  const travel = [-.85, .9, -.85];
  return clips.map((clip, index) => {
    const y = travel[index] * 100;
    const x = slopes[index] * travel[index];
    return {
      clip,
      motion: {
        "--exit-x": `${x}%`, "--exit-y": `${y}%`,
        "--enter-x": `${-x}%`, "--enter-y": `${-y}%`,
      } as CSSProperties,
    };
  });
}


export default function SignatureLooks({ onLookChange }: { onLookChange?: (look: Look) => void }) {
  const [player, dispatch] = useReducer(lookPlayerReducer, initialLookPlayer);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const active = player.active;

  const show = useCallback((next: number) => {
    dispatch({ type: "request", index: next, immediate: reducedMotion });
  }, [reducedMotion]);

  // Rest the rotation while the hero is off screen.
  useEffect(() => {
    const node = portraitRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateVisibility = () => setPageVisible(!document.hidden);
    const updateMotion = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) dispatch({ type: "reduce-motion" });
    };
    updateVisibility();
    updateMotion();
    document.addEventListener("visibilitychange", updateVisibility);
    preference.addEventListener("change", updateMotion);
    return () => {
      document.removeEventListener("visibilitychange", updateVisibility);
      preference.removeEventListener("change", updateMotion);
    };
  }, []);

  const look = LOOKS[active];
  useEffect(() => { onLookChange?.(look); }, [look, onLookChange]);
  const resting = paused || !inView || !pageVisible || reducedMotion;

  // CSS can finish before hydration attaches its animation-end handler. Keep a
  // deadline as a fallback so all four homepage looks continue rotating.
  useEffect(() => {
    if (player.phase === "holding" || !inView || !pageVisible || reducedMotion) return;
    const entering = player.phase === "entering";
    const timer = setTimeout(() => {
      dispatch({ type: entering ? "entry-finished" : "exit-finished" });
    }, (entering ? LOOK_TIMING.enter : LOOK_TIMING.exit) + 100);
    return () => clearTimeout(timer);
  }, [player.phase, player.revision, inView, pageVisible, reducedMotion]);

  // Rotation does not depend on the progress bars being visible on small screens.
  useEffect(() => {
    if (resting || player.phase !== "holding") return;
    const timer = setTimeout(() => show((active + 1) % LOOKS.length), LOOK_TIMING.hold);
    return () => clearTimeout(timer);
  }, [active, player.phase, resting, show]);

  return (
    <>
      <div className="signature-portrait" ref={portraitRef} data-resting={resting} data-in-view={inView && pageVisible} style={{ "--look-enter": `${LOOK_TIMING.enter}ms`, "--look-exit": `${LOOK_TIMING.exit}ms` } as CSSProperties}>
        {LOOKS.map((item, index) => {
          const state = index === active ? `is-${player.phase}` : "is-idle";
          return (
            <div
              key={item.id}
              className={`signature-cut ${state}`}
              style={{ "--ratio": item.ratio } as CSSProperties}
              role={index === active ? "img" : undefined}
              aria-label={index === active ? `${item.name}: ${item.alt}` : undefined}
              aria-hidden={index === active ? undefined : true}
            >
              {slicePanels(item).map((slice, sliceIndex) => (
                <div
                  key={`${item.id}-${player.revision}-${sliceIndex}`}
                  className={`signature-panel signature-panel--${sliceIndex + 1}`}
                  style={slice.motion}
                  aria-hidden="true"
                  onAnimationEnd={(event) => {
                    if (sliceIndex !== 0 || event.target !== event.currentTarget || index !== active) return;
                    if (event.animationName === "signature-panel-exit") dispatch({ type: "exit-finished" });
                    if (event.animationName === "signature-panel-reveal") dispatch({ type: "entry-finished" });
                  }}
                >
                  <div className="signature-slice" style={{ clipPath: slice.clip }}>
                    <Image
                    src={item.src}
                    alt=""
                    fill
                    quality={90}
                    sizes="(max-width: 600px) 90vw, 600px"
                    preload={index === 0 && sliceIndex === 0}
                    loading={index === 0 && sliceIndex === 0 ? undefined : "eager"}
                    fetchPriority={index === 0 && sliceIndex === 0 ? "high" : "low"}
                    />
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <div className="signature-looks" data-paused={resting} data-phase={player.phase} role="group" aria-label="Looks" style={{ "--count": LOOKS.length, "--look-hold": `${LOOK_TIMING.hold}ms` } as CSSProperties}>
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
              onClick={() => { setPaused(true); show(index); }}
            >
              <span className="signature-look-track">
                <span className="signature-look-fill" />
              </span>
            </button>
          ))}
        </div>
        <button className="signature-look-arrow" aria-label="Previous look" onClick={() => { setPaused(true); show(((player.queued ?? active) - 1 + LOOKS.length) % LOOKS.length); }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m14 5-7 7 7 7" /></svg>
        </button>
        <button className="signature-look-arrow" aria-label="Next look" onClick={() => { setPaused(true); show(((player.queued ?? active) + 1) % LOOKS.length); }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m10 5 7 7-7 7" /></svg>
        </button>
        <button className="signature-look-toggle" aria-label={paused ? "Play looks" : "Pause looks"} aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            {paused ? <path d="M3.5 2.2v9.6L11.5 7Z" fill="currentColor" /> : <path d="M4 2.5v9M10 2.5v9" stroke="currentColor" strokeWidth="1.5" />}
          </svg>
        </button>
      </div>
    </>
  );
}
