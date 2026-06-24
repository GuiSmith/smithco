import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smith & Co | Pisos e Tapetes Personalizados",
  description:
    "Capachos, tapetes e pisos personalizados de alta qualidade com atendimento nacional. Distribuidora Exclusiva Autorizada Kapazi."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
