import Link from "next/link";

export default function NotFound() {
  return (
    <div className="surface-glass mx-auto max-w-xl rounded-3xl p-8 text-center">
      <h2 className="text-2xl font-semibold text-graphite-900 dark:text-zinc-50">Proyecto no encontrado</h2>
      <p className="mt-3 text-sm text-graphite-700 dark:text-zinc-200">El recurso solicitado no existe en los datos mock actuales.</p>
      <Link href="/projects" className="mt-6 inline-block rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
        Volver a proyectos
      </Link>
    </div>
  );
}
