"use client";

import { useEffect, useRef, useState } from "react";
import WaLink from "./WaLink";
import { IconWhatsApp } from "./Icons";
import { prefersReducedMotion } from "./useInView";

const brl = (n: number) => "R$ " + Math.round(n).toLocaleString("pt-BR");

function Slider({
  label,
  hint,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
}) {
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-medium text-ink">{label}</span>
        <span className="shrink-0 rounded-lg bg-brand/15 px-2.5 py-1 font-mono text-sm font-semibold tabular-nums text-brand-light">
          {format(value)}
        </span>
      </div>
      <p className="mt-1 text-[13px] text-ink-3">{hint}</p>
      <input
        type="range"
        className="range mt-3"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--fill": `${fill}%` } as React.CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

/** Tweens a number into a DOM node (no re-render per frame). */
function useTween(target: number) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(target);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      shown.current = target;
      el.textContent = brl(target);
      return;
    }
    const from = shown.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 450);
      const v = from + (target - from) * (1 - Math.pow(1 - t, 3));
      shown.current = v;
      el.textContent = brl(v);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return ref;
}

export default function LossCalculator() {
  const [lost, setLost] = useState(4);
  const [ticket, setTicket] = useState(1500);
  const [waste, setWaste] = useState(300);

  const month = lost * ticket + waste;
  const year = month * 12;
  const monthRef = useTween(month);
  const yearRef = useTween(year);

  return (
    <div className="grid overflow-hidden rounded-[28px] border border-line-strong lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-8 bg-surface/60 p-6 sm:p-10">
        <Slider
          label="Orçamentos que esfriam por mês"
          hint="Cotou, não acompanhou, o cliente fechou com outro."
          value={lost}
          min={0}
          max={30}
          step={1}
          format={(n) => `${n}`}
          onChange={setLost}
        />
        <Slider
          label="Valor médio de um serviço"
          hint="Quanto vale, em média, cada serviço que você fecha."
          value={ticket}
          min={200}
          max={8000}
          step={100}
          format={brl}
          onChange={setTicket}
        />
        <Slider
          label="Material desperdiçado por mês"
          hint="Compra a mais, sobra parada, rolo esquecido no estoque."
          value={waste}
          min={0}
          max={3000}
          step={50}
          format={brl}
          onChange={setWaste}
        />
      </div>

      <div
        className="relative flex flex-col justify-center p-6 sm:p-10"
        style={{
          background:
            "radial-gradient(90% 80% at 100% 0%, rgba(248,113,113,0.16), transparent 60%), linear-gradient(180deg, #0c1628, #08111f)",
        }}
      >
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-ink-3">Dinheiro na mesa</p>
        <p className="mt-3 text-[2.6rem] font-semibold leading-none tracking-[-0.03em] text-bad sm:text-6xl">
          <span ref={monthRef} className="tabular-nums">{brl(month)}</span>
        </p>
        <p className="mt-2 text-ink-2">por mês</p>

        <div className="mt-6 rounded-2xl border border-line bg-white/[0.03] p-4">
          <p className="text-sm text-ink-3">Em um ano, isso vira</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">
            <span ref={yearRef} className="tabular-nums">{brl(year)}</span>
          </p>
        </div>

        <p className="mt-5 text-[13px] leading-relaxed text-ink-3">
          Simulação feita com os números que você informou. Organização não faz mágica, mas
          orçamento acompanhado e estoque controlado deixam bem menos dinheiro escapar.
        </p>

        <WaLink className="btn btn-primary mt-6 inline-flex w-full sm:w-auto">
          <IconWhatsApp size={18} />
          Quero parar de perder isso
        </WaLink>
      </div>
    </div>
  );
}
