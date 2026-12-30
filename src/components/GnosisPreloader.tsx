"use client";

import { useEffect, useState } from "react";
import styles from "./GnosisPreloader.module.css";

/** Fired when the overlay starts fading out, so other overlays can wait their turn. */
export const PRELOADER_FADE_EVENT = "gnosis:preloader-fade";

interface GnosisPreloaderProps {
  /** Minimum time (ms) to show the animation before fading out */
  duration?: number;
  /** Set true to only show once per browser session */
  oncePerSession?: boolean;
  quote?: string;
}

export default function GnosisPreloader({
  duration = 2500,
  oncePerSession = false,
  quote = "Loading exciting opportunities.... please wait",
}: GnosisPreloaderProps) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (oncePerSession) {
      let seen = false;
      try {
        seen = sessionStorage.getItem("gnosis_preloader_seen") === "1";
      } catch {
        // sessionStorage unavailable — show the preloader
      }
      if (seen) {
        setVisible(false);
        return;
      }
    }

    // Prevent background scrolling while preloader is active
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.preloader = "active";

    const fadeTimer = setTimeout(() => {
      setFading(true);
      document.body.style.overflow = "";
      if (oncePerSession) {
        try {
          sessionStorage.setItem("gnosis_preloader_seen", "1");
        } catch {
          // ignore
        }
      }
      document.documentElement.dataset.preloader = "fading";
      window.dispatchEvent(new Event(PRELOADER_FADE_EVENT));
    }, duration);

    const unmountTimer = setTimeout(() => {
      setVisible(false);
      delete document.documentElement.dataset.preloader;
    }, duration + 650);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
      document.body.style.overflow = "";
      delete document.documentElement.dataset.preloader;
    };
  }, [duration, oncePerSession]);

  if (!visible) return null;

  return (
    <div
      id="gnosis-preloader"
      className={`${styles.overlay} ${fading ? styles.fadeOut : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Gnosis"
    >
      <div className={styles.stage}>
        <div className={styles.logoReveal}>
          <img
            src="/images/brand/gnosis-global-crest-gold.png"
            alt="Gnosis Crest"
            width={52}
            height={52}
            className={styles.crest}
          />
          <span className={styles.brandText}>GNOSIS</span>
        </div>

        <div className={styles.inkLine} />

        {/* 45-degree flat-vector SVG pencil */}
        <div className={styles.pencilWrapper} aria-hidden="true">
          <svg viewBox="0 0 64 64" width="54" height="54" fill="none">
            <g transform="rotate(45 32 32)">
              {/* Eraser */}
              <rect x="25" y="4" width="14" height="8" rx="2" fill="#F28B82" />
              {/* Silver Ferrule */}
              <rect x="25" y="12" width="14" height="5" fill="#CBD5E1" />
              <rect x="25" y="14" width="14" height="1.5" fill="#94A3B8" />
              {/* Pencil Body (3 shaded facets) */}
              <rect x="25" y="17" width="4.5" height="30" fill="#1D4ED8" />
              <rect x="29.5" y="17" width="5" height="30" fill="#3B82F6" />
              <rect x="34.5" y="17" width="4.5" height="30" fill="#60A5FA" />
              {/* Wood Cone */}
              <polygon points="25,47 39,47 32,59" fill="#F3D2A2" />
              {/* Graphite Tip */}
              <polygon points="29.5,54.5 34.5,54.5 32,59" fill="#1E293B" />
            </g>
          </svg>
        </div>
      </div>

      <p className={styles.quote}>{quote}</p>
    </div>
  );
}
