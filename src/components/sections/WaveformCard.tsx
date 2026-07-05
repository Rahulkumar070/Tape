export function WaveformCard() {
  const barCount = 48;

  const generateBars = (seed: number) =>
    Array.from({ length: barCount }, (_, i) => {
      const n = i / barCount;
      return Math.round(
        Math.max(
          12,
          Math.min(
            95,
            Math.sin(n * Math.PI * (3 + seed)) * 30 +
              Math.sin(n * Math.PI * (7 + seed)) * 15 +
              Math.cos(n * Math.PI * (5 + seed)) * 10 +
              45,
          ),
        ) * 100,
      ) / 100;
    });

  const track1 = generateBars(0);
  const track2 = generateBars(2.5);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded border border-white/[0.08] bg-black/30 backdrop-blur-md">
      {/* Track 1 — Recording */}
      <div className="flex flex-1 flex-col border-b border-white/[0.06] p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/40">
            Track 01 — Vocals
          </span>
        </div>
        <div className="flex flex-1 items-end gap-[1px]">
          {track1.map((h, i) => (
            <div
              key={i}
              className="flex-1 origin-bottom rounded-[1px] bg-white/50"
              style={{
                height: `${h}%`,
                animation: `waveform ${1.2 + (i % 5) * 0.15}s ease-in-out ${i * 0.06}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Track 2 — Static */}
      <div className="flex flex-1 flex-col border-b border-white/[0.06] p-5">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/30">
            Track 02 — Guitar
          </span>
        </div>
        <div className="flex flex-1 items-end gap-[1px]">
          {track2.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-[1px] bg-white/20"
              style={{ height: `${h * 0.65}%` }}
            />
          ))}
        </div>
      </div>

      {/* Bottom — Branding */}
      <div className="flex items-center gap-2.5 px-5 py-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
          <span className="text-[10px] font-bold">T</span>
        </div>
        <span className="text-xs font-semibold tracking-wider">Tape</span>
      </div>
    </div>
  );
}
