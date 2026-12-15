import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Shield } from "lucide-react";
import heroImage from "@/assets/curso-auditor-integrado.png";

const AuditorInternoIntegrado = () => {
  return (
    <CourseDetailPage
      theme="quality-blue"
      title="Auditor Interno de Sistemas Integrados"
      heroImage={heroImage}
      subtitle="ISO 9001:2015, ISO 14001:2015 e ISO 45001:2018"
      icon={<Shield className="w-12 h-12" />}
      duration="120 horas"
      description="Programa de formación especializada diseñado para capacitar profesionales en la realización de auditorías internas de sistemas integrados de gestión. Este curso proporciona las competencias necesarias para evaluar el cumplimiento de los requisitos de las normas ISO 9001 (Calidad), ISO 14001 (Medio Ambiente) e ISO 45001 (Seguridad y Salud en el Trabajo) de manera integrada y eficiente."
      objectives={[
        "Comprender los principios fundamentales de auditoría según ISO 19011",
        "Desarrollar habilidades para planificar y ejecutar auditorías integradas",
        "Evaluar la conformidad de sistemas de gestión con múltiples normas ISO",
        "Identificar no conformidades y oportunidades de mejora",
        "Elaborar informes de auditoría profesionales y completos",
        "Gestionar programas de auditoría de manera efectiva"
      ]}
      program={[
        "Introducción a las auditorías y terminología según ISO 19011",
        "Principios fundamentales de auditoría",
        "Gestión de programas de auditoría: objetivos, riesgos y oportunidades",
        "Planificación y preparación de auditorías integradas",
        "Técnicas de recopilación y verificación de evidencias",
        "Realización de entrevistas y observaciones en campo",
        "Evaluación de hallazgos y redacción de no conformidades",
        "Elaboración de informes de auditoría",
        "Seguimiento y cierre de acciones correctivas",
        "Competencias y evaluación de auditores",
        "Casos prácticos de auditorías integradas",
        "Requisitos específicos de ISO 9001, ISO 14001 e ISO 45001",
        "Actualización sobre cambio climático en normas ISO"
      ]}
      targetAudience="Profesionales que deseen desarrollar competencias en auditoría interna, consultores de sistemas de gestión, responsables de calidad, medio ambiente y seguridad laboral, y personal involucrado en la implementación y mantenimiento de sistemas integrados de gestión."
      requirements="Conocimiento previo de los requisitos de las normas ISO 9001:2015, ISO 14001:2015 e ISO 45001:2018. Se recomienda experiencia en sistemas de gestión."
      certification="Al completar exitosamente el curso, obtendrás el Certificado de Auditor Interno de Sistemas Integrados ISO 9001, ISO 14001 e ISO 45001, reconocido internacionalmente. Posibilidad de acceso a certificación profesional de competencias como auditor."
    />
  );
};

export default AuditorInternoIntegrado;
