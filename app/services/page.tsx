import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Servicios",
  description: "Servicios profesionales en gestión, backend, cloud, negocios, IA, multimedia y operaciones internacionales."
};

export default function ServicesPage() {
  return (
    <section>
      <SectionHeading
        eyebrow="Servicios"
        title="Oferta profesional"
        description="Capacidades orientadas a resultados de negocio, gobernanza técnica y ejecución operacional disciplinada."
      />
      <div className="mb-8 overflow-hidden rounded-[1.8rem] border border-black/[0.08] shadow-soft dark:border-white/[0.14]">
        <Image
          src="https://images.pexels.com/photos/3182763/pexels-photo-3182763.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="Equipo profesional colaborando en una mesa de trabajo"
          width={1200}
          height={640}
          className="h-[340px] w-full object-cover sm:h-[420px]"
        />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service, index) => (
          <FadeIn key={service.title} delay={index * 0.05}>
            <ServiceCard service={service} />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
