import { Caveat } from "next/font/google";
import BeforeAfter from "./BeforeAfter";
import SectionHeader from "./SectionHeader";

const caveat = Caveat({ subsets: ["latin"], weight: ["500", "600"], display: "swap" });

export default function BeforeAfterSection() {
  return (
    <section id="antes-depois" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Antes e depois"
          title={
            <>
              Loja que roda no caderno e no WhatsApp{" "}
              <span className="text-gradient">perde dinheiro todo dia.</span>
            </>
          }
          sub="Veja a película do FilmPro sendo aplicada na sua rotina. Arraste para comparar."
        />

        <div className="mx-auto mt-14 max-w-5xl" data-reveal="scale">
          <BeforeAfter handFont={caveat.className} />
        </div>

        <div className="mx-auto mt-14 max-w-3xl text-center" data-reveal>
          <p className="text-xl font-medium leading-relaxed text-ink sm:text-2xl">
            Cada orçamento perdido, cada cliente esquecido e cada material comprado em
            excesso é <span className="text-bad">dinheiro que saiu do seu bolso</span>.
          </p>
          <p className="mt-3 text-ink-3">É hora de mudar isso.</p>
        </div>
      </div>
    </section>
  );
}
