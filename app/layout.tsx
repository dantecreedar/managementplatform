import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Project Manager | Software Engineer | Contractor",
    template: "%s | Executive Platform"
  },
  description:
    "Plataforma profesional orientada a liderazgo técnico, visión estratégica y ejecución de proyectos de alto impacto.",
  keywords: [
    "Project Manager",
    "Software Engineer",
    "Contractor",
    "Backend",
    "Cloud Architecture",
    "Direccion de Obras"
  ],
  openGraph: {
    title: "Project Manager | Software Engineer | Contractor",
    description: "Perfil híbrido para liderazgo técnico y ejecución estratégica.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen bg-app text-graphite-900 antialiased dark:bg-app-dark dark:text-zinc-50">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(52,176,117,0.13),transparent_32%),radial-gradient(circle_at_90%_6%,rgba(11,15,21,0.08),transparent_32%),radial-gradient(circle_at_20%_90%,rgba(52,176,117,0.08),transparent_36%)] dark:bg-[radial-gradient(circle_at_12%_8%,rgba(52,176,117,0.16),transparent_34%),radial-gradient(circle_at_88%_8%,rgba(47,111,164,0.20),transparent_34%),radial-gradient(circle_at_50%_100%,rgba(181,133,44,0.14),transparent_36%)]" />
        <Image
          src="/abstract-wave.svg"
          alt=""
          width={1600}
          height={900}
          priority
          className="pointer-events-none fixed inset-0 -z-20 hidden h-full w-full object-cover opacity-0 dark:block dark:opacity-70"
        />
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">{children}</main>
      </body>
    </html>
  );
}
