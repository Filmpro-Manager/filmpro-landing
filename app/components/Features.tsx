import type { ReactNode } from "react";
import SectionHeader from "./SectionHeader";
import LiveKanban from "./LiveKanban";
import QuoteBuilder from "./QuoteBuilder";
import {
  IconBox,
  IconCalendar,
  IconChart,
  IconCloud,
  IconDoc,
  IconUsers,
  IconWrench,
} from "./Icons";

type CardProps = {
  icon: ReactNode;
  title: string;
  desc: string;
  children: ReactNode;
  className?: string;
  delay?: number;
};

function Card({ icon, title, desc, children, className = "", delay = 0 }: CardProps) {
  return (
    <article
      data-reveal
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
      className={`card card-hover group relative flex flex-col overflow-hidden p-6 sm:p-7 ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-brand/10 text-brand-light">
          {icon}
        </span>
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      </div>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-2">{desc}</p>
      <div className="mt-6 flex-1">{children}</div>
    </article>
  );
}

/* ── mini visuals ── */

function ClientVisual() {
  return (
    <div className="rounded-xl border border-line bg-white/[0.02] p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/20 font-semibold text-brand-light">CM</span>
        <div>
          <p className="text-sm font-semibold">Carlos Mendes</p>
          <p className="text-[11.5px] text-ink-3">Cliente desde 2023 · 4 serviços</p>
        </div>
      </div>
      <div className="mt-3 space-y-1.5 text-[12px]">
        {[
          ["BMW X5", "PPF Full", "mar"],
          ["BMW X5", "Película", "jan"],
          ["Civic", "Envelopamento", "set"],
        ].map(([car, s, m]) => (
          <div key={car + s} className="flex items-center justify-between rounded-lg bg-white/[0.03] px-2.5 py-1.5">
            <span className="text-ink-2">{car} · {s}</span>
            <span className="text-ink-3">{m}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StockVisual() {
  const items = [
    { name: "PPF brilho 1,52 m", p: 0.14, c: "var(--warn)", low: true },
    { name: "Película fumê G5", p: 0.68, c: "var(--brand-light)" },
    { name: "Vinil preto fosco", p: 0.82, c: "var(--brand-light)" },
  ];
  return (
    <div className="space-y-3.5 rounded-xl border border-line bg-white/[0.02] p-4">
      {items.map((it, i) => (
        <div key={it.name}>
          <div className="flex justify-between text-[12px]">
            <span className="text-ink-2">{it.name}</span>
            {it.low ? (
              <span className="blink font-medium text-warn">Repor</span>
            ) : (
              <span className="text-ink-3">{Math.round(it.p * 100)}%</span>
            )}
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/5">
            <div
              className="progress h-full rounded-full"
              style={{ background: it.c, "--p": it.p, "--d": `${300 + i * 120}ms` } as React.CSSProperties}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function AgendaVisual() {
  const slots = [
    { d: "Seg", h: "08:00", t: "PPF Full · BMW X5", c: "var(--brand-light)" },
    { d: "Ter", h: "10:30", t: "Película · Civic", c: "var(--ok)" },
    { d: "Qui", h: "14:00", t: "Envelopamento · Tesla", c: "#a78bfa" },
    { d: "Sex", h: "09:00", t: "Adesivo · Frota Hilux", c: "var(--warn)" },
  ];
  return (
    <div className="space-y-1.5">
      {slots.map((s) => (
        <div key={s.d} className="flex items-center gap-3 rounded-lg border border-line bg-white/[0.02] px-2.5 py-2">
          <span className="w-8 shrink-0 text-[11px] font-semibold text-ink-3">{s.d}</span>
          <span className="h-6 w-[3px] shrink-0 rounded-full" style={{ background: s.c }} />
          <div className="min-w-0">
            <p className="truncate text-[12.5px] text-ink">{s.t}</p>
            <p className="text-[11px] text-ink-3">{s.h}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function DashboardVisual() {
  const pts = [20, 34, 28, 46, 40, 58, 52, 70, 66, 84];
  const w = 300;
  const h = 90;
  const path = pts
    .map((v, i) => `${i === 0 ? "M" : "L"}${(i / (pts.length - 1)) * w},${h - (v / 100) * h}`)
    .join(" ");
  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_1.4fr]">
      <div className="grid grid-cols-2 gap-2">
        {[
          ["Receita", "R$ 28,4k", "var(--ok)"],
          ["Ticket médio", "R$ 1.850", "var(--brand-light)"],
          ["PPF", "40%", "var(--brand-light)"],
          ["Película", "25%", "var(--ok)"],
        ].map(([l, v, c]) => (
          <div key={l} className="rounded-xl border border-line bg-white/[0.02] p-3">
            <p className="text-[11px] text-ink-3">{l}</p>
            <p className="mt-1 font-semibold" style={{ color: c }}>{v}</p>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-line bg-white/[0.02] p-3">
        <p className="text-[11px] text-ink-3">Faturamento · últimos meses</p>
        <svg viewBox={`0 0 ${w} ${h + 6}`} className="mt-2 h-24 w-full" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="dash-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#2f7bff" stopOpacity="0.35" />
              <stop offset="1" stopColor="#2f7bff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L${w},${h + 6} L0,${h + 6} Z`} fill="url(#dash-fill)" />
          <path d={path} fill="none" stroke="#6cc4ff" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="recursos" className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]"
        style={{ background: "radial-gradient(50% 60% at 50% 0%, rgba(47,123,255,0.12), transparent 70%)" }}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Recursos"
          title={
            <>
              Tudo que sua loja precisa.{" "}
              <span className="text-ink-3">Nada que ela não use.</span>
            </>
          }
          sub="Cada tela foi pensada para a rotina real de quem trabalha com película, PPF, envelopamento e adesivos."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          <Card
            className="lg:col-span-4"
            icon={<IconWrench size={19} />}
            title="Controle de serviços"
            desc="Cada serviço com status em tempo real, do agendamento à entrega. Toda a equipe sabe o que está em andamento, o que está esperando e o que já ficou pronto."
          >
            <LiveKanban />
          </Card>
          <Card
            className="lg:col-span-2"
            delay={80}
            icon={<IconDoc size={19} />}
            title="Orçamentos profissionais"
            desc="Materiais, valores e prazos num orçamento organizado. Experimente: toque nos itens."
          >
            <QuoteBuilder />
          </Card>

          <Card
            className="lg:col-span-2"
            icon={<IconUsers size={19} />}
            title="Cadastro de clientes"
            desc="Contatos, veículos e o histórico completo de cada cliente num único perfil."
          >
            <ClientVisual />
          </Card>
          <Card
            className="lg:col-span-2"
            delay={80}
            icon={<IconBox size={19} />}
            title="Gestão de estoque"
            desc="Filmes, PPF, adesivos e insumos com alerta de estoque baixo. Sem surpresa no meio do serviço."
          >
            <StockVisual />
          </Card>
          <Card
            className="lg:col-span-2"
            delay={160}
            icon={<IconCalendar size={19} />}
            title="Agenda e prazos"
            desc="Serviços com data e horário. Sua equipe sempre sabe o que fazer e quando."
          >
            <AgendaVisual />
          </Card>

          <Card
            className="lg:col-span-4"
            icon={<IconChart size={19} />}
            title="Painel completo"
            desc="Gráficos, métricas e indicadores da sua operação. Decida com base em números, não no achismo."
          >
            <DashboardVisual />
          </Card>
          <Card
            className="lg:col-span-2"
            delay={80}
            icon={<IconCloud size={19} />}
            title="Sem instalação"
            desc="Funciona no navegador. Acesse de qualquer lugar, sem instalar nada no computador."
          >
            <div className="relative grid h-full min-h-32 place-items-center overflow-hidden rounded-xl border border-line bg-white/[0.02]">
              <div className="float flex items-center gap-2 rounded-full border border-line-strong bg-[#0d1a2e] px-4 py-2 font-mono text-[12px] text-ink-2">
                <span className="live-dot" />
                app.filmpro.com.br
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
