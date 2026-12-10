"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./PortfolioIntro.module.css";

type IntroPhase = "initial" | "playing" | "finished";

export default function PortfolioIntro({ children }: { children: ReactNode }) {
  const screen = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<IntroPhase>("initial");

  useEffect(() => {
    if (!screen.current) return;

    const { display, visibility, animationName } = window.getComputedStyle(screen.current);
    if (display === "none" || visibility === "hidden" || animationName === "none") {
      setPhase("finished");
      return;
    }

    setPhase((previous) => previous === "finished" ? previous : "playing");
    // Release keyboard focus even if the browser suppresses animation events.
    const fallback = window.setTimeout(() => setPhase("finished"), 5400);
    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <>
      {phase !== "finished" && (
        <div
          ref={screen}
          className={styles.screen}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setPhase("finished");
          }}
        >
          <div className={styles.content}>
            <div className={styles.emblem} aria-hidden="true">
              <span className={styles.orbit} />
              <span className={styles.monogram}>A<span>.</span></span>
            </div>
            <p className={styles.name}>Akash Samanta</p>
            <div className={styles.track} aria-hidden="true" />
            <p className={styles.status} role="status">Loading portfolio</p>
          </div>
        </div>
      )}
      <div className="portfolio-app-root" inert={phase === "playing"}>
        {children}
      </div>
    </>
  );
}
