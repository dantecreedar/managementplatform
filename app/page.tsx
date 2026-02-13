import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/projects";

const expertise = [
  "Ejecución estratégica de portafolios complejos",
  "Diseño backend y arquitectura de servicios",
  "Programas de modernización cloud con control financiero",
  "Dirección técnica de obras con métricas operativas",
  "Estrategia de negocios orientada a crecimiento",
  "Inteligencia artificial aplicada a operación",
  "Multimedia para posicionamiento y adopción",
  "Operaciones internacionales y ejecución multi-país"
];

export default function HomePage() {
  return (
    <div className="space-y-20">
      <section className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end">
        <FadeIn>
          <p className="mb-4 inline-flex rounded-full border border-brand-500/25 bg-brand-500/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brand-800 dark:text-brand-200">
            Project Manager | Software Engineer | Contractor
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-graphite-900 sm:text-5xl lg:text-6xl dark:text-zinc-50">
            Brian Galli
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite-700 sm:text-lg dark:text-zinc-200">
            Soy un perfil híbrido que integra gestión ejecutiva, ingeniería de software y estrategia de negocio para convertir visión en resultados concretos.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite-700 sm:text-base dark:text-zinc-200">
            Lidero proyectos complejos de punta a punta: desde la arquitectura técnica hasta la ejecución operativa, con foco en impacto real y decisiones medibles.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
              Explorar proyectos
            </Link>
            <Link
              href="/contact"
              className="rounded-2xl border border-black/[0.12] bg-white/70 px-5 py-3 text-sm font-semibold text-graphite-800 transition hover:border-brand-500/60 hover:text-brand-700 dark:border-white/[0.18] dark:bg-[#0e1720] dark:text-zinc-50 dark:hover:text-brand-200"
            >
              Agendar conversación
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="surface-glass rounded-[1.8rem] p-4">
            <div className="overflow-hidden rounded-[1.2rem] border border-black/[0.08] dark:border-white/[0.10]">
              <Image
                src="/hero-architecture.svg"
                alt="Panel estratégico con métricas de proyectos"
                width={1200}
                height={800}
                className="h-auto w-full"
                priority
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-black/[0.035] p-3 dark:bg-white/[0.10]">
                <p className="font-semibold text-brand-800 dark:text-brand-200">+8 años</p>
                <p className="text-graphite-700 dark:text-zinc-200">Liderando entregas</p>
              </div>
              <div className="rounded-2xl bg-black/[0.035] p-3 dark:bg-white/[0.10]">
                <p className="font-semibold text-brand-800 dark:text-brand-200">Cross-domain</p>
                <p className="text-graphite-700 dark:text-zinc-200">Software + Infraestructura + IA</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <FadeIn>
          <div className="overflow-hidden rounded-[1.8rem] border border-black/[0.08] shadow-soft dark:border-white/[0.12]">
            <Image
              src="/hero-workflow.svg"
              alt="Visual de flujo ejecutivo y control operacional"
              width={1000}
              height={720}
              className="h-auto w-full"
            />
          </div>
        </FadeIn>
        <FadeIn delay={0.08}>
          <SectionHeading
            eyebrow="Expertise"
            title="Competencias clave"
            description="Dirección integral de proyectos con foco en control, escalabilidad y resultados de negocio."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {expertise.map((item, index) => (
              <FadeIn key={item} delay={0.04 * index}>
                <div className="surface-glass rounded-2xl p-5 text-sm text-graphite-800 dark:text-zinc-100">
                  {item}
                </div>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </section>

      <section>
        <SectionHeading
          eyebrow="Casos destacados"
          title="Proyectos de referencia"
          description="Iniciativas con impacto real en eficiencia, continuidad y decisión ejecutiva."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeIn key={project.slug} delay={0.04 * index}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </section>

      <FadeIn>
        <section className="surface-glass rounded-[2rem] p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-complementary-600 dark:text-complementary-300">
                Ecosistema digital
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-graphite-900 dark:text-zinc-50">
                OSISG, la plataforma del futuro
              </h2>
              <p className="mt-3 text-sm text-graphite-700 dark:text-zinc-200">
                Solución diseñada para centralizar operación, trazabilidad y decisiones en tiempo real para equipos técnicos y ejecutivos.
              </p>
              <Link
                href="https://devapi.osisg.com/api"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex rounded-2xl border border-black/[0.12] bg-white/70 px-4 py-2 text-sm font-semibold text-graphite-800 transition hover:border-brand-500/60 hover:text-brand-700 dark:border-white/[0.18] dark:bg-[#0e1720] dark:text-zinc-50 dark:hover:text-brand-200"
              >
                Visitar OSISG API
              </Link>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-white/60 p-4 dark:border-white/[0.16] dark:bg-[#0d1620]">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-graphite-700 dark:text-zinc-200">
                Disponible próximamente
              </p>
              <div className="flex flex-wrap gap-3">
                <Image src="/badge-app-store.svg" alt="Descargar en App Store" width={220} height={72} className="h-auto w-[168px] sm:w-[185px]" />
                <Image src="/badge-play-store.svg" alt="Disponible en Google Play" width={220} height={72} className="h-auto w-[168px] sm:w-[185px]" />
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn>
        <section className="rounded-[2rem] border border-brand-500/30 bg-gradient-to-br from-brand-500/24 via-white/85 to-white/70 p-8 shadow-soft dark:from-brand-700/30 dark:via-[#141d25] dark:to-[#111920]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-800 dark:text-brand-200">Call to action</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-graphite-900 sm:text-3xl dark:text-zinc-100">
            ¿Necesitas liderazgo técnico para un proyecto clave?
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-graphite-700 sm:text-base dark:text-zinc-200">
            Combinemos dirección estratégica y ejecución operativa para acelerar resultados con riesgo controlado.
          </p>
          <Link href="/contact" className="mt-6 inline-block rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-500">
            Contactar ahora
          </Link>
        </section>
      </FadeIn>
    </div>
  );
}
