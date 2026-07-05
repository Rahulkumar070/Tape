"use client";

import { ScrollReveal } from "@/components/animations/ScrollAnimations";

export function Services() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        
        {/* Top Text Section */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-32 mb-16 lg:mb-24">
          {/* Left label */}
          <div className="lg:w-48 shrink-0">
            <ScrollReveal variant="fade-right" delay={0} duration={0.7}>
              <h3 className="text-sm font-bold text-black flex items-center gap-1">
                <span className="text-black/40">/</span> Services
              </h3>
            </ScrollReveal>
          </div>
          
          {/* Right Content */}
          <div className="flex-1 max-w-4xl">
            <ScrollReveal variant="fade-up" delay={0.1} duration={1}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-[1.1] mb-8">
                We offer bespoke audio solutions tailored for modern creators and visionary artists.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={0.3} duration={0.9}>
              <p className="text-base text-black/50 max-w-2xl leading-relaxed">
                Our services are designed to elevate your sonic identity. From custom sound design to advanced mixing and mastering, we provide the tools and expertise to bring your unique vision to life with uncompromising quality.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* 3 Column Grid (No Images) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1 */}
          <ScrollReveal variant="fade-up" delay={0} duration={0.9}>
            <div className="relative aspect-[4/5] w-full bg-[#f6f6f6] group flex flex-col justify-between p-8 md:p-10 transition-colors duration-300 hover:bg-[#efefef]">
              <ScrollReveal variant="fade-down" delay={0.1} duration={0.7}>
                <h3 className="text-3xl font-medium tracking-tight text-black">Sound Design</h3>
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={0.3} duration={0.7}>
                <p className="text-base text-black/60 font-medium max-w-[250px]">
                  Custom audio textures and Foley created from scratch to match your specific artistic direction.
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>
          
          {/* Card 2 */}
          <ScrollReveal variant="fade-up" delay={0.15} duration={0.9}>
            <div className="relative aspect-[4/5] w-full bg-[#f6f6f6] group flex flex-col justify-between p-8 md:p-10 transition-colors duration-300 hover:bg-[#efefef]">
              <ScrollReveal variant="fade-down" delay={0.25} duration={0.7}>
                <h3 className="text-3xl font-medium tracking-tight text-black">Mixing</h3>
              </ScrollReveal>
              <ScrollReveal variant="fade-up" delay={0.4} duration={0.7}>
                <p className="text-base text-black/60 font-medium max-w-[250px]">
                  Professional balancing, EQ, and spatial processing to ensure your tracks sound perfect on any system.
                </p>
              </ScrollReveal>
            </div>
          </ScrollReveal>

          {/* Card 3 */}
          <ScrollReveal variant="fade-up" delay={0.3} duration={0.9}>
            <div className="relative aspect-[4/5] w-full bg-black group flex flex-col justify-end p-8 md:p-10">
              <div className="mb-2">
                <ScrollReveal variant="fade-up" delay={0.4} duration={0.8}>
                  <h3 className="text-3xl font-medium tracking-tight text-white mb-3">Mastering</h3>
                  <p className="text-[15px] text-white/80 font-medium mb-8 max-w-[250px]">
                    The final polish. Ready for streaming, vinyl, or the club.
                  </p>
                  <button className="bg-white text-black px-6 py-2.5 rounded-full text-xs font-bold transition-transform hover:scale-105">
                    Book a Session
                  </button>
                </ScrollReveal>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
