import { CourseDetailPage } from "@/components/CourseDetailPage";
import { HardHat } from "lucide-react";
import heroImage from "@/assets/curso-auditor-iso-45001.png";

const SeguridadSaludISO45001 = () => {
  return (
    <CourseDetailPage
      theme="health-gray"
      title="Auditor Interno ISO 45001:2018"
      heroImage={heroImage}
      subtitle="Sistemas de Gestión de Seguridad y Salud en el Trabajo"
      icon={<HardHat className="w-12 h-12" />}
      duration="80 horas"
      description="Capacitación especializada en auditorías de sistemas de gestión de seguridad y salud laboral. Desarrolla las competencias necesarias para evaluar la implementación de ISO 45001:2018, verificar el cumplimiento de requisitos legales, identificar peligros y evaluar riesgos laborales, contribuyendo a crear ambientes de trabajo más seguros y saludables."
      objectives={[
        "Dominar los requisitos de la norma ISO 45001:2018",
        "Comprender el enfoque de liderazgo y participación de trabajadores",
        "Realizar auditorías efectivas de seguridad y salud laboral",
        "Evaluar la identificación de peligros y valoración de riesgos",
        "Verificar el cumplimiento de requisitos legales SST",
        "Auditar la investigación de incidentes y accidentes",
        "Evaluar programas de prevención y mejora continua",
        "Desarrollar informes de auditoría de SST"
      ]}
      program={[
        "Introducción a la seguridad y salud en el trabajo",
        "Marco normativo y requisitos legales en SST",
        "Estructura y requisitos de ISO 45001:2018",
        "Contexto organizacional y partes interesadas en SST",
        "Liderazgo y participación de los trabajadores",
        "Identificación de peligros y evaluación de riesgos",
        "Determinación de requisitos legales aplicables",
        "Planificación de acciones preventivas",
        "Recursos, competencia y concienciación en SST",
        "Control operacional de riesgos laborales",
        "Preparación y respuesta ante emergencias",
        "Investigación de incidentes y accidentes laborales",
        "Auditoría interna según ISO 19011",
        "Técnicas de auditoría en campo y entrevistas",
        "Casos prácticos de auditorías SST"
      ]}
      targetAudience="Responsables de seguridad y salud laboral, prevencionistas de riesgos, profesionales de recursos humanos, supervisores de producción, auditores internos y consultores especializados en prevención de riesgos laborales."
      requirements="Conocimientos básicos de seguridad laboral y prevención de riesgos. Se recomienda experiencia en entornos industriales o de servicios."
      certification="Certificado de Auditor Interno ISO 45001:2018 que valida tu capacidad para realizar auditorías profesionales de sistemas de gestión de seguridad y salud en el trabajo."
    />
  );
};

export default SeguridadSaludISO45001;
