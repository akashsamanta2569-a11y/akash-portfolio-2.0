"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import styles from "./PortfolioIntro.module.css";

type IntroPhase = "initial" | "playing" | "finished";

const INTRO_SEEN_KEY = "akash_portfolio_intro_seen";

export default function PortfolioIntro({ children }: { children: ReactNode }) {
  const screen = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<IntroPhase>("initial");

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setPhase("finished");
  }, []);

  useEffect(() => {
    if (!screen.current) return;

    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      alreadySeen = false;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const { display, visibility, animationName } = window.getComputedStyle(screen.current);

    if (
      alreadySeen ||
      prefersReducedMotion ||
      display === "none" ||
      visibility === "hidden" ||
      animationName === "none"
    ) {
      finishIntro();
      return;
    }

    setPhase((previous) => (previous === "finished" ? previous : "playing"));
    // Keep total intro duration within 1.2s–1.4s and release focus reliably
    const fallback = window.setTimeout(finishIntro, 1400);
    return () => window.clearTimeout(fallback);
  }, [finishIntro]);

  return (
    <>
      {phase !== "finished" && (
        <div
          ref={screen}
          className={styles.screen}
          onClick={finishIntro}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) finishIntro();
          }}
        >
          <div className={styles.content}>
            <div className={styles.emblem} aria-hidden="true">
              <span className={styles.orbit} />
              <span className={styles.monogram}>
                A<span>.</span>
              </span>
            </div>
            <p className={styles.name}>Akash Samanta</p>
            <div className={styles.track} aria-hidden="true" />
            <p className={styles.status} role="status">
              Loading portfolio
            </p>
          </div>
        </div>
      )}
      <div className="portfolio-app-root" inert={phase === "playing"}>
        {children}
      </div>
    </>
  );
}
