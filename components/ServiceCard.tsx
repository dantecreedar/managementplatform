import { Service } from "@/data/services";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="surface-glass rounded-3xl p-6">
      <h3 className="text-xl font-semibold tracking-tight text-graphite-900 dark:text-zinc-50">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-graphite-700 dark:text-zinc-200">{service.description}</p>
      <ul className="mt-4 space-y-2 text-sm text-graphite-800 dark:text-zinc-100">
        {service.deliverables.map((item) => (
          <li key={item} className="rounded-xl bg-black/[0.035] px-3 py-2 dark:bg-white/[0.10]">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
