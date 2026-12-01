import Image from "next/image";
import WaLink from "./WaLink";
import { INSTAGRAM_URL } from "../lib/whatsapp";
import { IconInstagram, IconMail, IconWhatsApp } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line pb-28 pt-14 md:pb-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <Image src="/logo_fp.png" alt="" width={36} height={36} className="h-9 w-9 scale-[1.6]" />
            <span className="text-[1.05rem] font-semibold tracking-tight">
              Film<span className="text-brand-light">Pro</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-3">
            O sistema de gestão feito para aplicadores de película, PPF, envelopamento e
            adesivos. Organização e crescimento em um só lugar.
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <p className="font-medium text-ink">Contato</p>
          <WaLink className="flex items-center gap-2 text-ink-2 transition-colors hover:text-ink">
            <IconWhatsApp size={16} /> WhatsApp
          </WaLink>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-ink-2 transition-colors hover:text-ink"
          >
            <IconInstagram size={16} /> @filmprobr
          </a>
          <a
            href="mailto:contato@filmpro.com.br"
            className="flex items-center gap-2 text-ink-2 transition-colors hover:text-ink"
          >
            <IconMail size={16} /> contato@filmpro.com.br
          </a>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-4 text-xs text-ink-3 sm:px-6">
        © {year} FilmPro. Todos os direitos reservados.
      </div>
    </footer>
  );
}
