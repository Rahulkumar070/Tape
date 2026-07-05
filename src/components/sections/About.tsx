"use client";

import { ScrollReveal, Parallax } from "@/components/animations/ScrollAnimations";

export function About() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        {/* Top Text Section */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-32 mb-16 lg:mb-24">
          {/* Left label */}
          <div className="lg:w-48 shrink-0">
            <ScrollReveal variant="fade-right" delay={0} duration={0.7}>
              <h3 className="text-sm font-bold text-black flex items-center gap-1">
                <span className="text-black/40">/</span> About
              </h3>
            </ScrollReveal>
          </div>

          {/* Right Content */}
          <div className="flex-1 max-w-4xl">
            <ScrollReveal variant="fade-up" delay={0.1} duration={1}>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-black leading-[1.1] mb-8">
                Tape reimagines the analog experience for the digital age,
                bringing tactile creativity back to your workflow.
              </h2>
            </ScrollReveal>
            <ScrollReveal variant="fade-up" delay={0.3} duration={0.9}>
              <p className="text-base text-black/50 max-w-2xl leading-relaxed">
                Think of it as a mirror for your inner world— capturing the
                colors, moods, and energy you project into the universe. Whether
                you're here for self-discovery, musical curiosity, or just for
                fun, our mission is simple: to help you hear yourself in a whole
                new light.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* 3 Column Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1 */}
          <ScrollReveal variant="fade-up" delay={0} duration={1}>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/5 group">
              <Parallax speed={0.2} className="absolute inset-0">
                <img
                  src="./aboutone.png"
                  alt="Boy using tape recorder"
                  className="w-full h-[120%] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Parallax>
              {/* Gradient overlay to make text readable */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 mix-blend-multiply transition-opacity group-hover:opacity-80"></div>

              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-white z-10">
                <ScrollReveal variant="fade-down" delay={0.2} duration={0.7}>
                  <h3 className="text-2xl font-medium tracking-tight">Create</h3>
                </ScrollReveal>
                <ScrollReveal variant="fade-up" delay={0.4} duration={0.7}>
                  <p className="text-sm text-white/90 font-medium max-w-[250px]">
                    Capture your raw ideas instantly with zero friction or
                    complicated setups.
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2 */}
          <ScrollReveal variant="fade-up" delay={0.15} duration={1}>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/5 group">
              <Parallax speed={0.25} className="absolute inset-0">
                <img
                  src="/abouttwo.png"
                  alt="Boy listening with headphones"
                  className="w-full h-[120%] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Parallax>
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 mix-blend-multiply transition-opacity group-hover:opacity-80"></div>

              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between text-white z-10">
                <ScrollReveal variant="fade-down" delay={0.35} duration={0.7}>
                  <h3 className="text-2xl font-medium tracking-tight">Listen</h3>
                </ScrollReveal>
                <ScrollReveal variant="fade-up" delay={0.5} duration={0.7}>
                  <p className="text-sm text-white/90 font-medium max-w-[250px]">
                    Monitor your recordings in real-time with crystal clarity and
                    zero latency.
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3 */}
          <ScrollReveal variant="fade-up" delay={0.3} duration={1}>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-black group">
              <Parallax speed={0.2} className="absolute inset-0">
                <img
                  src="/aboutthree.png"
                  alt="Boy using device outdoors"
                  className="w-full h-[120%] object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                />
              </Parallax>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20"></div>

              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end text-white z-10">
                <div className="mb-2">
                  <ScrollReveal variant="fade-up" delay={0.4} duration={0.8}>
                    <h3 className="text-2xl font-medium tracking-tight mb-2">
                      Capture the world.
                    </h3>
                    <p className="text-[15px] text-white/80 font-medium mb-6 max-w-[250px]">
                      What energy are you radiating today?
                    </p>
                    <button className="bg-white text-black px-5 py-2 rounded-full text-xs font-bold transition-transform hover:scale-105">
                      Start Recording
                    </button>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
