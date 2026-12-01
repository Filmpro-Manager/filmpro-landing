import type { ReactNode } from "react";

export default function SectionHeader({
  eyebrow,
  title,
  sub,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-xl"} data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.75rem]">
        {title}
      </h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-ink-2">{sub}</p>}
    </div>
  );
}
