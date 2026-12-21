const principles = [
  {
    label: "Einfach",
    text: "So viel wie nötig, so einfach wie möglich. Jede Funktion hat einen konkreten Zweck.",
  },
  {
    label: "Nützlich",
    text: "Aus praktischen Herausforderungen entstehen Werkzeuge, die im Alltag helfen.",
  },
  {
    label: "Klar",
    text: "Übersichtliche Oberflächen und nachvollziehbare Abläufe halten den Kopf frei.",
  },
];

const focus = ["Apps", "Werkzeuge", "Automatisierung"];

export function Studio() {
  return (
    <section id="studio" className="py-24 md:py-32 bg-bg-subtle border-y border-border-subtle">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="text-[13px] font-medium tracking-widest uppercase text-accent mb-3">
            Studio
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-text max-w-lg">
            Unabhängig entwickelt. Für Aufgaben, die wirklich anfallen.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {principles.map((p) => (
            <div key={p.label} className="space-y-2">
              <h3 className="text-[15px] font-semibold text-text">
                {p.label}
              </h3>
              <p className="text-[14px] text-text-secondary leading-relaxed">
                {p.text}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-border-subtle pt-8">
          <p className="text-[12px] font-medium uppercase tracking-widest text-text-muted mb-4">
            Schwerpunkte
          </p>
          <div className="flex flex-wrap gap-3">
            {focus.map((f) => (
              <span
                key={f}
                className="inline-flex items-center h-8 px-4 text-[13px] font-medium rounded-full border border-border bg-bg text-text-secondary"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
