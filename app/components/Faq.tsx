import SectionHeader from "./SectionHeader";
import { IconPlus } from "./Icons";

const faqs = [
  {
    q: "Preciso instalar alguma coisa?",
    a: "Não. O FilmPro funciona direto no navegador, então você acessa de qualquer lugar, sem instalar nada.",
  },
  {
    q: "Serve para película arquitetônica e comunicação visual também?",
    a: "Sim. O FilmPro atende aplicadores automotivos, arquitetônicos, especialistas em PPF e empresas de adesivos, plotagem e frotas.",
  },
  {
    q: "Minha equipe vai conseguir usar?",
    a: "O sistema foi pensado para ser fácil no dia a dia de quem aplica película. E você conta com suporte dedicado para tirar dúvidas.",
  },
  {
    q: "Trabalho sozinho. Faz sentido para mim?",
    a: "Faz. Organizar clientes, orçamentos e estoque desde cedo evita que o caos cresça junto com a empresa — e o FilmPro acompanha o seu crescimento.",
  },
  {
    q: "Como faço para começar?",
    a: "Chame a gente no WhatsApp. Um especialista entende como sua loja funciona, mostra o sistema e te ajuda a dar o primeiro passo.",
  },
];

export default function Faq() {
  return (
    <section id="duvidas" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeader eyebrow="Dúvidas" title="Perguntas frequentes" />
        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              data-reveal
              style={{ "--d": `${i * 60}ms` } as React.CSSProperties}
              className="faq card overflow-hidden !rounded-2xl"
              open={i === 0}
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-5 text-left text-base font-medium sm:px-6 sm:text-[17px]">
                {f.q}
                <span className="faq-icon grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-ink-2">
                  <IconPlus size={16} />
                </span>
              </summary>
              <div className="faq-body">
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-2 sm:px-6">{f.a}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
