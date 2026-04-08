import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CursorEffect } from "@/components/ui/cursor-effect";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Humanio | Potenciando Humanos con IA",
  description:
    "Transformamos tu negocio con Inteligencia Artificial. Modernización web, automatizaciones, agentes IA y chatbots de WhatsApp.",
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
      <body className="bg-black text-white min-h-screen">
        <CursorEffect />
        {children}
      </body>
    </html>
  );
}
