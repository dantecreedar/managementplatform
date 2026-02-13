type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-8 sm:mb-10">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">{eyebrow}</p>
      <h2 className="text-2xl font-semibold tracking-tight text-graphite-900 sm:text-3xl dark:text-zinc-100">{title}</h2>
      {description ? <p className="mt-3 max-w-3xl text-sm text-graphite-700 sm:text-base dark:text-zinc-200">{description}</p> : null}
    </div>
  );
}
