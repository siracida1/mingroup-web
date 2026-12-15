import { CourseDetailPage } from "@/components/CourseDetailPage";
import { ShieldAlert } from "lucide-react";
import heroImage from "@/assets/curso-experto-sst.png";

const ExpertoSSTISO45001 = () => {
  return (
    <CourseDetailPage
      theme="health-gray"
      title="Experto Internacional en Seguridad y Salud en el Trabajo"
      heroImage={heroImage}
      subtitle="ISO 45001:2018"
      icon={<ShieldAlert className="w-12 h-12" />}
      duration="120 horas"
      description="Programa formativo integral que desarrolla expertos en sistemas de gestión de seguridad y salud en el trabajo según ISO 45001:2018. Adquiere competencias avanzadas en identificación de peligros, evaluación de riesgos, diseño de programas preventivos y gestión de la salud ocupacional para liderar la prevención de riesgos laborales en organizaciones."
      objectives={[
        "Dominar todos los aspectos de ISO 45001:2018",
        "Diseñar e implementar sistemas de gestión SST completos",
        "Realizar evaluaciones avanzadas de riesgos laborales",
        "Desarrollar programas de prevención efectivos",
        "Gestionar la salud ocupacional integralmente",
        "Liderar la cultura de seguridad organizacional",
        "Preparar organizaciones para certificación internacional"
      ]}
      program={[
        "Marco internacional de SST y normativa aplicable",
        "Estructura de alto nivel ISO y requisitos 45001:2018",
        "Liderazgo y participación de trabajadores en SST",
        "Consulta y comunicación en seguridad laboral",
        "Metodologías avanzadas de identificación de peligros",
        "Evaluación de riesgos: métodos cuantitativos y cualitativos",
        "Jerarquía de controles de riesgos",
        "Programas de vigilancia de la salud",
        "Higiene industrial y ergonomía",
        "Preparación y respuesta ante emergencias",
        "Investigación avanzada de incidentes y accidentes",
        "Indicadores reactivos y proactivos de SST",
        "Gestión de contratistas y subcontratistas",
        "Integración de SST con otros sistemas de gestión",
        "Auditoría y certificación ISO 45001",
        "Proyecto final de implementación"
      ]}
      targetAudience="Profesionales de seguridad y salud laboral, prevencionistas de riesgos, gerentes de SST, consultores especializados y directivos responsables de la seguridad organizacional."
      requirements="Formación básica en prevención de riesgos laborales. Experiencia en SST es altamente recomendable."
      certification="Certificado de Experto Internacional en Sistemas de Gestión de Seguridad y Salud en el Trabajo ISO 45001, reconocido internacionalmente."
    />
  );
};

export default ExpertoSSTISO45001;
