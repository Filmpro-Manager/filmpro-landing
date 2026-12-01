"use client";

import { useEffect, useRef, useState } from "react";
import { IconCheck, IconPlus } from "./Icons";
import { prefersReducedMotion } from "./useInView";

const ITEMS = [
  { id: "capo", label: "PPF brilho · capô", price: 1900 },
  { id: "parachoque", label: "PPF · para-choque", price: 1300 },
  { id: "vidros", label: "Película · vidros", price: 1000 },
  { id: "teto", label: "Envelopamento · teto", price: 850 },
];

const brl = (n: number) => "R$ " + Math.round(n).toLocaleString("pt-BR");

/** Tap services to build a quote — the total tweens to the new value. */
export default function QuoteBuilder() {
  const [sel, setSel] = useState<string[]>(["capo", "parachoque", "vidros"]);
  const [sent, setSent] = useState(false);
  const totalRef = useRef<HTMLSpanElement>(null);
  const shown = useRef(4200);

  const total = ITEMS.filter((i) => sel.includes(i.id)).reduce((s, i) => s + i.price, 0);

  useEffect(() => {
    const el = totalRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      shown.current = total;
      el.textContent = brl(total);
      return;
    }
    const from = shown.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 500);
      const v = from + (total - from) * (1 - Math.pow(1 - t, 3));
      shown.current = v;
      el.textContent = brl(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [total]);

  const toggle = (id: string) => {
    setSent(false);
    setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };

  return (
    <div className="rounded-xl border border-line bg-white/[0.02] p-4">
      <div className="flex items-center justify-between text-[12px] text-ink-3">
        <span className="font-mono">Orçamento #0142</span>
        <span className="text-[11px]">Toque para montar</span>
      </div>

      <div className="mt-3 space-y-1.5">
        {ITEMS.map((it) => {
          const on = sel.includes(it.id);
          return (
            <button
              key={it.id}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(it.id)}
              className={`flex w-full items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left text-[12.5px] transition-colors duration-200 ${
                on ? "border-brand/40 bg-brand/10 text-ink" : "border-line bg-transparent text-ink-3 hover:text-ink-2"
              }`}
            >
              <span
                className={`grid h-4 w-4 shrink-0 place-items-center rounded transition-colors ${
                  on ? "bg-brand text-white" : "border border-line-strong"
                }`}
              >
                {on ? <IconCheck size={11} strokeWidth={3} /> : <IconPlus size={10} />}
              </span>
              <span className="flex-1">{it.label}</span>
              <span className="font-mono tabular-nums">{brl(it.price)}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-dashed border-line pt-3">
        <span className="text-sm font-semibold">Total</span>
        <span ref={totalRef} className="text-lg font-semibold tabular-nums text-brand-light">
          {brl(4200)}
        </span>
      </div>

      <button
        type="button"
        disabled={total === 0}
        onClick={() => setSent(true)}
        className={`mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-lg text-[13px] font-semibold transition-colors duration-300 disabled:opacity-40 ${
          sent ? "bg-ok/15 text-ok" : "bg-brand text-white hover:bg-[#3d86ff]"
        }`}
      >
        {sent ? (
          <>
            <IconCheck size={15} /> Orçamento salvo e pronto pra enviar
          </>
        ) : (
          "Gerar orçamento"
        )}
      </button>
    </div>
  );
}
