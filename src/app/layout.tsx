import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DIPOL - Sistema de Capacitación",
  description: "Plataforma Estratégica de Capacitación - Dirección de Inteligencia Policial",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
