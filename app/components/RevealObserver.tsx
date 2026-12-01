"use client";

import { useEffect } from "react";

/**
 * One shared IntersectionObserver for every element marked with `data-reveal`.
 * Animations are pure CSS (opacity/transform only), so they stay on the GPU.
 * Without JS, `.reveal-ready` is never added and everything is simply visible.
 */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    // Elements already on screen at mount are shown right away (no flash).
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add("is-in");
    });
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => !el.classList.contains("is-in") && io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
