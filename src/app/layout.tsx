import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Donatto | Gestión de fábrica", description: "Sistema interno de gestión operativa de Fábrica Donatto." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body>{children}</body></html>;
}
