import LossCalculator from "./LossCalculator";
import SectionHeader from "./SectionHeader";

export default function CalculatorSection() {
  return (
    <section id="simulador" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[500px]"
        style={{ background: "radial-gradient(50% 50% at 50% 50%, rgba(248,113,113,0.07), transparent 70%)" }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Simulador"
          title={
            <>
              Quanto a desorganização{" "}
              <span className="text-gradient">custa pra sua loja?</span>
            </>
          }
          sub="Arraste e coloque os números da sua realidade. Leva 10 segundos."
        />
        <div className="mx-auto mt-14 max-w-5xl" data-reveal="scale">
          <LossCalculator />
        </div>
      </div>
    </section>
  );
}
