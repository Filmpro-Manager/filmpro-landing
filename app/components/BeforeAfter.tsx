"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconCheck } from "./Icons";

const before = [
  { text: "Orçamento do Golf… tá em algum áudio?", rot: -1.2 },
  { text: "Cliente voltou — o que foi feito no carro dele mesmo?", rot: 0.8 },
  { text: "Acabou o PPF no meio do serviço!!", rot: -0.6, red: true },
  { text: "“O carro do João tá pronto?” ninguém sabe", rot: 1 },
  { text: "Comprar 3 rolos de fumê (acho)", rot: -0.8, strike: true },
];

const after = [
  { title: "Orçamentos salvos", sub: "Valor, material e prazo — pronto pra reenviar", tag: "14 abertos", c: "var(--brand-light)" },
  { title: "Histórico do cliente", sub: "Cada veículo e cada serviço, num clique", tag: "247 clientes", c: "var(--brand-light)" },
  { title: "Alerta de estoque", sub: "Aviso antes do material acabar", tag: "2 itens", c: "var(--warn)" },
  { title: "Status em tempo real", sub: "Em andamento, aguardando ou finalizado", tag: "38 serviços", c: "var(--ok)" },
  { title: "Compra certa", sub: "Você sabe o que tem e o que precisa pedir", tag: "Sem chute", c: "var(--ok)" },
];

/**
 * "Apply the film": the FilmPro layer is revealed with clip-path driven by a
 * CSS variable written directly to the DOM (no React re-render per frame).
 * pos = 100 → only "Antes" visible; pos = 0 → film fully applied.
 */
export default function BeforeAfter({ handFont }: { handFont: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const pos = useRef(100);
  const raf = useRef(0);
  const dragging = useRef(false);
  const [side, setSide] = useState<"antes" | "depois">("antes");

  const setPos = useCallback((p: number) => {
    const v = Math.max(0, Math.min(100, p));
    pos.current = v;
    boxRef.current?.style.setProperty("--pos", `${v}%`);
    // hide the knob when the film is fully on/off so it doesn't cover content
    boxRef.current?.style.setProperty("--edge", v < 1 || v > 99 ? "0" : "1");
  }, []);

  const animateTo = useCallback(
    (target: number, dur = 1300) => {
      cancelAnimationFrame(raf.current);
      setSide(target < 50 ? "depois" : "antes");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPos(target);
        return;
      }
      const from = pos.current;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setPos(from + (target - from) * e);
        if (t < 1) raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [setPos]
  );

  // Apply the film automatically the first time the card is seen.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => animateTo(0, 1800), 700);
      },
      { threshold: 0.55 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf.current);
    };
  }, [animateTo]);

  const fromPointer = (clientX: number) => {
    const r = boxRef.current!.getBoundingClientRect();
    setPos(((clientX - r.left) / r.width) * 100);
  };

  return (
    <div>
      {/* toggle */}
      <div className="mb-5 flex justify-center">
        <div role="group" aria-label="Comparar" className="inline-flex rounded-full border border-line bg-white/[0.03] p-1">
          {(
            [
              ["antes", "Sem FilmPro", 100],
              ["depois", "Com FilmPro", 0],
            ] as const
          ).map(([key, label, target]) => (
            <button
              key={key}
              type="button"
              aria-pressed={side === key}
              onClick={() => animateTo(target)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                side === key
                  ? key === "depois"
                    ? "bg-brand text-white shadow-[0_6px_20px_-6px_rgba(47,123,255,0.8)]"
                    : "bg-[#f4ecd8] text-[#2b2a33]"
                  : "text-ink-2 hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={boxRef}
        className="relative h-[560px] cursor-ew-resize select-none overflow-hidden rounded-[24px] border border-line-strong sm:h-[430px]"
        style={{ "--pos": "100%", "--edge": "0", touchAction: "pan-y" } as React.CSSProperties}
        onPointerDown={(e) => {
          cancelAnimationFrame(raf.current);
          dragging.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromPointer(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && fromPointer(e.clientX)}
        onPointerUp={() => {
          dragging.current = false;
          setSide(pos.current < 50 ? "depois" : "antes");
        }}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* ── ANTES: caderno ── */}
        <div
          className="absolute inset-0 bg-[#f4ecd8] text-[#2b2a33]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, transparent 46px, rgba(220,60,60,0.45) 46px, rgba(220,60,60,0.45) 48px, transparent 48px), repeating-linear-gradient(180deg, transparent 0 39px, rgba(60,100,180,0.18) 39px 40px)",
          }}
        >
          <div aria-hidden className="absolute right-[10%] top-[6%] h-24 w-24 rounded-full border-[6px] border-[#8a5a2b]/15" />
          <ul
            className={`${handFont} absolute inset-x-0 top-10 space-y-[14px] pl-16 pr-6 text-[1.45rem] leading-[1.2] sm:top-12 sm:text-[1.75rem]`}
          >
            {before.map((b) => (
              <li
                key={b.text}
                style={{ transform: `rotate(${b.rot}deg)` }}
                className={`${b.strike ? "line-through decoration-2" : ""} ${b.red ? "text-[#c0392b]" : ""}`}
              >
                {b.text}
              </li>
            ))}
          </ul>
          <div
            aria-hidden
            className={`${handFont} absolute bottom-6 right-5 rotate-[4deg] bg-[#ffe66d] px-4 py-3 text-xl leading-tight text-[#3d3a1a] shadow-[0_8px_20px_rgba(0,0,0,0.2)] sm:bottom-8 sm:right-10`}
          >
            ligar p/ cliente
            <br />
            do Civic ???
          </div>
        </div>

        {/* ── DEPOIS: FilmPro ── */}
        <div className="absolute inset-0 bg-[#08111f]" style={{ clipPath: "inset(0 0 0 var(--pos))" }}>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "radial-gradient(80% 70% at 80% 10%, rgba(47,123,255,0.22), transparent 70%)" }}
          />
          <ul className="absolute inset-x-0 top-8 space-y-2.5 px-4 sm:top-10 sm:px-8">
            {after.map((a) => (
              <li
                key={a.title}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white/[0.03] px-3.5 py-3 sm:px-4"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ok/15 text-ok">
                  <IconCheck size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold">{a.title}</p>
                  <p className="text-[13px] leading-snug text-ink-3">{a.sub}</p>
                </div>
                <span
                  className="hidden shrink-0 rounded-full px-2.5 py-1 text-xs font-medium sm:inline"
                  style={{ color: a.c, background: `color-mix(in srgb, ${a.c} 14%, transparent)` }}
                >
                  {a.tag}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* film edge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_24px_4px_rgba(108,196,255,0.8)]"
          style={{ left: "var(--pos)", opacity: "var(--edge)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#08111f] shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          style={{ left: "clamp(30px, var(--pos), calc(100% - 30px))", opacity: "var(--edge)", transition: "opacity .3s" }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </div>
      </div>
    </div>
  );
}
