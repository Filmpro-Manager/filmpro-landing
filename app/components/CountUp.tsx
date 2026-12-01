"use client";

import { useEffect, useRef } from "react";

function format(n: number, decimals: number, prefix: string, suffix: string) {
  return (
    prefix +
    n.toLocaleString("pt-BR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) +
    suffix
  );
}

/**
 * Counts from 0 to `to` once visible. Writes straight to the DOM node with rAF,
 * so there are no React re-renders per frame. SSR/no-JS shows the final value.
 */
export default function CountUp({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  delay = 0,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let timer = 0;
    el.textContent = format(0, decimals, prefix, suffix);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => {
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / 1400);
            const eased = 1 - Math.pow(1 - t, 4);
            el.textContent = format(to * eased, decimals, prefix, suffix);
            if (t < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }, delay);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      el.textContent = format(to, decimals, prefix, suffix);
    };
  }, [to, decimals, prefix, suffix, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(to, decimals, prefix, suffix)}
    </span>
  );
}
