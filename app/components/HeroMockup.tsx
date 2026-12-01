import CountUp from "./CountUp";
import { IconBox, IconCalendar, IconChart, IconCheck, IconDoc, IconUsers, IconWrench } from "./Icons";

const nav = [
  { label: "Painel", icon: IconChart, active: true },
  { label: "Clientes", icon: IconUsers },
  { label: "Serviços", icon: IconWrench },
  { label: "Orçamentos", icon: IconDoc },
  { label: "Estoque", icon: IconBox },
  { label: "Agenda", icon: IconCalendar },
];

const bars = [38, 52, 44, 63, 58, 74, 69, 88];

const rows = [
  { client: "Carlos M.", car: "BMW X5", service: "PPF Full", status: "Em andamento", color: "var(--brand)" },
  { client: "Ana P.", car: "Tesla Model 3", service: "Envelopamento", status: "Finalizado", color: "var(--ok)" },
  { client: "Rafael S.", car: "Mercedes C300", service: "Película Solar", status: "Aguardando", color: "var(--warn)" },
];

const toasts = [
  { title: "Orçamento aprovado", sub: "BMW X5 · PPF Full · R$ 4.200", color: "var(--ok)", icon: IconCheck },
  { title: "Estoque baixo", sub: "PPF brilho 1,52 m · restam 2 rolos", color: "var(--warn)", icon: IconBox },
  { title: "Serviço finalizado", sub: "Tesla Model 3 · avisar cliente", color: "var(--brand-light)", icon: IconWrench },
];

export default function HeroMockup() {
  return (
    <div className="relative">
      {/* glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 40%, rgba(47,123,255,0.35), transparent 70%)",
        }}
      />

      <div className="relative overflow-hidden rounded-[20px] border border-line-strong bg-[#08111f] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
        <div className="film-sweep" />

        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          <div className="mx-auto rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-ink-3">
            app.filmpro.com.br
          </div>
          <span className="flex items-center gap-1.5 text-[11px] text-ink-3">
            <span className="live-dot" /> ao vivo
          </span>
        </div>

        <div className="flex">
          {/* sidebar */}
          <aside className="hidden w-40 shrink-0 border-r border-line p-3 sm:block">
            {nav.map(({ label, icon: Icon, active }) => (
              <div
                key={label}
                className={`mb-1 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] ${
                  active ? "bg-brand/15 text-ink" : "text-ink-3"
                }`}
              >
                <Icon size={14} />
                {label}
              </div>
            ))}
          </aside>

          {/* main */}
          <div className="min-w-0 flex-1 p-4 sm:p-5">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <p className="text-[11px] text-ink-3">Bom dia 👋</p>
                <p className="text-sm font-semibold">Resumo da sua loja</p>
              </div>
              <span className="rounded-md border border-line px-2 py-1 text-[10px] text-ink-3">Este mês</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {[
                { label: "Faturamento", node: <CountUp to={28.4} decimals={1} prefix="R$ " suffix="k" />, trend: "+18%", c: "var(--ok)" },
                { label: "Clientes", node: <CountUp to={247} delay={100} />, trend: "+12", c: "var(--brand-light)" },
                { label: "Serviços abertos", node: <CountUp to={38} delay={200} />, trend: "12 hoje", c: "var(--brand-light)" },
                { label: "Orçamentos", node: <CountUp to={14} delay={300} />, trend: "3 pend.", c: "var(--warn)" },
              ].map((k) => (
                <div key={k.label} className="rounded-xl border border-line bg-white/[0.02] p-3">
                  <p className="truncate text-[10.5px] text-ink-3">{k.label}</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight">{k.node}</p>
                  <p className="mt-0.5 text-[10px] font-medium" style={{ color: k.c }}>
                    {k.trend}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 grid gap-2.5 lg:grid-cols-5">
              {/* chart */}
              <div className="rounded-xl border border-line bg-white/[0.02] p-3 lg:col-span-2">
                <p className="text-[10.5px] text-ink-3">Serviços por semana</p>
                <div className="mt-3 flex h-24 items-end gap-1.5">
                  {bars.map((h, i) => (
                    <div
                      key={i}
                      className="bar flex-1 rounded-t-[4px]"
                      style={
                        {
                          height: `${h}%`,
                          "--d": `${700 + i * 70}ms`,
                          background:
                            i === bars.length - 1
                              ? "linear-gradient(180deg,#6cc4ff,#2f7bff)"
                              : "rgba(47,123,255,0.35)",
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </div>
              </div>

              {/* table */}
              <div className="rounded-xl border border-line bg-white/[0.02] p-3 lg:col-span-3">
                <p className="mb-2 text-[10.5px] text-ink-3">Serviços recentes</p>
                <div className="space-y-1.5">
                  {rows.map((r) => (
                    <div key={r.client} className="flex items-center gap-2 rounded-lg bg-white/[0.02] px-2.5 py-2">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/20 text-[10px] font-semibold text-brand-light">
                        {r.client[0]}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-medium">{r.client} · {r.car}</p>
                        <p className="truncate text-[10px] text-ink-3">{r.service}</p>
                      </div>
                      <span
                        className="shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-medium"
                        style={{ color: r.color, background: `color-mix(in srgb, ${r.color} 14%, transparent)` }}
                      >
                        {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* cycling notifications */}
      <div className="pointer-events-none relative mx-auto mt-4 h-[62px] max-w-[320px] sm:absolute sm:-bottom-6 sm:-left-8 sm:mt-0 sm:w-[290px] lg:-left-14">
        {toasts.map((t, i) => (
          <div
            key={t.title}
            className="toast absolute inset-0 flex items-center gap-3 rounded-2xl border border-line-strong bg-[#0d1a2e]/95 px-3.5 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.8)]"
            style={{ "--d": `${1600 + i * 3000}ms` } as React.CSSProperties}
          >
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
              style={{ color: t.color, background: `color-mix(in srgb, ${t.color} 15%, transparent)` }}
            >
              <t.icon size={16} />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold">{t.title}</p>
              <p className="truncate text-[11.5px] text-ink-3">{t.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
