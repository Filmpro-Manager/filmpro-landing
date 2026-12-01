import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FilmPro — Sistema de Gestão para Aplicadores de Película, PPF e Envelopamento",
  description:
    "O FilmPro ajuda aplicadores de película, PPF, envelopamento e adesivos a controlarem clientes, serviços, orçamentos e estoque em um só lugar.",
  keywords: [
    "gestão película",
    "PPF sistema",
    "envelopamento automotivo",
    "software aplicadores",
    "FilmPro",
  ],
  openGraph: {
    title: "FilmPro — Gestão para Aplicadores de Película, PPF e Envelopamento",
    description:
      "Controle clientes, serviços, orçamentos e estoque em um só lugar. Feito para donos de loja e aplicadores de película, PPF e envelopamento.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050b16",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <Script
          id="clarity-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "w3xpxbbqeh");`,
          }}
        />
      </body>
    </html>
  );
}
