import { CourseDetailPage } from "@/components/CourseDetailPage";
import { ShieldCheck } from "lucide-react";
import heroImage from "@/assets/curso-iso-27001.png";

const AuditorInternoISO27001 = () => {
  return (
    <CourseDetailPage
      theme="cybersecurity-purple"
      title="Auditor Interno ISO 27001:2022"
      heroImage={heroImage}
      subtitle="Sistemas de Gestión de Seguridad de la Información"
      icon={<ShieldCheck className="w-12 h-12" />}
      duration="60 horas"
      description="Formación especializada en auditorías de sistemas de gestión de seguridad de la información conforme a ISO 27001:2022. Desarrolla las competencias necesarias para evaluar la efectividad de los controles de seguridad, identificar vulnerabilidades y verificar el cumplimiento normativo en materia de protección de información sensible."
      objectives={[
        "Dominar los requisitos de la norma ISO 27001:2022",
        "Planificar y ejecutar auditorías de seguridad de la información",
        "Evaluar la implementación de controles de seguridad del Anexo A",
        "Identificar brechas de seguridad y no conformidades",
        "Verificar la gestión de riesgos de seguridad de la información",
        "Elaborar informes técnicos de auditoría de ciberseguridad",
        "Aplicar técnicas de auditoría específicas para activos digitales"
      ]}
      program={[
        "Fundamentos de seguridad de la información",
        "Estructura y requisitos de ISO 27001:2022",
        "Cambios y actualizaciones respecto a versión anterior",
        "Análisis de riesgos y tratamiento en seguridad",
        "Controles de seguridad del Anexo A actualizado",
        "Principios de auditoría según ISO 19011",
        "Planificación de auditorías de seguridad",
        "Técnicas de evaluación de controles técnicos",
        "Auditoría de políticas y procedimientos de seguridad",
        "Verificación de gestión de incidentes",
        "Evaluación de continuidad del negocio",
        "Auditoría de cumplimiento normativo (RGPD, etc.)",
        "Ejercicios prácticos de auditoría de sistemas"
      ]}
      targetAudience="Profesionales de TI, oficiales de seguridad de la información (CISO), auditores internos, consultores de ciberseguridad, responsables de cumplimiento y personal técnico involucrado en la protección de activos de información."
      requirements="Conocimientos básicos de seguridad de la información y sistemas de gestión. Se recomienda familiaridad con tecnologías de la información y redes."
      certification="Certificado de Auditor Interno ISO 27001:2022 que acredita tu capacidad para realizar auditorías profesionales de sistemas de gestión de seguridad de la información."
    />
  );
};

export default AuditorInternoISO27001;
