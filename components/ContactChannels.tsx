import Link from "next/link";
import { ReactNode } from "react";

type Channel = {
  name: string;
  label: string;
  href: string;
  action: string;
  icon: ReactNode;
};

const channels: Channel[] = [
  {
    name: "Gmail",
    label: "contacto@osisg.com",
    href: "mailto:contacto@osisg.com",
    action: "Enviar email",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M4 7L12 13L20 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    label: "Perfil profesional",
    href: "https://www.linkedin.com/in/briangalli-dev/",
    action: "Ver perfil",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 11V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="8" cy="8" r="1" fill="currentColor" />
        <path d="M12 16V11.8C12 10.8 12.8 10 13.8 10C14.8 10 15.6 10.8 15.6 11.8V16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: "WhatsApp",
    label: "Enviar mensaje",
    href: "https://wa.me/12025550125",
    action: "Escribir",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="M12 21C16.9 21 21 17.2 21 12.5C21 7.8 16.9 4 12 4C7.1 4 3 7.8 3 12.5C3 14.2 3.6 15.8 4.6 17.1L4 20L7.2 19.2C8.6 20.3 10.2 21 12 21Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9.2 10.2C9.8 12.4 11.5 14.1 13.8 14.8L14.8 13.8C15.1 13.5 15.6 13.4 16 13.6L17.4 14.3C17.9 14.5 18.1 15 18 15.5C17.8 16.6 16.9 17.4 15.8 17.4C11.5 17.2 8 13.7 7.8 9.4C7.8 8.3 8.6 7.4 9.7 7.2C10.2 7.1 10.7 7.3 10.9 7.8L11.6 9.2C11.8 9.6 11.7 10.1 11.4 10.4L10.4 11.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    name: "Llamada",
    label: "+1 (202) 555-0125",
    href: "tel:+12025550125",
    action: "Llamar",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="M7.3 4.9L9.5 4.4C10 4.3 10.5 4.6 10.6 5.1L11.2 8.1C11.3 8.5 11.1 8.9 10.8 9.2L9.4 10.3C10.1 11.9 11.5 13.4 13.1 14.1L14.2 12.7C14.5 12.3 14.9 12.2 15.3 12.2L18.3 12.8C18.8 12.9 19.1 13.4 19 13.9L18.5 16.1C18.3 16.9 17.6 17.4 16.8 17.3C11 16.7 6.7 12.4 6.1 6.6C6 5.8 6.5 5.1 7.3 4.9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    )
  }
];

export function ContactChannels() {
  return (
    <aside className="surface-glass rounded-3xl p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">Canales directos</p>
      <h3 className="mt-3 text-xl font-semibold text-graphite-900 dark:text-zinc-50">Contacta por tu medio preferido</h3>
      <p className="mt-2 text-sm text-graphite-700 dark:text-zinc-200">
        Email, LinkedIn, WhatsApp o llamada directa para coordinar una conversación ejecutiva.
      </p>

      <div className="mt-5 grid gap-3">
        {channels.map((channel) => (
          <Link
            key={channel.name}
            href={channel.href}
            target={channel.href.startsWith("http") ? "_blank" : undefined}
            rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
            className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-black/[0.09] bg-white/70 px-4 py-3 transition duration-300 hover:-translate-y-0.5 hover:border-brand-500/55 hover:bg-brand-500/10 hover:shadow-glass dark:border-white/[0.16] dark:bg-[#0e1720] dark:hover:bg-brand-500/15"
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-1 scale-y-0 rounded-r-full bg-brand-500 transition-transform duration-300 group-hover:scale-y-100" />
            <span className="flex items-center gap-3">
              <span className="rounded-xl bg-black/[0.04] p-2 text-graphite-700 transition group-hover:text-brand-700 dark:bg-white/[0.10] dark:text-zinc-100 dark:group-hover:text-brand-200">
                {channel.icon}
              </span>
              <span>
                <span className="block text-sm font-semibold text-graphite-900 dark:text-zinc-50">{channel.name}</span>
                <span className="block text-xs text-graphite-700 dark:text-zinc-200">{channel.label}</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-500/35 bg-brand-500/12 px-3 py-1 text-xs font-semibold text-brand-700 transition group-hover:border-brand-500/55 group-hover:bg-brand-500/18 dark:text-brand-200">
              {channel.action}
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" aria-hidden="true">
                <path d="M4 10H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M11 5L16 10L11 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        ))}
      </div>
    </aside>
  );
}
