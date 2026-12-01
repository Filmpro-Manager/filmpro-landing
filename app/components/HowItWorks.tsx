import SectionHeader from "./SectionHeader";
import WaLink from "./WaLink";
import { IconChat, IconRocket, IconSettings, IconWhatsApp } from "./Icons";

const steps = [
  {
    icon: IconChat,
    title: "Chame no WhatsApp",
    desc: "Conte como sua loja funciona hoje: tipo de serviço, tamanho da equipe e como você se organiza.",
  },
  {
    icon: IconSettings,
    title: "Veja o sistema funcionando",
    desc: "Um especialista mostra o FilmPro aplicado à sua rotina e tira todas as suas dúvidas.",
  },
  {
    icon: IconRocket,
    title: "Comece a organizar",
    desc: "Sem instalação: é só acessar e começar, com suporte dedicado sempre que precisar.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Como funciona"
          title={
            <>
              Começar é simples.{" "}
              <span className="text-ink-3">Três passos.</span>
            </>
          }
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* connecting line */}
          <div
            aria-hidden
            className="absolute left-[27px] top-7 bottom-7 w-px bg-gradient-to-b from-brand/60 via-brand/20 to-transparent md:left-[16.6%] md:right-[16.6%] md:top-7 md:bottom-auto md:h-px md:w-auto md:bg-gradient-to-r"
          />
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
              className="relative flex gap-5 md:flex-col md:items-center md:text-center"
            >
              <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line-strong bg-[#0d1a2e] text-brand-light shadow-[0_0_0_6px_var(--bg)]">
                <s.icon size={22} />
                <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-brand text-[11px] font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight md:mt-5">{s.title}</h3>
                <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-ink-2">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex justify-center" data-reveal>
          <WaLink className="btn btn-primary inline-flex">
            <IconWhatsApp size={18} />
            Dar o primeiro passo
          </WaLink>
        </div>
      </div>
    </section>
  );
}
