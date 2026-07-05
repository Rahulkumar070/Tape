"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollAnimations";

const FOOTER_LINKS = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Changelog", href: "#changelog" },
  ],
  Company: [
    { label: "About", href: "#about" },
    { label: "Blog", href: "#blog" },
    { label: "Careers", href: "#careers" },
    { label: "Press Kit", href: "#press" },
  ],
  Support: [
    { label: "Help Center", href: "#help" },
    { label: "Community", href: "#community" },
    { label: "Status", href: "#status" },
    { label: "Contact", href: "#contact" },
  ],
  Legal: [
    { label: "Privacy", href: "#privacy" },
    { label: "Terms", href: "#terms" },
    { label: "Cookies", href: "#cookies" },
  ],
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] text-white w-full">
      {/* CTA Banner */}
      <div className="border-b border-white/10 w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col items-start gap-8 py-24 sm:py-32 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <ScrollReveal variant="fade-up" delay={0} duration={0.7}>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D81E2C] animate-pulse" />
                Ready to create?
              </span>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={0.15} duration={1.2} threshold={0.05}>
              <h2 className="text-5xl sm:text-6xl lg:text-8xl font-medium tracking-tighter leading-[1.05]">
                Start recording <br className="hidden sm:block" />
                <span className="text-white/40 italic font-light">today.</span>
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal variant="fade-up" delay={0.4} duration={0.8}>
            <Link
              href="#get-started"
              className="group flex items-center justify-center gap-3 bg-[#D81E2C] px-8 py-4 text-sm font-bold text-white transition-transform duration-300 hover:scale-105 rounded-full"
            >
              Get Started Free
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </ScrollReveal>
        </div>
      </div>

      {/* Footer links */}
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-12 py-16 sm:grid-cols-2 sm:py-24 lg:grid-cols-6">
          {/* Brand column */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <ScrollReveal variant="fade-up" delay={0} duration={0.8}>
              <div>
                <Link
                  href="/"
                  className="text-2xl font-bold tracking-tight flex items-start"
                >
                  Tape<sup className="ml-0.5 mt-1.5 text-[10px] text-white/50 font-semibold">[01]</sup>
                </Link>
                <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-white/50 font-medium">
                  Tape is a modern software studio known for creating innovative, cutting-edge tools geared towards music production and creative expression.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links], colIndex) => (
            <div key={category} className="lg:col-span-1">
              <ScrollReveal variant="fade-up" delay={0.1 + colIndex * 0.08} duration={0.7}>
                <h4 className="mb-6 text-[11px] font-bold uppercase tracking-[0.15em] text-white/30">
                  {category}
                </h4>
                <ul className="flex flex-col gap-4">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-[14px] text-white/70 font-medium transition-colors duration-200 hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <ScrollReveal variant="fade" delay={0.2} duration={0.8}>
          <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 sm:flex-row">
            <span className="text-[12px] font-medium text-white/40">
              &copy; {year} Tape. All rights reserved.
            </span>
            <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D81E2C]" />
              <span className="text-[11px] font-medium tracking-wide uppercase text-white/60">
                All systems operational
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
