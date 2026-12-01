import HeroMockup from "./HeroMockup";
import WaLink from "./WaLink";
import { IconArrow, IconCheck, IconWhatsApp } from "./Icons";

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-32">
      {/* background */}
      <div aria-hidden className="grid-fade pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-280px] -z-10 h-[620px] w-[1100px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(closest-side, rgba(47,123,255,0.28), rgba(47,123,255,0.06) 60%, transparent)",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <a
            href="#recursos"
            className="rise inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1.5 pl-1.5 pr-3.5 text-[13px] text-ink-2 transition-colors hover:border-line-strong"
          >
            <span className="rounded-full bg-brand/20 px-2 py-0.5 text-[11px] font-semibold text-brand-light">
              FilmPro
            </span>
            Para película, PPF e envelopamento
            <IconArrow size={14} />
          </a>

          <h1
            className="rise mt-7 text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem]"
            style={{ "--d": "80ms" } as React.CSSProperties}
          >
            Do orçamento à entrega,{" "}
            <span className="text-gradient">sua loja no controle.</span>
          </h1>

          <p
            className="rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 sm:text-xl"
            style={{ "--d": "160ms" } as React.CSSProperties}
          >
            Clientes, serviços, orçamentos e estoque num lugar só. Chega de caderno,
            de orçamento perdido no WhatsApp e de estoque no chute.
          </p>

          <div
            className="rise mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
            style={{ "--d": "240ms" } as React.CSSProperties}
          >
            <WaLink className="btn btn-primary inline-flex">
              <IconWhatsApp size={18} />
              Quero conhecer o FilmPro
            </WaLink>
            <a href="#antes-depois" className="btn btn-ghost inline-flex">
              Ver a diferença na prática
              <IconArrow size={16} />
            </a>
          </div>

          <ul
            className="rise mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-3"
            style={{ "--d": "320ms" } as React.CSSProperties}
          >
            {["Sem instalação", "Fácil de usar", "Suporte dedicado"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <IconCheck size={15} className="text-ok" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rise-tilt mx-auto mt-16 max-w-5xl sm:mt-20" style={{ "--d": "380ms" } as React.CSSProperties}>
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}
