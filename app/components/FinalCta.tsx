import WaLink from "./WaLink";
import { IconCheck, IconWhatsApp } from "./Icons";

export default function FinalCta() {
  return (
    <section id="comecar" className="px-4 pb-24 sm:px-6 sm:pb-32">
      <div
        data-reveal="scale"
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] border border-line-strong px-6 py-16 text-center sm:px-12 sm:py-24"
        style={{
          background:
            "radial-gradient(70% 90% at 50% 0%, rgba(47,123,255,0.45), transparent 70%), linear-gradient(180deg, #0b1a33 0%, #071020 100%)",
        }}
      >
        <div aria-hidden className="grid-fade pointer-events-none absolute inset-0 opacity-60" />
        <div className="film-sweep" />

        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
            Sua empresa já evoluiu.
            <br />
            <span className="text-gradient">Sua gestão também precisa.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-2">
            Não espere mais uma venda perdida, mais um cliente esquecido ou mais um mês de
            caos. Fale com a gente e veja o FilmPro funcionando na sua realidade.
          </p>

          <div className="mt-10 flex justify-center">
            <WaLink className="btn btn-primary inline-flex !h-14 !px-8 text-base">
              <IconWhatsApp size={20} />
              Falar com um especialista
            </WaLink>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-2">
            {["Sem instalação", "Fácil de usar", "Suporte dedicado"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <IconCheck size={15} className="text-ok" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
