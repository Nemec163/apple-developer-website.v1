"use client";

import { type ChangeEvent, type FormEvent, useCallback, useEffect, useId, useRef, useState } from "react";

const STORAGE_KEY = "nmc:tweak-color";
const DEFAULT_COLOR = "#f5f5f0";
const TWEAK_EVENT = "nmc:tweak-color-change";

function normalizeHex(value: string | null) {
  if (!value) {
    return null;
  }

  const trimmed = value.trim();

  if (/^#[0-9a-f]{6}$/i.test(trimmed)) {
    return trimmed.toLowerCase();
  }

  return null;
}

function hexToRgb(hex: string) {
  return {
    r: Number.parseInt(hex.slice(1, 3), 16),
    g: Number.parseInt(hex.slice(3, 5), 16),
    b: Number.parseInt(hex.slice(5, 7), 16),
  };
}

function applyTweakColor(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const root = document.documentElement;
  const rgb = `${r} ${g} ${b}`;
  const canvasRgb = `${r},${g},${b}`;

  root.style.setProperty("--tweak-rgb", rgb);
  root.style.setProperty("--tweak-canvas-rgb", canvasRgb);
  root.style.setProperty("--fg", hex);
  root.style.setProperty("--fg-dim", `rgb(${rgb} / 0.58)`);
  root.style.setProperty("--fg-faint", `rgb(${rgb} / 0.32)`);
  root.style.setProperty("--line", `rgb(${rgb} / 0.12)`);
  root.style.setProperty("--line-2", `rgb(${rgb} / 0.22)`);
  root.style.setProperty("--accent", hex);
}

export function TweakButton() {
  const inputId = useId();
  const panelId = useId();
  const waveCanvas = useRef<HTMLCanvasElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [motion, setMotion] = useState<"idle" | "open" | "close">("idle");
  const motionTimeout = useRef<number | null>(null);
  const [color, setColor] = useState(() => {
    if (typeof window === "undefined") {
      return DEFAULT_COLOR;
    }

    return normalizeHex(window.localStorage.getItem(STORAGE_KEY)) ?? DEFAULT_COLOR;
  });

  const playMotion = useCallback((nextMotion: "open" | "close") => {
    if (motionTimeout.current) {
      window.clearTimeout(motionTimeout.current);
    }

    setMotion(nextMotion);
    motionTimeout.current = window.setTimeout(() => setMotion("idle"), nextMotion === "open" ? 2600 : 520);
  }, []);

  const closeTweak = useCallback(() => {
    setIsOpen(false);
    playMotion("close");
  }, [playMotion]);

  const toggleTweak = useCallback(() => {
    setIsOpen((current) => {
      const nextOpen = !current;
      playMotion(nextOpen ? "open" : "close");
      return nextOpen;
    });
  }, [playMotion]);

  useEffect(() => {
    applyTweakColor(color);
  }, [color]);

  useEffect(() => {
    return () => {
      if (motionTimeout.current) {
        window.clearTimeout(motionTimeout.current);
      }

      document.documentElement.removeAttribute("data-tweak-engaged");
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (isOpen || motion !== "idle") {
      root.dataset.tweakEngaged = "true";
      return;
    }

    root.removeAttribute("data-tweak-engaged");
  }, [isOpen, motion]);

  useEffect(() => {
    const canvas = waveCanvas.current;
    const context = canvas?.getContext("2d", { alpha: true });

    if (!canvas || !context || motion !== "open") {
      return;
    }

    const tint = hexToRgb(color);
    let frame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let centerX = 0;
    let centerY = 0;
    const startedAt = performance.now();
    const totalDuration = 2500;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const toggle = document.querySelector<HTMLElement>(".tweak-toggle");
      const rect = toggle?.getBoundingClientRect();
      centerX = rect ? rect.left + rect.width / 2 : width - 55;
      centerY = rect ? rect.top + rect.height / 2 : height - 55;
    };

    const rgba = (alpha: number) => `rgba(${tint.r}, ${tint.g}, ${tint.b}, ${alpha})`;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const easeOutQuart = (value: number) => 1 - (1 - value) ** 4;
    const tau = Math.PI * 2;

    const rings = [
      { delay: 0, duration: 1700, alpha: 0.72, width: 2.2 },
      { delay: 110, duration: 1850, alpha: 0.5, width: 1.4 },
      { delay: 260, duration: 2000, alpha: 0.38, width: 1.2 },
      { delay: 440, duration: 2150, alpha: 0.26, width: 1 },
      { delay: 640, duration: 2300, alpha: 0.18, width: 1 },
    ];

    const drawRing = (radius: number, alpha: number, lineWidth: number) => {
      if (alpha <= 0.002 || radius <= 0) {
        return;
      }

      context.strokeStyle = rgba(alpha);
      context.lineWidth = lineWidth;
      context.beginPath();
      context.arc(centerX, centerY, radius, 0, tau);
      context.stroke();
    };

    const draw = (now: number) => {
      const elapsed = now - startedAt;
      context.clearRect(0, 0, width, height);

      const maxRadius = Math.hypot(
        Math.max(centerX, width - centerX),
        Math.max(centerY, height - centerY),
      ) * 1.05;

      const bloomLocal = clamp(elapsed / 1500);

      if (bloomLocal > 0 && bloomLocal < 1) {
        const bloomRadius = 110 + bloomLocal * Math.min(width, height) * 0.85;
        const bloomAlpha = Math.sin(bloomLocal * Math.PI) ** 0.85 * 0.38;
        const gradient = context.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          bloomRadius,
        );
        gradient.addColorStop(0, rgba(bloomAlpha));
        gradient.addColorStop(0.32, rgba(bloomAlpha * 0.55));
        gradient.addColorStop(0.62, rgba(bloomAlpha * 0.18));
        gradient.addColorStop(1, rgba(0));
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      }

      const flashLocal = clamp(elapsed / 360);

      if (flashLocal > 0 && flashLocal < 1) {
        const flashRadius = 60 + flashLocal * 220;
        const flashAlpha = (1 - flashLocal) ** 1.6 * 0.55;
        const flash = context.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          flashRadius,
        );
        flash.addColorStop(0, rgba(flashAlpha));
        flash.addColorStop(1, rgba(0));
        context.fillStyle = flash;
        context.fillRect(0, 0, width, height);
      }

      rings.forEach((ring) => {
        const local = clamp((elapsed - ring.delay) / ring.duration);

        if (local <= 0 || local >= 1) {
          return;
        }

        const travel = easeOutQuart(local);
        const radius = 36 + travel * maxRadius;
        const fade = (1 - local) ** 1.1;
        drawRing(radius, ring.alpha * fade, ring.width);
      });

      if (elapsed < totalDuration) {
        frame = window.requestAnimationFrame(draw);
        return;
      }

      context.clearRect(0, 0, width, height);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frame);
      context.clearRect(0, 0, width, height);
    };
  }, [color, motion]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeTweak();
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [closeTweak, isOpen]);

  useEffect(() => {
    const syncColor = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) {
        return;
      }

      const nextColor = normalizeHex(event.newValue) ?? DEFAULT_COLOR;
      setColor(nextColor);
      applyTweakColor(nextColor);
    };

    window.addEventListener("storage", syncColor);

    return () => window.removeEventListener("storage", syncColor);
  }, []);

  function updateColor(nextColor: string) {
    setColor(nextColor);
    applyTweakColor(nextColor);
    window.localStorage.setItem(STORAGE_KEY, nextColor);
    window.dispatchEvent(new CustomEvent(TWEAK_EVENT, { detail: { color: nextColor } }));
  }

  function handleColorInput(event: FormEvent<HTMLInputElement>) {
    updateColor(normalizeHex(event.currentTarget.value) ?? DEFAULT_COLOR);
  }

  function handleColorCommit(event: ChangeEvent<HTMLInputElement>) {
    updateColor(normalizeHex(event.currentTarget.value) ?? DEFAULT_COLOR);
    closeTweak();
  }

  return (
    <>
      <div className="tweak-site-fx" data-motion={motion} aria-hidden="true">
        <canvas className="tweak-wave-canvas" ref={waveCanvas} />
      </div>
      <div className="tweak" data-motion={motion} data-open={isOpen}>
        <span className="tweak-bloom" aria-hidden="true" />
        <div className="tweak-panel" id={panelId} aria-hidden={!isOpen}>
          <div className="tweak-picker-shell">
            <input
              aria-label="Site tint"
              className="tweak-picker"
              data-cursor="link"
              id={inputId}
              onChange={handleColorCommit}
              onInput={handleColorInput}
              suppressHydrationWarning
              tabIndex={isOpen ? 0 : -1}
              type="color"
              value={color}
            />
            <label className="tweak-label mono" htmlFor={inputId}>
              color
            </label>
          </div>
        </div>
        <button
          aria-controls={panelId}
          aria-expanded={isOpen}
          className="tweak-toggle"
          data-cursor="link"
          onClick={toggleTweak}
          type="button"
        >
          tweak
        </button>
      </div>
    </>
  );
}
