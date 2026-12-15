import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Lock } from "lucide-react";
import heroImage from "@/assets/curso-experto-iso27001.png";

const ExpertoISO27001 = () => {
  return (
    <CourseDetailPage
      theme="cybersecurity-purple"
      title="Experto Internacional en Seguridad de la Información"
      heroImage={heroImage}
      subtitle="ISO 27001:2022"
      icon={<Lock className="w-12 h-12" />}
      duration="120 horas"
      description="Formación integral que desarrolla expertos en sistemas de gestión de seguridad de la información según ISO 27001:2022. Adquiere competencias avanzadas en análisis de riesgos, diseño de arquitecturas de seguridad, implementación de controles técnicos y organizativos, y gestión de incidentes de ciberseguridad para proteger los activos de información críticos."
      objectives={[
        "Dominar ISO 27001:2022 y el Anexo A actualizado",
        "Diseñar arquitecturas de seguridad de la información",
        "Realizar análisis avanzados de riesgos de SI",
        "Implementar controles de seguridad técnicos y organizativos",
        "Gestionar incidentes y crisis de ciberseguridad",
        "Liderar equipos de seguridad de la información",
        "Preparar organizaciones para certificación internacional"
      ]}
      program={[
        "Fundamentos de seguridad de la información",
        "Ciberseguridad y amenazas actuales",
        "Marco normativo internacional (RGPD, NIS2, etc.)",
        "Requisitos completos de ISO 27001:2022",
        "Cambios en versión 2022 vs 2013",
        "Análisis de riesgos: métodos avanzados",
        "Controles organizativos del Anexo A",
        "Controles de personas",
        "Controles físicos de seguridad",
        "Controles tecnológicos avanzados",
        "Criptografía y gestión de claves",
        "Seguridad en desarrollo y operaciones",
        "Gestión de identidades y accesos (IAM)",
        "Continuidad del negocio en seguridad",
        "Gestión de incidentes y respuesta",
        "Cumplimiento y aspectos legales",
        "Integración con ISO 27701 (privacidad)",
        "Auditoría y certificación ISO 27001",
        "Proyecto final de implementación completa"
      ]}
      targetAudience="CISOs, responsables de seguridad IT, arquitectos de seguridad, consultores de ciberseguridad, auditores de seguridad y profesionales que buscan liderar la seguridad de la información en organizaciones."
      requirements="Conocimientos sólidos de tecnologías de la información y redes. Experiencia en seguridad IT es altamente recomendable."
      certification="Certificado de Experto Internacional en Sistemas de Gestión de Seguridad de la Información ISO 27001:2022, reconocido globalmente."
    />
  );
};

export default ExpertoISO27001;
