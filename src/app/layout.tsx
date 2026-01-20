import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus | Innovación Digital",
  description: "Transformamos ideas en experiencias digitales extraordinarias. Diseño, desarrollo y estrategia para el futuro.",
  keywords: ["diseño web", "desarrollo", "innovación", "digital", "tecnología"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
