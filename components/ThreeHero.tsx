"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useState } from "react";
import { Grid, Pause, Play, Sparkles } from "lucide-react";
import type { SculptureMode } from "./Scene";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => (
    <div className="sculpture-loading-container" aria-hidden="true">
      <div className="sculpture-loading-pulse" />
      <span className="sculpture-loading-text">Loading 3D Sculpture...</span>
    </div>
  ),
});

function SculptureFallback({ mode }: { mode: SculptureMode }) {
  return (
    <div className="sculpture-fallback" role="img" aria-label={`Geometric ${mode} sculpture illustration`}>
      <div className="fallback-orbit fallback-orbit-outer" />
      <div className="fallback-orbit fallback-orbit-inner" />
      <div className="fallback-core">
        <span>AS</span>
      </div>
      <span className="fallback-caption">Interactive WebGL unavailable on this device</span>
    </div>
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function ThreeHero() {
  const [mode, setMode] = useState<SculptureMode>("orbital");
  const [isPaused, setIsPaused] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setWebglSupported(Boolean(gl));
    } catch {
      setWebglSupported(false);
    }
  }, []);

  return (
    <div
      className="sculpture-canvas-wrapper"
      role="region"
      aria-label="Interactive Three.js 3D kinetic sculpture"
    >
      {/* Top Status & Controls Bar */}
      <div className="sculpture-top-bar">
        <span className="sculpture-badge">
          <Sparkles size={11} className="sculpture-badge-icon" aria-hidden="true" />
          <span>{webglSupported ? "WebGL 3D Core" : "Geometric Core"}</span>
        </span>
        <div className="sculpture-mode-pills" role="tablist" aria-label="Sculpture mode">
          <button
            type="button"
            role="tab"
            className={`sculpture-pill ${mode === "orbital" ? "active" : ""}`}
            onClick={() => setMode("orbital")}
            aria-selected={mode === "orbital"}
            title="Switch to Orbital Sculpture"
          >
            Orbital
          </button>
          <button
            type="button"
            role="tab"
            className={`sculpture-pill ${mode === "prismatic" ? "active" : ""}`}
            onClick={() => setMode("prismatic")}
            aria-selected={mode === "prismatic"}
            title="Switch to Prismatic Sculpture"
          >
            Prismatic
          </button>
          <button
            type="button"
            role="tab"
            className={`sculpture-pill ${mode === "harmonic" ? "active" : ""}`}
            onClick={() => setMode("harmonic")}
            aria-selected={mode === "harmonic"}
            title="Switch to Harmonic Sculpture"
          >
            Harmonic
          </button>
        </div>
      </div>

      {/* 3D WebGL Canvas or Lightweight Fallback */}
      <div className="sculpture-canvas">
        {webglSupported ? (
          <SceneErrorBoundary fallback={<SculptureFallback mode={mode} />}>
            <Scene mode={mode} isPaused={isPaused} wireframe={wireframe} />
          </SceneErrorBoundary>
        ) : (
          <SculptureFallback mode={mode} />
        )}
      </div>

      {/* Bottom Floating Control Strip */}
      <div className="sculpture-bottom-bar">
        <div className="sculpture-hint">
          <span className="sculpture-radar-dot" aria-hidden="true" />
          <span>{isPaused ? "Animation Paused" : "Mouse Interactive • 360° Parallax"}</span>
        </div>
        <div className="sculpture-action-buttons">
          <button
            type="button"
            className={`sculpture-icon-btn ${wireframe ? "active" : ""}`}
            onClick={() => setWireframe(!wireframe)}
            aria-pressed={wireframe}
            aria-label={wireframe ? "Solid mode" : "Wireframe mode"}
            title={wireframe ? "Switch to Solid" : "Switch to Wireframe"}
            disabled={!webglSupported}
          >
            <Grid size={14} />
          </button>
          <button
            type="button"
            className={`sculpture-icon-btn ${isPaused ? "active" : ""}`}
            onClick={() => setIsPaused(!isPaused)}
            aria-pressed={isPaused}
            aria-label={isPaused ? "Resume rotation" : "Pause rotation"}
            title={isPaused ? "Resume rotation" : "Pause rotation"}
            disabled={!webglSupported}
          >
            {isPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}
