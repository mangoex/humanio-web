import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./scrollcraft-engine.css";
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
  metadataBase: new URL("https://humanio.digital"),
  title: "Humanio | Potenciando humanos con IA",
  description:
    "Humanio convierte inteligencia artificial en cambios prácticos para empresas: modernización web, automatizaciones, agentes de IA y WhatsApp.",
  openGraph: {
    title: "Humanio | Potenciando humanos con IA",
    description:
      "Tecnología que amplifica el potencial humano y transforma la forma de trabajar.",
    url: "https://humanio.digital",
    siteName: "Humanio",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
