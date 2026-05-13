"use client";

import {
  type ChangeEvent,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { CaretDown, CaretRight } from "@phosphor-icons/react";

import { LOCALES, type LocaleCode, useLocale } from "@/lib/i18n";

const STORAGE_KEY = "nmc:tweak-color";
const DEFAULT_COLOR = "#f5f5f0";
const TWEAK_EVENT = "nmc:tweak-color-change";

const VISIBLE_LANGUAGES = 5;
const ARC_CENTER_DEG = 225;
const ARC_SPAN_DEG = 80;
const ARC_TOP_DEG = ARC_CENTER_DEG + ARC_SPAN_DEG / 2;
const ARC_BOTTOM_DEG = ARC_CENTER_DEG - ARC_SPAN_DEG / 2;
const ARC_STEP = (ARC_BOTTOM_DEG - ARC_TOP_DEG) / (VISIBLE_LANGUAGES - 1);
const OPTION_RADIUS = 156;
const TWEAK_CENTER = 123;
const LANGUAGE_OPTION_RADIUS = 18;
const VIEWPORT_EDGE_IN_TWEAK = TWEAK_CENTER + 55;
const WHEEL_PIXELS_PER_ITEM = 130;
const WHEEL_LINE_SIZE = 34;
const MAX_LANGUAGE_SCROLL = Math.max(0, LOCALES.length - VISIBLE_LANGUAGES);

function arcPosition(thetaDeg: number, radius: number) {
  const rad = (thetaDeg * Math.PI) / 180;
  return {
    left: TWEAK_CENTER + radius * Math.cos(rad),
    top: TWEAK_CENTER + radius * Math.sin(rad),
  };
}

function arrowEdgePosition(position: ReturnType<typeof arcPosition>, edge: "right" | "bottom") {
  if (edge === "right") {
    return {
      left: (position.left + LANGUAGE_OPTION_RADIUS + VIEWPORT_EDGE_IN_TWEAK) / 2,
      top: position.top,
    };
  }

  return {
    left: position.left,
    top: (position.top + LANGUAGE_OPTION_RADIUS + VIEWPORT_EDGE_IN_TWEAK) / 2,
  };
}

function clampLanguageScroll(value: number) {
  return Math.min(MAX_LANGUAGE_SCROLL, Math.max(0, value));
}

function positionStyle(position: ReturnType<typeof arcPosition>, opacity = 1) {
  return {
    "--lang-x": `${position.left}px`,
    "--lang-y": `${position.top}px`,
    "--lang-opacity": opacity.toFixed(3),
  } as CSSProperties;
}

function languageOptionStyle(slot: number) {
  const position = arcPosition(ARC_TOP_DEG + slot * ARC_STEP, OPTION_RADIUS);
  const edgeFade = Math.min(1, Math.max(0, Math.min(slot + 0.8, VISIBLE_LANGUAGES - 0.2 - slot)));

  return positionStyle(position, 0.2 + edgeFade * 0.8);
}

function normalizeWheelDelta(event: WheelEvent) {
  let delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;

  if (event.deltaMode === 1) {
    delta *= WHEEL_LINE_SIZE;
  } else if (event.deltaMode === 2) {
    delta *= window.innerHeight;
  }

  return delta;
}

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
  const { copy, locale, localeMeta, setLocale } = useLocale();
  const inputId = useId();
  const panelId = useId();
  const tweakRoot = useRef<HTMLDivElement | null>(null);
  const waveCanvas = useRef<HTMLCanvasElement | null>(null);
  const languagePopover = useRef<HTMLDivElement | null>(null);
  const languageScrollFrame = useRef<number | null>(null);
  const languageScrollRef = useRef(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [languageScroll, setLanguageScroll] = useState(0);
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
    setIsLanguageOpen(false);
    playMotion("close");
  }, [playMotion]);

  const toggleTweak = useCallback(() => {
    setIsOpen((current) => {
      const nextOpen = !current;
      playMotion(nextOpen ? "open" : "close");
      if (!nextOpen) {
        setIsLanguageOpen(false);
      }
      return nextOpen;
    });
  }, [playMotion]);

  const scrollLanguages = useCallback((direction: -1 | 1) => {
    const nextScroll = clampLanguageScroll(Math.round(languageScrollRef.current) + direction);
    languageScrollRef.current = nextScroll;
    setLanguageScroll(nextScroll);
  }, []);

  const selectLanguage = useCallback(
    (nextLocale: LocaleCode) => {
      setLocale(nextLocale);
    },
    [setLocale],
  );

  const handleLanguageKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        scrollLanguages(1);
        return;
      }

      if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        scrollLanguages(-1);
      }
    },
    [scrollLanguages],
  );

  const visibleLanguages = useMemo(
    () =>
      LOCALES.map((item, index) => ({ item, slot: index - languageScroll })).filter(
        ({ slot }) => slot >= -0.8 && slot <= VISIBLE_LANGUAGES - 0.2,
      ),
    [languageScroll],
  );

  const arrowUpPosition = useMemo(
    () => arrowEdgePosition(arcPosition(ARC_TOP_DEG, OPTION_RADIUS), "right"),
    [],
  );
  const arrowDownPosition = useMemo(
    () => arrowEdgePosition(arcPosition(ARC_BOTTOM_DEG, OPTION_RADIUS), "bottom"),
    [],
  );

  useEffect(() => {
    applyTweakColor(color);
  }, [color]);

  useEffect(() => {
    languageScrollRef.current = languageScroll;
  }, [languageScroll]);

  useEffect(() => {
    if (!isLanguageOpen) {
      if (languageScrollFrame.current) {
        window.cancelAnimationFrame(languageScrollFrame.current);
        languageScrollFrame.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();

      const delta = normalizeWheelDelta(event);

      if (delta === 0) {
        return;
      }

      const nextScroll = clampLanguageScroll(languageScrollRef.current + delta / WHEEL_PIXELS_PER_ITEM);
      languageScrollRef.current = nextScroll;

      if (languageScrollFrame.current) {
        return;
      }

      languageScrollFrame.current = window.requestAnimationFrame(() => {
        languageScrollFrame.current = null;
        setLanguageScroll(languageScrollRef.current);
      });
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("wheel", handleWheel);
      if (languageScrollFrame.current) {
        window.cancelAnimationFrame(languageScrollFrame.current);
        languageScrollFrame.current = null;
      }
    };
  }, [isLanguageOpen]);

  const centerScrollOnActive = useCallback(() => {
    const activeIndex = LOCALES.findIndex((item) => item.code === locale);

    if (activeIndex === -1) {
      return;
    }

    const center = Math.floor(VISIBLE_LANGUAGES / 2);
    const nextScroll = clampLanguageScroll(activeIndex - center);
    languageScrollRef.current = nextScroll;
    setLanguageScroll(nextScroll);
  }, [locale]);

  const toggleLanguage = useCallback(() => {
    setIsLanguageOpen((current) => {
      const next = !current;
      if (next) {
        centerScrollOnActive();
      }
      return next;
    });
  }, [centerScrollOnActive]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node) || tweakRoot.current?.contains(target)) {
        return;
      }

      if (isLanguageOpen) {
        setIsLanguageOpen(false);
        return;
      }

      closeTweak();
    };

    window.addEventListener("pointerdown", handlePointerDown, { capture: true });

    return () => window.removeEventListener("pointerdown", handlePointerDown, { capture: true });
  }, [closeTweak, isLanguageOpen, isOpen]);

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
  }

  return (
    <>
      <div className="tweak-site-fx" data-motion={motion} aria-hidden="true">
        <canvas className="tweak-wave-canvas" ref={waveCanvas} />
      </div>
      <div className="tweak" data-motion={motion} data-open={isOpen} ref={tweakRoot}>
        <span className="tweak-bloom" aria-hidden="true" />
        <div className="tweak-panel" id={panelId} aria-hidden={!isOpen}>
          <div className="tweak-picker-shell">
            <input
              aria-label={copy.tweak.siteTint}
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
          </div>
          <span className="tweak-hex" aria-hidden="true">
            {color.slice(1)}
          </span>
          <div className="tweak-lang" data-open={isLanguageOpen}>
            <button
              aria-controls={`${panelId}-languages`}
              aria-expanded={isLanguageOpen}
              aria-label={copy.tweak.languageToggle}
              className="tweak-lang-toggle"
              data-cursor="link"
              onClick={toggleLanguage}
              tabIndex={isOpen ? 0 : -1}
              type="button"
            >
              <span>{localeMeta.short}</span>
            </button>
          </div>
        </div>
        <div
          aria-label={copy.tweak.languageSelector}
          className="tweak-lang-popover"
          data-open={isLanguageOpen}
          id={`${panelId}-languages`}
          onKeyDown={handleLanguageKeyDown}
          ref={languagePopover}
          role="group"
        >
          <button
            aria-label={copy.tweak.previousLanguages}
            className="tweak-lang-arrow tweak-lang-arrow-up"
            data-cursor="link"
            disabled={languageScroll <= 0.001}
            onClick={() => scrollLanguages(-1)}
            style={positionStyle(arrowUpPosition)}
            tabIndex={isLanguageOpen ? 0 : -1}
            type="button"
          >
            <CaretRight aria-hidden="true" size={30} weight="bold" />
          </button>
          {visibleLanguages.map(({ item, slot }) => {
            return (
              <button
                aria-label={item.label}
                aria-pressed={item.code === locale}
                className="tweak-lang-option"
                data-active={item.code === locale}
                data-cursor="link"
                key={item.code}
                onClick={() => selectLanguage(item.code)}
                style={languageOptionStyle(slot)}
                tabIndex={isLanguageOpen ? 0 : -1}
                type="button"
              >
                {item.short}
              </button>
            );
          })}
          <button
            aria-label={copy.tweak.nextLanguages}
            className="tweak-lang-arrow tweak-lang-arrow-down"
            data-cursor="link"
            disabled={languageScroll >= MAX_LANGUAGE_SCROLL - 0.001}
            onClick={() => scrollLanguages(1)}
            style={positionStyle(arrowDownPosition)}
            tabIndex={isLanguageOpen ? 0 : -1}
            type="button"
          >
            <CaretDown aria-hidden="true" size={30} weight="bold" />
          </button>
        </div>
        <button
          aria-controls={panelId}
          aria-expanded={isOpen}
          className="tweak-toggle"
          data-cursor="link"
          onClick={toggleTweak}
          type="button"
        >
          {copy.tweak.label}
        </button>
      </div>
    </>
  );
}
