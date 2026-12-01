import SectionHeader from "./SectionHeader";
import { IconBuilding, IconCar, IconShield, IconTruck } from "./Icons";

const segments = [
  {
    icon: IconCar,
    title: "Aplicadores automotivos",
    desc: "Película solar, PPF e envelopamento de carros e motos. Clientes, veículos e histórico de cada serviço.",
    tags: ["Película solar", "PPF", "Envelopamento"],
  },
  {
    icon: IconBuilding,
    title: "Película arquitetônica",
    desc: "Controle solar, segurança, privacidade e decoração em residências e comércios.",
    tags: ["Controle solar", "Segurança", "Decoração"],
  },
  {
    icon: IconShield,
    title: "Especialistas em PPF",
    desc: "Proteção de pintura de alto padrão. Cada etapa, material e veículo registrado.",
    tags: ["Paint protection", "Alto padrão", "Detailing"],
  },
  {
    icon: IconTruck,
    title: "Adesivos e comunicação visual",
    desc: "Frotas, plotagem e sinalização. Projetos, materiais e prazos de entrega organizados.",
    tags: ["Frotas", "Plotagem", "Sinalização"],
  },
];

export default function ForWho() {
  return (
    <section id="para-quem" className="relative border-y border-line bg-bg-2/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Para quem é"
          title={
            <>
              Automotivo ou arquitetônico,{" "}
              <span className="text-gradient">o FilmPro se adapta.</span>
            </>
          }
          sub="Do aplicador que trabalha sozinho à loja com equipe — o sistema cresce junto com o seu negócio."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {segments.map((s, i) => (
            <div
              key={s.title}
              data-reveal
              style={{ "--d": `${(i % 2) * 90}ms` } as React.CSSProperties}
              className="card card-hover flex gap-5 p-6 sm:p-7"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-brand/10 text-brand-light">
                <s.icon size={22} />
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{s.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-2.5 py-1 text-xs text-ink-3">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
