import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado"
    };
  }

  return {
    title: project.title,
    description: project.summary
  };
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = projects.find((item) => item.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="surface-glass mx-auto max-w-4xl rounded-[2rem] p-8">
      <span className="inline-flex rounded-full bg-brand-500/16 px-3 py-1 text-xs font-semibold text-brand-800 dark:bg-brand-500/24 dark:text-brand-200">
        {project.category}
      </span>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-graphite-900 sm:text-4xl dark:text-zinc-50">{project.title}</h1>
      <p className="mt-4 text-base text-graphite-700 dark:text-zinc-200">{project.summary}</p>

      <section className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl bg-black/[0.035] p-5 dark:bg-white/[0.10]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-700 dark:text-brand-300">Desafío</h2>
          <p className="mt-3 text-sm leading-relaxed text-graphite-800 dark:text-zinc-200">{project.challenge}</p>
        </div>
        <div className="rounded-2xl bg-black/[0.035] p-5 dark:bg-white/[0.10]">
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-700 dark:text-brand-300">Solución</h2>
          <p className="mt-3 text-sm leading-relaxed text-graphite-800 dark:text-zinc-200">{project.solution}</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-semibold text-graphite-900 dark:text-zinc-50">Impacto</h2>
        <ul className="mt-3 space-y-2 text-sm text-graphite-800 dark:text-zinc-200">
          {project.impact.map((item) => (
            <li key={item} className="rounded-xl bg-black/[0.035] px-4 py-2.5 dark:bg-white/[0.10]">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
