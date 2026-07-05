"use client";

import { ScrollReveal } from "@/components/animations/ScrollAnimations";

export function Testimonials() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        
        {/* Top Text Section */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-32 mb-16 lg:mb-24">
          {/* Left label */}
          <div className="lg:w-48 shrink-0">
            <ScrollReveal variant="fade-right" delay={0} duration={0.7}>
              <h3 className="text-sm font-bold text-black flex items-center gap-1">
                <span className="text-black/40">/</span> Testimonials
              </h3>
            </ScrollReveal>
          </div>
          
          {/* Right Content */}
          <div className="flex-1 max-w-4xl">
            <ScrollReveal variant="fade-up" delay={0.1} duration={1}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-[1.1] mb-8">
                "Tape completely changed how I capture ideas. It's so tactile and immediate."
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={0.3} duration={0.9}>
              <p className="text-base text-black/50 max-w-2xl leading-relaxed">
                Don't just take our word for it. Join thousands of producers, beatmakers, and sound designers who have already made Tape the centerpiece of their creative workflow.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1 */}
          <ScrollReveal variant="fade-up" delay={0} duration={0.9}>
            <div className="relative aspect-[4/5] w-full bg-[#f6f6f6] group flex flex-col justify-between p-8 md:p-10 transition-colors duration-300 hover:bg-[#efefef]">
              <div>
                <ScrollReveal variant="fade" delay={0.15} duration={0.6}>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </ScrollReveal>
                <ScrollReveal variant="fade-up" delay={0.25} duration={0.7}>
                  <h3 className="text-2xl font-medium tracking-tight text-black leading-snug">
                    "Finally, an audio tool that doesn't get in the way. The interface is stunning."
                  </h3>
                </ScrollReveal>
              </div>
              <ScrollReveal variant="fade-up" delay={0.35} duration={0.7}>
                <div>
                  <p className="text-sm font-bold text-black">Sarah Jenkins</p>
                  <p className="text-xs text-black/50 font-medium mt-1">Independent Producer</p>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>
          
          {/* Card 2 */}
          <ScrollReveal variant="fade-up" delay={0.15} duration={0.9}>
            <div className="relative aspect-[4/5] w-full bg-[#f6f6f6] group flex flex-col justify-between p-8 md:p-10 transition-colors duration-300 hover:bg-[#efefef]">
              <div>
                <ScrollReveal variant="fade" delay={0.3} duration={0.6}>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </ScrollReveal>
                <ScrollReveal variant="fade-up" delay={0.4} duration={0.7}>
                  <h3 className="text-2xl font-medium tracking-tight text-black leading-snug">
                    "I've written more songs this month than all year. Tape makes it effortless."
                  </h3>
                </ScrollReveal>
              </div>
              <ScrollReveal variant="fade-up" delay={0.5} duration={0.7}>
                <div>
                  <p className="text-sm font-bold text-black">Marcus Cole</p>
                  <p className="text-xs text-black/50 font-medium mt-1">Beatmaker</p>
                </div>
              </ScrollReveal>
            </div>
          </ScrollReveal>

          {/* Card 3 */}
          <ScrollReveal variant="fade-up" delay={0.3} duration={0.9}>
            <div className="relative aspect-[4/5] w-full bg-black group flex flex-col justify-end p-8 md:p-10">
              <div className="mb-2">
                <ScrollReveal variant="fade-up" delay={0.4} duration={0.8}>
                  <h3 className="text-3xl font-medium tracking-tight text-white mb-3">Join the club.</h3>
                  <p className="text-[15px] text-white/80 font-medium mb-8 max-w-[250px]">
                    Ready to elevate your sound? Start your free trial today.
                  </p>
                  <button className="bg-white text-black px-6 py-2.5 rounded-full text-xs font-bold transition-transform hover:scale-105">
                    Get Started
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
