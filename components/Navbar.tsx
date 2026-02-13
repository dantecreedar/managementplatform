"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/projects", label: "Proyectos" },
  { href: "/services", label: "Servicios" },
  { href: "/contact", label: "Contacto" }
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-white/82 backdrop-blur-2xl dark:border-white/[0.16] dark:bg-[#0b1219]/88">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-semibold tracking-tight text-graphite-900 dark:text-zinc-50">
          PM | SE | Contractor
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
                  active
                    ? "bg-brand-600 text-white dark:bg-brand-500 dark:text-white"
                    : "text-graphite-700 hover:bg-black/[0.05] hover:text-graphite-900 dark:text-zinc-100 dark:hover:bg-white/[0.12] dark:hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
