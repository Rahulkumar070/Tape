"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "YouTube", href: "#" },
];

export function Navbar() {
  const [time, setTime] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuAnimating, setMenuAnimating] = useState(false);
  const [contentReady, setContentReady] = useState(false);
  const [overHero, setOverHero] = useState(true);

  /* Live clock */
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const h = now.getHours();
      const m = String(now.getMinutes()).padStart(2, "0");
      const ampm = h >= 12 ? "PM" : "AM";
      setTime(`${String(h % 12 || 12).padStart(2, "0")}:${m} ${ampm}`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  /* Detect hero intersection */
  useEffect(() => {
    const sentinel = document.getElementById("hero-nav-sentinel");
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  /* Lock body scroll & close on Escape */
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  /* Stagger content in after overlay */
  useEffect(() => {
    if (menuAnimating) {
      const timer = setTimeout(() => setContentReady(true), 150);
      return () => clearTimeout(timer);
    } else {
      setContentReady(false);
    }
  }, [menuAnimating]);

  const openMenu = () => {
    setMenuOpen(true);
    requestAnimationFrame(() => setMenuAnimating(true));
  };

  const closeMenu = () => {
    setContentReady(false);
    setMenuAnimating(false);
    setTimeout(() => setMenuOpen(false), 600);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          overHero || menuOpen ? "text-white" : "text-foreground"
        }`}
      >
        <div className="flex h-20 w-full items-center justify-between px-6 lg:px-10">
          {/* ── Left: Menu trigger + Brand ── */}
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              className="group flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.18em]"
              onClick={() => (menuOpen ? closeMenu() : openMenu())}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="nav-menu"
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <span className="grid grid-cols-2 gap-[3px]" aria-hidden>
                  <span className="h-[3px] w-[3px] rounded-[1px] bg-current" />
                  <span className="h-[3px] w-[3px] rounded-[1px] bg-current" />
                  <span className="h-[3px] w-[3px] rounded-[1px] bg-current" />
                  <span className="h-[3px] w-[3px] rounded-[1px] bg-current" />
                </span>
              )}
              {menuOpen ? "Close" : "Menu"}
            </button>

            <Link
              href="/"
              className="text-sm font-bold uppercase tracking-[0.1em]"
              onClick={() => menuOpen && closeMenu()}
            >
              Tape<sup className="ml-0.5 text-[0.55em]">®</sup>
            </Link>
          </div>

          {/* ── Center: Clock ── */}
          <div className="hidden items-center gap-3 md:flex">
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em]">
              {time}
            </span>
            <span className="text-[11px] uppercase tracking-[0.15em] opacity-40">
              Local Time
            </span>
          </div>

          {/* ── Right: CTA + Accent button ── */}
          <div className="flex items-center gap-4">
            {menuOpen ? (
              /* Show action buttons when menu is open */
              <div className="flex items-center gap-3">
                <Link
                  href="#get-started"
                  onClick={closeMenu}
                  className="hidden sm:flex items-center gap-2 border border-white/20 hover:border-white/40 px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-white/5"
                >
                  Start Recording
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <>
                <div className="hidden items-center gap-3 lg:flex">
                  <span
                    className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-accent"
                    aria-hidden
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.15em]">
                    Start Recording
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.15em] opacity-40">
                    /Available
                  </span>
                </div>
                <Link
                  href="#get-started"
                  className="flex h-10 w-10 items-center justify-center bg-accent text-white transition-all duration-200 hover:scale-105 hover:brightness-110"
                  aria-label="Get started"
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* ── Full-screen menu overlay ── */}
      {menuOpen && (
        <nav
          id="nav-menu"
          aria-label="Site navigation"
          className="fixed inset-0 z-40"
          style={{ pointerEvents: menuAnimating ? "auto" : "none" }}
        >
          {/* Dark overlay background */}
          <div
            className="absolute inset-0 bg-[#0a0a0a]"
            style={{
              opacity: menuAnimating ? 1 : 0,
              transition: "opacity 0.5s cubic-bezier(0.76, 0, 0.24, 1)",
            }}
            onClick={closeMenu}
          />

          {/* Content wrapper */}
          <div className="relative h-full flex flex-col pt-24 pb-0">
            {/* Main area: Large text left + Menu card right */}
            <div className="flex-1 flex items-center px-6 sm:px-10 lg:px-16">

              {/* Left: Large decorative branding text */}
              <div
                className="hidden lg:flex flex-1 flex-col justify-center select-none"
                style={{
                  opacity: contentReady ? 1 : 0,
                  transform: contentReady ? "translateY(0)" : "translateY(40px)",
                  transition: "opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
                }}
              >
                <h2 className="text-[clamp(5rem,12vw,11rem)] font-bold leading-[0.85] tracking-tighter text-white/[0.04]">
                  RECORD
                  <br />
                  CREATE
                </h2>
              </div>

              {/* Right: Floating menu card */}
              <div
                className="w-full lg:w-[420px] xl:w-[460px] shrink-0"
                style={{
                  opacity: menuAnimating ? 1 : 0,
                  transform: menuAnimating ? "translateY(0) scale(1)" : "translateY(30px) scale(0.97)",
                  transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.15s",
                }}
              >
                <div className="bg-[#1a1a1a] rounded-2xl p-8 sm:p-10 relative overflow-hidden">
                  {/* Card header */}
                  <div className="flex items-center justify-between mb-10">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                      Menu
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse" />
                  </div>

                  {/* Navigation links */}
                  <div className="flex flex-col gap-1">
                    {NAV_LINKS.map((link, i) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        className="group flex items-center justify-between py-2"
                        style={{
                          opacity: contentReady ? 1 : 0,
                          transform: contentReady ? "translateX(0)" : "translateX(30px)",
                          transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.25 + i * 0.06}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${0.25 + i * 0.06}s`,
                        }}
                      >
                        <span className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white/90 group-hover:text-white transition-colors duration-200">
                          {link.label}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-white/0 group-hover:text-accent transition-all duration-300 group-hover:translate-x-0 -translate-x-2" />
                      </Link>
                    ))}
                  </div>

                  {/* Card CTA */}
                  <div
                    className="mt-10 pt-8 border-t border-white/[0.08]"
                    style={{
                      opacity: contentReady ? 1 : 0,
                      transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.6s",
                    }}
                  >
                    <Link
                      href="#get-started"
                      onClick={closeMenu}
                      className="group flex items-center justify-center gap-3 w-full bg-accent hover:bg-accent/90 py-4 rounded-full transition-all duration-300 hover:scale-[1.02]"
                    >
                      <span className="text-[12px] font-bold uppercase tracking-[0.15em] text-white">
                        Start Recording
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div
              className="px-6 sm:px-10 lg:px-16 border-t border-white/[0.06]"
              style={{
                opacity: contentReady ? 1 : 0,
                transform: contentReady ? "translateY(0)" : "translateY(10px)",
                transition: "opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.5s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.5s",
              }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-5 sm:py-6">
                {/* Social links */}
                <div className="flex items-center gap-5 sm:gap-6">
                  {SOCIAL_LINKS.map((social) => (
                    <Link
                      key={social.label}
                      href={social.href}
                      className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.15em] text-white/25 transition-colors duration-200 hover:text-white"
                    >
                      {social.label}
                    </Link>
                  ))}
                </div>

                {/* Copyright */}
                <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.15em] text-white/20">
                  Tape © {new Date().getFullYear()}
                </span>
              </div>
            </div>
          </div>
        </nav>
      )}
    </>
  );
}
