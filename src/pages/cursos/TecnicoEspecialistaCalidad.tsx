import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Target } from "lucide-react";
import heroImage from "@/assets/curso-tecnico-calidad.png";

const TecnicoEspecialistaCalidad = () => {
  return (
    <CourseDetailPage
      theme="quality-blue"
      title="Técnico Especialista en Calidad"
      heroImage={heroImage}
      subtitle="Formación Integral en Gestión de Calidad"
      icon={<Target className="w-12 h-12" />}
      duration="120 horas"
      description="Programa formativo integral que desarrolla competencias técnicas avanzadas en gestión de calidad. Aprende herramientas estadísticas, metodologías de mejora continua, control de procesos y técnicas de resolución de problemas para convertirte en un especialista capaz de liderar iniciativas de calidad en tu organización."
      objectives={[
        "Dominar herramientas estadísticas para control de calidad",
        "Aplicar metodologías Lean y Six Sigma",
        "Gestionar procesos de mejora continua",
        "Implementar técnicas de resolución de problemas",
        "Desarrollar sistemas de medición y análisis",
        "Liderar proyectos de mejora de calidad",
        "Aplicar herramientas de la calidad total"
      ]}
      program={[
        "Fundamentos de gestión de calidad total (TQM)",
        "Herramientas básicas de calidad (7 herramientas)",
        "Control estadístico de procesos (SPC)",
        "Capacidad de procesos (Cp, Cpk)",
        "Análisis de sistemas de medición (MSA)",
        "Metodología DMAIC de Six Sigma",
        "Herramientas Lean Manufacturing",
        "Análisis de modo y efecto de falla (AMEF)",
        "Técnicas de resolución de problemas (8D, 5 Porqués)",
        "Gestión de proveedores y calidad concertada",
        "Costos de calidad y no calidad",
        "Indicadores de desempeño (KPIs)",
        "Mejora continua (PDCA, Kaizen)",
        "Gestión de quejas y no conformidades",
        "Proyectos prácticos de mejora"
      ]}
      targetAudience="Técnicos de calidad, supervisores de producción, ingenieros de procesos, inspectores de calidad y profesionales que deseen desarrollar competencias técnicas avanzadas en gestión de calidad."
      requirements="Conocimientos básicos de matemáticas y estadística. Experiencia en entornos industriales o de servicios es recomendable."
      certification="Certificado de Técnico Especialista en Calidad que acredita tu dominio de herramientas técnicas y metodologías avanzadas de gestión de calidad."
    />
  );
};

export default TecnicoEspecialistaCalidad;
