"use client";

import { useEffect, useState } from "react";
import WaLink from "./WaLink";
import { IconWhatsApp } from "./Icons";

/** Sticky WhatsApp CTA on mobile — shows after the hero, hides near the final CTA. */
export default function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const final = document.getElementById("comecar");
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const nearEnd = final ? final.getBoundingClientRect().top < window.innerHeight : false;
      setShow(pastHero && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`mobile-cta fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(16px,env(safe-area-inset-bottom))] md:hidden ${
        show ? "show" : ""
      }`}
      inert={!show}
    >
      <WaLink className="btn btn-primary inline-flex w-full shadow-2xl">
        <IconWhatsApp size={18} />
        Quero organizar minha loja
      </WaLink>
    </div>
  );
}
