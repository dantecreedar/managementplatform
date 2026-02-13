export type Service = {
  title: string;
  description: string;
  deliverables: string[];
};

export const services: Service[] = [
  {
    title: "Project Management",
    description:
      "Gestión integral con enfoque en resultados, riesgos, gobernanza y coordinación de stakeholders.",
    deliverables: [
      "Roadmap estratégico",
      "Control de cronograma y presupuesto",
      "Tablero ejecutivo de KPIs"
    ]
  },
  {
    title: "Backend & APIs",
    description:
      "Diseño y construcción de servicios robustos para plataformas de alto impacto y evolución continua.",
    deliverables: [
      "Arquitectura por dominios",
      "APIs seguras y escalables",
      "Pruebas y observabilidad"
    ]
  },
  {
    title: "Arquitectura Cloud",
    description:
      "Estrategia cloud pragmática para escalar, optimizar costos y elevar resiliencia operativa.",
    deliverables: [
      "Assessment de madurez",
      "Patrones de despliegue",
      "Gobierno de costos y continuidad"
    ]
  },
  {
    title: "Direccion de Obras",
    description:
      "Liderazgo técnico-operativo para proyectos constructivos con trazabilidad y control de calidad.",
    deliverables: [
      "Plan maestro de ejecución",
      "Control documental y campo",
      "Indicadores de avance y riesgos"
    ]
  },
  {
    title: "Negocios",
    description:
      "Alineación estratégica entre objetivos comerciales, operación y tecnología para crecimiento sostenible.",
    deliverables: [
      "Estrategia de crecimiento",
      "Modelos operativos orientados a valor",
      "KPIs de negocio y rentabilidad"
    ]
  },
  {
    title: "Inteligencia Artificial",
    description:
      "Implementación pragmática de IA para automatización, analítica avanzada y toma de decisiones.",
    deliverables: [
      "Casos de uso priorizados",
      "Flujos de automatización inteligente",
      "Integración IA en procesos clave"
    ]
  },
  {
    title: "Multimedia",
    description:
      "Diseño de experiencias multimedia para comunicación de marca, educación y adopción digital.",
    deliverables: [
      "Estrategia de contenidos visuales",
      "Producción multimedia para plataformas",
      "Optimización de impacto digital"
    ]
  },
  {
    title: "Operaciones Internacionales",
    description:
      "Gestión de iniciativas multi-país con coordinación intercultural, compliance y ejecución global.",
    deliverables: [
      "Plan de expansión internacional",
      "Gobernanza y coordinación regional",
      "Estandarización de operación global"
    ]
  }
];
