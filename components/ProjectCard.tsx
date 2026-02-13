import Link from "next/link";
import { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="surface-glass group rounded-3xl p-6 transition hover:-translate-y-0.5 hover:border-brand-500/45 hover:shadow-glass">
      <span className="inline-flex rounded-full bg-brand-500/16 px-3 py-1 text-xs font-semibold text-brand-800 dark:bg-brand-500/24 dark:text-brand-200">
        {project.category}
      </span>
      <h3 className="mt-4 text-lg font-semibold text-graphite-900 dark:text-zinc-50">{project.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-graphite-700 dark:text-zinc-200">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-black/[0.10] bg-white/70 px-2.5 py-1 text-xs text-graphite-700 dark:border-white/[0.16] dark:bg-[#0f1822] dark:text-zinc-200"
          >
            {item}
          </span>
        ))}
      </div>
      <Link href={`/projects/${project.slug}`} className="mt-5 inline-block text-sm font-semibold text-brand-700 transition group-hover:text-brand-600 dark:text-brand-300">
        Ver proyecto
      </Link>
    </article>
  );
}
