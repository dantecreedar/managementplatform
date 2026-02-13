export type ProjectCategory =
  | "Software"
  | "Infraestructura"
  | "Inteligencia Artificial"
  | "Negocios"
  | "Internacional";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "control-obras-360",
    title: "Control de Obras 360",
    category: "Infraestructura",
    summary:
      "Plataforma integral para planificar hitos, controlar costos y sincronizar equipos de campo y oficina.",
    challenge:
      "La operación tenía reportes dispersos, retrasos en aprobaciones y baja trazabilidad en cambios de alcance.",
    solution:
      "Diseño de flujo unificado con tablero ejecutivo, checklists móviles y alertas de desviación por frente de obra.",
    impact: [
      "-31% en tiempo de aprobación de cambios",
      "+24% en cumplimiento de cronograma trimestral",
      "Visibilidad ejecutiva en tiempo real"
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "KPIs operativos"]
  },
  {
    slug: "suite-backend-multicliente",
    title: "Suite Backend Multicliente",
    category: "Software",
    summary:
      "Arquitectura de APIs para soportar múltiples unidades de negocio con seguridad y escalabilidad.",
    challenge:
      "Había servicios duplicados, despliegues manuales y tiempos de respuesta inestables bajo alta carga.",
    solution:
      "Definición de arquitectura modular por dominio, estandarización de contratos API y automatización de pruebas.",
    impact: [
      "-42% en incidentes de integración",
      "+35% en velocidad de entrega de features",
      "SLA estable para clientes enterprise"
    ],
    stack: ["Node.js", "REST APIs", "Clean Architecture", "Observabilidad"]
  },
  {
    slug: "modernizacion-cloud-core",
    title: "Modernizacion Cloud Core",
    category: "Infraestructura",
    summary:
      "Programa de migración híbrida para reducir riesgo operativo y optimizar costos de infraestructura.",
    challenge:
      "La infraestructura on-prem presentaba cuellos de botella, baja elasticidad y costos impredecibles.",
    solution:
      "Roadmap de migración por oleadas, gobierno de costos y diseño de patrones de alta disponibilidad.",
    impact: [
      "-27% en costo total de operación",
      "Recuperación ante fallos en minutos",
      "Escalado dinámico en picos de demanda"
    ],
    stack: ["Cloud Architecture", "FinOps", "IaC", "SRE Practices"]
  },
  {
    slug: "ai-ops-decision-hub",
    title: "AI Ops Decision Hub",
    category: "Inteligencia Artificial",
    summary:
      "Plataforma de IA para priorizar incidencias críticas, predecir riesgo operativo y recomendar acciones ejecutivas.",
    challenge:
      "Las decisiones operativas dependían de análisis manual y reacción tardía frente a desviaciones de servicio.",
    solution:
      "Implementación de modelos predictivos con panel de decisión para operaciones, soporte y management.",
    impact: [
      "-38% en tiempo de respuesta a incidentes críticos",
      "+29% en precisión de priorización operativa",
      "Menor riesgo de interrupciones de alto impacto"
    ],
    stack: ["ML Models", "MLOps", "Observabilidad", "Dashboards Ejecutivos"]
  },
  {
    slug: "business-growth-control-tower",
    title: "Business Growth Control Tower",
    category: "Negocios",
    summary:
      "Modelo de control de crecimiento para conectar ingresos, costos, operación y rentabilidad por línea de negocio.",
    challenge:
      "La dirección carecía de una vista unificada para tomar decisiones comerciales con datos consistentes.",
    solution:
      "Diseño de torre de control con indicadores financieros-operativos y alertas de desviación de márgenes.",
    impact: [
      "+18% en margen operativo anual",
      "Ciclos de decisión comercial más rápidos",
      "Mayor trazabilidad entre estrategia y ejecución"
    ],
    stack: ["BI Strategy", "KPIs de Negocio", "Forecasting", "Executive Reporting"]
  },
  {
    slug: "international-expansion-command-center",
    title: "International Expansion Command Center",
    category: "Internacional",
    summary:
      "Centro de coordinación para operaciones multi-país con gobierno regional, compliance y estándares unificados.",
    challenge:
      "La expansión internacional tenía procesos heterogéneos, baja coordinación regional y riesgo de incumplimiento.",
    solution:
      "Definición de framework global con playbooks regionales, tableros comparativos y gestión de riesgos por país.",
    impact: [
      "-33% en fricción operativa entre regiones",
      "Mayor cumplimiento regulatorio en nuevas plazas",
      "Ejecución consistente en expansión multi-país"
    ],
    stack: ["Global Operations", "Compliance", "Program Governance", "Regional PMO"]
  }
];

export const projectCategories: Array<ProjectCategory | "Todos"> = [
  "Todos",
  "Software",
  "Infraestructura",
  "Inteligencia Artificial",
  "Negocios",
  "Internacional"
];
