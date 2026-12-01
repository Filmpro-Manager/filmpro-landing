"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useInView } from "./useInView";

const COLS = [
  { name: "Aguardando", c: "var(--warn)" },
  { name: "Em andamento", c: "var(--brand-light)" },
  { name: "Finalizado", c: "var(--ok)" },
];

type Job = { id: string; label: string; col: number };

const START: Job[] = [
  { id: "civic", label: "Civic · Película", col: 0 },
  { id: "hilux", label: "Hilux · Adesivo", col: 0 },
  { id: "bmw", label: "BMW X5 · PPF Full", col: 1 },
  { id: "fachada", label: "Fachada · Controle solar", col: 1 },
  { id: "tesla", label: "Tesla · Envelopamento", col: 2 },
];

// The order in which jobs advance — loops forever while visible.
const SCRIPT = ["bmw", "civic", "fachada", "hilux", "civic", "hilux"];

/** Kanban where services move between columns on their own, like a real day at the shop. */
export default function LiveKanban() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [jobs, setJobs] = useState(START);
  const [moved, setMoved] = useState<string | null>(null);
  const step = useRef(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const t = window.setInterval(() => {
      const i = step.current++;
      if (i >= SCRIPT.length) {
        step.current = 0;
        setMoved(null);
        setJobs(START);
        return;
      }
      const id = SCRIPT[i];
      setMoved(id);
      setJobs((js) => js.map((j) => (j.id === id ? { ...j, col: Math.min(2, j.col + 1) } : j)));
    }, 2200);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <div ref={ref} className="grid gap-2.5 sm:grid-cols-3">
      {COLS.map((col, ci) => {
        const items = jobs.filter((j) => j.col === ci);
        return (
          <div key={col.name} className="rounded-xl border border-line bg-white/[0.02] p-2.5">
            <div className="mb-2 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: col.c }} />
              <span className="text-[11.5px] font-medium text-ink-2">{col.name}</span>
              <span className="ml-auto rounded-full bg-white/5 px-1.5 text-[10px] tabular-nums text-ink-3">
                {items.length}
              </span>
            </div>
            <div className="flex min-h-[38px] flex-wrap gap-2 sm:flex-col sm:flex-nowrap">
              {items.map((j) => (
                <div
                  key={j.id + "-" + j.col}
                  className={`rounded-lg border bg-[#0d1a2e] px-2.5 py-2 text-[11.5px] leading-tight text-ink-2 ${
                    moved === j.id ? "kanban-pop border-line-strong" : "border-line"
                  }`}
                >
                  {j.label}
                  {moved === j.id && (
                    <span className="ml-1.5 text-[10px] font-medium" style={{ color: col.c }}>
                      • agora
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
