"use client";

import { useEffect, useState } from "react";
import { BackgroundVideo } from "./BackgroundVideo";
import { WaveformCard } from "./WaveformCard";
import Link from "next/link";

const METADATA = [
  { label: "Year", value: "2026" },
  { label: "Platform", value: "Browser" },
  { label: "Tracks", value: "Unlimited" },
  { label: "Type", value: "Recording Studio" },
];

export function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small delay so the browser paints the initial frame first
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden text-white">
      <BackgroundVideo src="/hero.mp4" />

      <div className="relative flex w-full min-h-screen">
        {/* ── Left: Waveform preview card (desktop) ── */}
        <div className="hidden lg:flex w-[300px] xl:w-[340px] shrink-0 pl-10 pt-28 pb-10">
          <div
            className="transition-all duration-1000 ease-out"
            style={{
              transitionDelay: "0.6s",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateX(0)" : "translateX(-50px)",
            }}
          >
            <WaveformCard />
          </div>
        </div>

        {/* ── Right: Main content ── */}
        <div className="flex flex-1 flex-col justify-end px-6 pb-10 sm:px-10 sm:pb-14 lg:pl-16">
          {/* Metadata row */}
          <div className="flex flex-wrap gap-x-10 gap-y-3 sm:gap-x-14 mb-8">
            {METADATA.map((item, i) => (
              <div
                key={item.label}
                className="transition-all duration-700 ease-out"
                style={{
                  transitionDelay: `${0.1 * i}s`,
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateY(0)" : "translateY(30px)",
                }}
              >
                <span className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-white/35">
                  {item.label}
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.15em]">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Accent square */}
          <div
            className="mb-4 transition-all duration-700 ease-out"
            style={{
              transitionDelay: "0.3s",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "scale(1)" : "scale(0)",
            }}
          >
            <span className="inline-block h-2 w-2 bg-accent" aria-hidden />
          </div>

          {/* Title */}
          <div
            className="transition-all duration-[1.2s] ease-out"
            style={{
              transitionDelay: "0.2s",
              opacity: mounted ? 1 : 0,
              clipPath: mounted ? "inset(0 0 0 0)" : "inset(100% 0 0 0)",
              transform: mounted ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <h1 className="text-[clamp(4rem,14vw,12rem)] font-bold leading-[0.85] tracking-tighter">
              TAPE
            </h1>
          </div>

          {/* Bottom row: tagline + CTA */}
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div
              className="transition-all duration-900 ease-out"
              style={{
                transitionDelay: "0.5s",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(30px)",
              }}
            >
              <p className="max-w-xs text-[11px] uppercase leading-[1.8] tracking-[0.12em] text-white/50">
                Record, mix, and master tracks directly in your browser. No
                downloads. No installs.
              </p>
            </div>

            <div
              className="transition-all duration-900 ease-out"
              style={{
                transitionDelay: "0.7s",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(30px)",
              }}
            >
              <Link
                href="#get-started"
                className="group flex shrink-0 items-center gap-3"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.15em]">
                  Start Recording
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all duration-300 group-hover:border-white/40 group-hover:bg-white/10">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div
        id="hero-nav-sentinel"
        aria-hidden
        className="pointer-events-none absolute bottom-0 h-px w-full"
      />
    </section>
  );
}
