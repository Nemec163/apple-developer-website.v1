"use client";

import {
  type ChangeEvent,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CaretDown, CaretRight, Moon, Sun } from "@phosphor-icons/react";

import { LOCALES, type LocaleCode, useLocale } from "@/lib/i18n";

type ThemeMode = "dark" | "light";
type Rgb = { r: number; g: number; b: number };

const COLOR_STORAGE_KEY = "nmc:tweak-color";
const THEME_STORAGE_KEY = "nmc:tweak-theme";
const DEFAULT_COLOR = "#f5f5f0";
const DEFAULT_THEME: ThemeMode = "dark";
const TWEAK_EVENT = "nmc:tweak-color-change";
const TWEAK_THEME_EVENT = "nmc:tweak-theme-change";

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

function normalizeTheme(value: string | null): ThemeMode | null {
  return value === "dark" || value === "light" ? value : null;
}

function hexToRgb(hex: string) {
  return {
    r: Number.parseInt(hex.slice(1, 3), 16),
    g: Number.parseInt(hex.slice(3, 5), 16),
    b: Number.parseInt(hex.slice(5, 7), 16),
  };
}

function getRelativeLuminance({ r, g, b }: Rgb) {
  const toLinear = (channel: number) => {
    const value = channel / 255;

    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };

  return toLinear(r) * 0.2126 + toLinear(g) * 0.7152 + toLinear(b) * 0.0722;
}

function getContrastRatio(first: Rgb, second: Rgb) {
  const firstLuminance = getRelativeLuminance(first);
  const secondLuminance = getRelativeLuminance(second);
  const lighter = Math.max(firstLuminance, secondLuminance);
  const darker = Math.min(firstLuminance, secondLuminance);

  return (lighter + 0.05) / (darker + 0.05);
}

function getThemeSafeAccentHex(hex: string, theme: ThemeMode) {
  const source = hexToRgb(hex);
  const themeBackground = theme === "light" ? { r: 245, g: 245, b: 247 } : { r: 10, g: 10, b: 10 };

  if (getContrastRatio(source, themeBackground) >= 3) {
    return hex;
  }

  return theme === "light" ? "#000000" : "#ffffff";
}

function getCssRgb({ r, g, b }: Rgb) {
  return `${r} ${g} ${b}`;
}

function getCanvasRgb({ r, g, b }: Rgb) {
  return `${r},${g},${b}`;
}

function applyTweakAppearance(hex: string, theme: ThemeMode) {
  const source = hexToRgb(hex);
  const { r, g, b } = source;
  const root = document.documentElement;
  const rgb = `${r} ${g} ${b}`;
  const canvasRgb = `${r},${g},${b}`;
  const dimAlpha = theme === "light" ? 0.64 : 0.58;
  const faintAlpha = theme === "light" ? 0.36 : 0.32;
  const lineAlpha = theme === "light" ? 0.16 : 0.12;
  const line2Alpha = theme === "light" ? 0.28 : 0.22;
  const cursorSource = getRelativeLuminance(source) < 0.08 ? { r: 255, g: 255, b: 255 } : source;
  const cursorRgb = getCssRgb(cursorSource);
  const cursorLabel = getRelativeLuminance(cursorSource) > 0.45 ? "#0a0a0a" : "#f5f5f7";

  root.dataset.theme = theme;
  root.style.setProperty("color-scheme", theme);
  root.style.setProperty("--tweak-source-rgb", getCssRgb(source));
  root.style.setProperty("--tweak-source-canvas-rgb", getCanvasRgb(source));
  root.style.setProperty("--tweak-rgb", rgb);
  root.style.setProperty("--tweak-canvas-rgb", canvasRgb);
  root.style.setProperty("--fg", `rgb(${rgb})`);
  root.style.setProperty("--fg-dim", `rgb(${rgb} / ${dimAlpha})`);
  root.style.setProperty("--fg-faint", `rgb(${rgb} / ${faintAlpha})`);
  root.style.setProperty("--line", `rgb(${rgb} / ${lineAlpha})`);
  root.style.setProperty("--line-2", `rgb(${rgb} / ${line2Alpha})`);
  root.style.setProperty("--accent", `rgb(${rgb})`);
  root.style.setProperty("--cursor-rgb", cursorRgb);
  root.style.setProperty("--cursor-label", cursorLabel);

  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((meta) => {
    meta.content = theme === "light" ? "#f5f5f7" : "#0a0a0a";
  });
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
  const [color, setColor] = useState(DEFAULT_COLOR);
  const [theme, setTheme] = useState<ThemeMode>(DEFAULT_THEME);
  const colorRef = useRef(color);
  const themeRef = useRef(theme);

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

  useLayoutEffect(() => {
    const nextColor = normalizeHex(window.localStorage.getItem(COLOR_STORAGE_KEY)) ?? DEFAULT_COLOR;
    const nextTheme = normalizeTheme(window.localStorage.getItem(THEME_STORAGE_KEY)) ?? DEFAULT_THEME;

    colorRef.current = nextColor;
    themeRef.current = nextTheme;
    applyTweakAppearance(nextColor, nextTheme);

    const frame = window.requestAnimationFrame(() => {
      setColor(nextColor);
      setTheme(nextTheme);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    colorRef.current = color;
    themeRef.current = theme;
  }, [color, theme]);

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
    const syncPreferences = (event: StorageEvent) => {
      if (event.key === COLOR_STORAGE_KEY) {
        const nextColor = normalizeHex(event.newValue) ?? DEFAULT_COLOR;

        colorRef.current = nextColor;
        setColor(nextColor);
        applyTweakAppearance(nextColor, themeRef.current);
        window.dispatchEvent(
          new CustomEvent(TWEAK_EVENT, { detail: { color: nextColor, theme: themeRef.current } }),
        );
        return;
      }

      if (event.key === THEME_STORAGE_KEY) {
        const nextTheme = normalizeTheme(event.newValue) ?? DEFAULT_THEME;

        themeRef.current = nextTheme;
        setTheme(nextTheme);
        applyTweakAppearance(colorRef.current, nextTheme);
        window.dispatchEvent(
          new CustomEvent(TWEAK_THEME_EVENT, { detail: { color: colorRef.current, theme: nextTheme } }),
        );
      }
    };

    window.addEventListener("storage", syncPreferences);

    return () => window.removeEventListener("storage", syncPreferences);
  }, []);

  function updateColor(nextColor: string) {
    colorRef.current = nextColor;
    setColor(nextColor);
    applyTweakAppearance(nextColor, themeRef.current);
    window.localStorage.setItem(COLOR_STORAGE_KEY, nextColor);
    window.dispatchEvent(new CustomEvent(TWEAK_EVENT, { detail: { color: nextColor, theme: themeRef.current } }));
  }

  function toggleThemeMode() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const nextColor = getThemeSafeAccentHex(colorRef.current, nextTheme);

    setColor(nextColor);
    setTheme(nextTheme);
    colorRef.current = nextColor;
    themeRef.current = nextTheme;
    applyTweakAppearance(nextColor, nextTheme);
    window.localStorage.setItem(COLOR_STORAGE_KEY, nextColor);
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    window.dispatchEvent(new CustomEvent(TWEAK_EVENT, { detail: { color: nextColor, theme: nextTheme } }));
    window.dispatchEvent(new CustomEvent(TWEAK_THEME_EVENT, { detail: { color: nextColor, theme: nextTheme } }));
  }

  function handleColorInput(event: FormEvent<HTMLInputElement>) {
    updateColor(normalizeHex(event.currentTarget.value) ?? DEFAULT_COLOR);
  }

  function handleColorCommit(event: ChangeEvent<HTMLInputElement>) {
    updateColor(normalizeHex(event.currentTarget.value) ?? DEFAULT_COLOR);
  }

  const themeToggleLabel = theme === "dark" ? copy.tweak.switchToLightTheme : copy.tweak.switchToDarkTheme;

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
          <button
            aria-label={themeToggleLabel}
            aria-pressed={theme === "light"}
            className="tweak-theme-toggle"
            data-cursor="link"
            onClick={toggleThemeMode}
            tabIndex={isOpen ? 0 : -1}
            type="button"
          >
            {theme === "dark" ? (
              <Sun aria-hidden="true" size={20} weight="bold" />
            ) : (
              <Moon aria-hidden="true" size={20} weight="bold" />
            )}
          </button>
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
