import { IconBolt, IconChart, IconShield, IconUsers } from "./Icons";

const benefits = [
  {
    icon: IconShield,
    title: "Mais profissionalismo",
    desc: "Orçamento organizado, atendimento padronizado. O cliente percebe a diferença desde o primeiro contato.",
  },
  {
    icon: IconBolt,
    title: "Mais agilidade",
    desc: "Menos tempo procurando informação, mais tempo aplicando. Processo claro para toda a equipe.",
  },
  {
    icon: IconChart,
    title: "Mais lucro",
    desc: "Você para de comprar material em excesso e para de perder venda por falta de acompanhamento.",
  },
  {
    icon: IconUsers,
    title: "Clientes que voltam",
    desc: "Resposta rápida, prazo cumprido e histórico na mão. É assim que se fideliza.",
  },
];

export default function Why() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Por que FilmPro</p>
          <h2 className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.75rem]">
            Não é um sistema genérico adaptado.{" "}
            <span className="text-gradient">É feito pra quem aplica película.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-2">
            O FilmPro foi construído de dentro para fora para empresas de película, PPF,
            envelopamento e adesivos. Sua equipe trabalha organizada, seu cliente é atendido
            com mais profissionalismo e você enxerga a operação inteira.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <div
              key={b.title}
              data-reveal
              style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
              className="card card-hover p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-b from-brand to-brand-deep text-white shadow-[0_8px_24px_-6px_rgba(47,123,255,0.6)]">
                <b.icon size={20} />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{b.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
