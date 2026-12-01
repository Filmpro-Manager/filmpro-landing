const items = [
  "Película automotiva",
  "PPF",
  "Envelopamento",
  "Película arquitetônica",
  "Adesivos",
  "Frotas",
  "Plotagem",
  "Comunicação visual",
  "Controle solar",
  "Detailing",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <section aria-label="Segmentos atendidos" className="border-y border-line bg-bg-2/60 py-5">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="marquee-mask overflow-hidden" aria-hidden>
        <div className="marquee-track">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-6 pr-6 text-sm font-medium text-ink-3 sm:text-base">
              {t}
              <span className="h-1 w-1 rounded-full bg-brand/60" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
