const WORDS = [
  "Record",
  "Mix",
  "Master",
  "Collaborate",
  "Create",
  "Produce",
  "Layer",
  "Export",
];

export function Marquee() {
  /* Duplicate the list so the second copy seamlessly follows the first */
  const items = [...WORDS, ...WORDS];

  return (
    <section className="overflow-hidden border-y border-foreground/[0.06] bg-white py-6 select-none">
      <div
        className="flex w-max gap-6 whitespace-nowrap"
        style={{ animation: "marquee-scroll 20s linear infinite" }}
      >
        {items.map((word, i) => (
          <span key={i} className="flex items-center gap-6">
            <span className="text-[clamp(2rem,5vw,4rem)] font-bold uppercase tracking-tight text-black">
              {word}
            </span>
            <span
              className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
              aria-hidden
            />
          </span>
        ))}
      </div>
    </section>
  );
}
