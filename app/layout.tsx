import type { Metadata } from "next";
import { Inter, Syne, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: "italic",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "VelorStack — Tecnologia que gera resultado",
  description:
    "A VelorStack entrega serviços tech de alto nível — do desenvolvimento sob medida à automação inteligente — para empresas que precisam de resultado real.",
  keywords: [
    "desenvolvimento de software",
    "automação",
    "consultoria tech",
    "Next.js",
    "React",
    "SaaS",
    "Brasil",
  ],
  openGraph: {
    title: "VelorStack — Tecnologia que gera resultado",
    description:
      "Desenvolvimento sob medida, automações e consultoria estratégica para empresas que buscam liderança.",
    url: "https://velorstack.com",
    siteName: "VelorStack",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VelorStack — Tecnologia que gera resultado",
    description:
      "Desenvolvimento sob medida, automações e consultoria estratégica para empresas que buscam liderança.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${syne.variable} ${instrumentSerif.variable} antialiased`}>
        <LanguageProvider>
          {children}
          <LanguageSwitcher />
        </LanguageProvider>
      </body>
    </html>
  );
}
