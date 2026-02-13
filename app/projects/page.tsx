import type { Metadata } from "next";
import { ProjectFilters } from "@/components/ProjectFilters";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Portafolio de proyectos en software, infraestructura y construcción."
};

export default function ProjectsPage() {
  return (
    <section>
      <SectionHeading
        eyebrow="Portafolio"
        title="Proyectos"
        description="Filtra por categoría y revisa cada caso con enfoque en desafío, solución y resultados medibles."
      />
      <ProjectFilters />
    </section>
  );
}
