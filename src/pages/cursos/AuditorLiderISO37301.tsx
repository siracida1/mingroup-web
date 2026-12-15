import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Scale } from "lucide-react";
import heroImage from "@/assets/curso-auditor-lider-iso-37301.png";

const AuditorLiderISO37301 = () => {
  return (
    <CourseDetailPage
      theme="risk-compliance-red"
      title="Auditor Líder de Sistemas de Gestión del Compliance"
      heroImage={heroImage}
      subtitle="ISO 37301:2021"
      icon={<Scale className="w-12 h-12" />}
      duration="40 horas"
      description="Formación avanzada para auditores líderes en sistemas de gestión de cumplimiento según ISO 37301:2021. Desarrolla competencias de liderazgo en auditorías de compliance, evaluación de programas de cumplimiento normativo y verificación de la cultura de integridad organizacional, preparándote para liderar auditorías de certificación."
      objectives={[
        "Liderar auditorías de sistemas de compliance",
        "Evaluar programas de cumplimiento integral",
        "Verificar cultura de integridad organizacional",
        "Auditar gestión de obligaciones legales",
        "Evaluar controles de cumplimiento",
        "Dirigir equipos de auditoría de compliance",
        "Tomar decisiones de certificación fundamentadas"
      ]}
      program={[
        "Marco internacional de compliance y gobernanza",
        "Requisitos completos de ISO 37301:2021",
        "Rol del auditor líder en compliance",
        "Planificación de auditorías de certificación",
        "Evaluación de función de cumplimiento",
        "Auditoría de identificación de obligaciones",
        "Verificación de cultura de cumplimiento",
        "Evaluación de riesgos de incumplimiento",
        "Auditoría de controles de compliance",
        "Verificación de formación y competencia",
        "Evaluación de canales de denuncia",
        "Auditoría de gestión de incidentes de incumplimiento",
        "Liderazgo de equipos multidisciplinarios",
        "Toma de decisiones y juicio profesional",
        "Elaboración de informes de certificación",
        "Simulaciones de auditorías de compliance"
      ]}
      targetAudience="Auditores internos con experiencia, oficiales de cumplimiento, consultores de compliance y profesionales que deseen liderar auditorías de certificación en ISO 37301."
      requirements="Experiencia en auditoría de sistemas de gestión. Conocimientos de cumplimiento normativo y regulatorio son esenciales."
      certification="Certificado de Auditor Líder ISO 37301:2021 que te habilita para liderar auditorías de certificación de sistemas de gestión del compliance."
    />
  );
};

export default AuditorLiderISO37301;
