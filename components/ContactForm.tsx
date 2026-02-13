"use client";

export function ContactForm() {
  return (
    <form className="surface-glass rounded-3xl p-6">
      <div className="grid gap-5">
        <label className="text-sm font-semibold text-graphite-800 dark:text-zinc-50">
          Nombre
          <input
            name="name"
            type="text"
            className="mt-2 w-full rounded-2xl border border-black/[0.11] bg-white px-4 py-2.5 text-sm text-graphite-900 outline-none transition focus:border-brand-500 dark:border-white/[0.18] dark:bg-[#0e1720] dark:text-zinc-50"
            placeholder="Tu nombre"
          />
        </label>

        <label className="text-sm font-semibold text-graphite-800 dark:text-zinc-50">
          Correo
          <input
            name="email"
            type="email"
            className="mt-2 w-full rounded-2xl border border-black/[0.11] bg-white px-4 py-2.5 text-sm text-graphite-900 outline-none transition focus:border-brand-500 dark:border-white/[0.18] dark:bg-[#0e1720] dark:text-zinc-50"
            placeholder="correo@empresa.com"
          />
        </label>

        <label className="text-sm font-semibold text-graphite-800 dark:text-zinc-50">
          Mensaje
          <textarea
            name="message"
            rows={6}
            className="mt-2 w-full rounded-2xl border border-black/[0.11] bg-white px-4 py-2.5 text-sm text-graphite-900 outline-none transition focus:border-brand-500 dark:border-white/[0.18] dark:bg-[#0e1720] dark:text-zinc-50"
            placeholder="Cuéntame objetivos, alcance y tiempos esperados."
          />
        </label>

        <button type="button" className="rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
          Enviar mensaje
        </button>
      </div>
    </form>
  );
}
