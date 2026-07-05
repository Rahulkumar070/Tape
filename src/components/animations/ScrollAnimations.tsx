"use client";

import { useEffect, useRef, useState, useCallback } from "react";

/* ─────────────────────────────────────────────
 * useScrollReveal
 * Triggers a CSS class when element enters viewport.
 * Returns a ref to attach + a boolean `isVisible`.
 * ──────────────────────────────────────────── */
export function useScrollReveal(options?: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { threshold = 0.15, rootMargin = "0px 0px -60px 0px", once = true } =
    options ?? {};

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}

/* ─────────────────────────────────────────────
 * useParallax
 * Returns a transform value that shifts on scroll.
 * `speed` controls how strong the effect is (negative = opposite).
 * ──────────────────────────────────────────── */
export function useParallax(speed: number = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        // How far the element center is from the viewport center, normalised
        const centerOffset =
          (rect.top + rect.height / 2 - windowHeight / 2) / windowHeight;
        setOffset(centerOffset * speed * 100);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial position
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return { ref, offset };
}

/* ─────────────────────────────────────────────
 * ScrollReveal component (declarative wrapper)
 * ──────────────────────────────────────────── */
type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "fade"
  | "scale"
  | "clip-up";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  as?: React.ElementType;
  threshold?: number;
  once?: boolean;
}

export function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 0.8,
  className = "",
  as: Tag = "div",
  threshold = 0.15,
  once = true,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal({ threshold, once });

  const baseStyles: React.CSSProperties = {
    transition: `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, clip-path ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
    willChange: "opacity, transform",
  };

  const variants: Record<
    RevealVariant,
    { hidden: React.CSSProperties; visible: React.CSSProperties }
  > = {
    "fade-up": {
      hidden: { opacity: 0, transform: "translateY(50px)" },
      visible: { opacity: 1, transform: "translateY(0)" },
    },
    "fade-down": {
      hidden: { opacity: 0, transform: "translateY(-50px)" },
      visible: { opacity: 1, transform: "translateY(0)" },
    },
    "fade-left": {
      hidden: { opacity: 0, transform: "translateX(-50px)" },
      visible: { opacity: 1, transform: "translateX(0)" },
    },
    "fade-right": {
      hidden: { opacity: 0, transform: "translateX(50px)" },
      visible: { opacity: 1, transform: "translateX(0)" },
    },
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    scale: {
      hidden: { opacity: 0, transform: "scale(0.92)" },
      visible: { opacity: 1, transform: "scale(1)" },
    },
    "clip-up": {
      hidden: {
        clipPath: "inset(100% 0 0 0)",
        opacity: 0,
        transform: "translateY(20px)",
      },
      visible: {
        clipPath: "inset(0 0 0 0)",
        opacity: 1,
        transform: "translateY(0)",
      },
    },
  };

  const stateStyles = isVisible
    ? variants[variant].visible
    : variants[variant].hidden;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ ...baseStyles, ...stateStyles }}
    >
      {children}
    </Tag>
  );
}

/* ─────────────────────────────────────────────
 * Parallax component (declarative wrapper)
 * ──────────────────────────────────────────── */
interface ParallaxProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  as?: React.ElementType;
}

export function Parallax({
  children,
  speed = 0.3,
  className = "",
  as: Tag = "div",
}: ParallaxProps) {
  const { ref, offset } = useParallax(speed);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        transform: `translateY(${offset}px)`,
        transition: "transform 0.1s linear",
        willChange: "transform",
      }}
    >
      {children}
    </Tag>
  );
}
