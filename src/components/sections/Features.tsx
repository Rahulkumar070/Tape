"use client";

import { ScrollReveal, Parallax } from "@/components/animations/ScrollAnimations";

const FEATURES: {
  image: string;
  title: string;
  description: string;
  label: string;
}[] = [
  {
    image: "/features/multitrack.png",
    title: "Multitrack Recording",
    description: "Capture unlimited tracks directly in your browser with studio-grade audio quality. No plugins, no latency worries.",
    label: "€ 1200",
  },
  {
    image: "/features/layer.png",
    title: "Layer & Arrange",
    description: "Stack vocals, instruments, and samples on a visual timeline. Drag, trim, and loop with precision.",
    label: "€ 1199",
  },
  {
    image: "/features/mixer.png",
    title: "Built-in Mixer",
    description: "Per-track volume, panning, EQ, and effects. Everything you need to shape your sound, right in the browser.",
    label: "€ 1119",
  },
  {
    image: "/features/monitor.png",
    title: "Real-time Monitoring",
    description: "Near-zero latency monitoring so you can hear yourself as you record. No external DAW required.",
    label: "€ 249",
  },
  {
    image: "/features/cloud.png",
    title: "Cloud Sync",
    description: "Your projects save automatically and sync across devices. Start on your laptop, finish on your desktop.",
    label: "€ 299",
  },
  {
    image: "/features/export.png",
    title: "One-Click Export",
    description: "Export your final mix as WAV, FLAC, or MP3. Mastering-ready files in seconds, not minutes.",
    label: "€ 149",
  },
];

function FeatureCard({ 
  feature, 
  height,
  delay = 0,
}: { 
  feature: typeof FEATURES[0]; 
  height: string;
  delay?: number;
}) {
  return (
    <ScrollReveal variant="fade-up" delay={delay} duration={0.9}>
      <div className="flex flex-col gap-3 group cursor-pointer">
        <div className={`w-full bg-[#f6f6f6] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#efefef] overflow-hidden ${height}`}>
          <Parallax speed={0.15}>
            <img 
              src={feature.image} 
              alt={feature.title} 
              className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105" 
            />
          </Parallax>
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] font-bold text-black tracking-tight">{feature.title}</span>
          <span className="text-[10px] text-black/50 mt-0.5">{feature.label}</span>
        </div>
      </div>
    </ScrollReveal>
  );
}

export function Features() {
  return (
    <section className="bg-white py-12">
      <div className="w-full px-4 md:px-8 lg:px-12 xl:px-16">
        <div className="border-t border-black/10 pt-10 pb-32">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-16 lg:gap-x-8">
            
            {/* Column 1 */}
            <div className="flex flex-col gap-16">
              <ScrollReveal variant="fade-up" delay={0} duration={0.8}>
                <div className="flex flex-col items-start gap-4">
                  <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-black flex items-start">
                    Products<sup className="text-[9px] ml-0.5 mt-1.5 text-black/60 font-semibold">[01]</sup>
                  </h2>
                  <p className="text-[12px] leading-[1.6] text-black/80 max-w-[260px]">
                    Tape is a modern software studio known for creating innovative, cutting-edge tools geared towards music production and creative expression.
                  </p>
                  <button className="bg-[#D81E2C] hover:bg-[#D81E2C]/90 text-white text-[12px] font-medium px-5 py-2 rounded-[2px] transition-colors mt-2">
                    Explore
                  </button>
                </div>
              </ScrollReveal>
              
              <div className="mt-8 md:mt-24">
                <FeatureCard feature={FEATURES[2]} height="h-[360px]" delay={0.15} />
              </div>
              
              <FeatureCard feature={FEATURES[5]} height="h-[220px]" delay={0.1} />
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-16 md:pt-0">
              <FeatureCard feature={FEATURES[0]} height="h-[440px]" delay={0.1} />
              <FeatureCard feature={FEATURES[3]} height="h-[160px]" delay={0.15} />
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-16 md:pt-4">
              <FeatureCard feature={FEATURES[1]} height="h-[380px]" delay={0.2} />
              <FeatureCard feature={FEATURES[4]} height="h-[460px]" delay={0.25} />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
