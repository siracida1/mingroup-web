import { CourseDetailPage } from "@/components/CourseDetailPage";
import { FileCheck } from "lucide-react";
import heroImage from "@/assets/curso-sistemas-gestion-compliance-iso-37301.png";

const SistemasGestionComplianceISO37301 = () => {
  return (
    <CourseDetailPage
      theme="risk-compliance-red"
      title="Sistemas de Gestión del Compliance ISO 37301:2021"
      heroImage={heroImage}
      subtitle="Requisitos e Interpretación"
      icon={<FileCheck className="w-12 h-12" />}
      duration="60 horas"
      description="Curso completo sobre requisitos e implementación de sistemas de gestión de cumplimiento según ISO 37301:2021. Aprende a diseñar, implementar y mantener un sistema que asegure el cumplimiento de obligaciones legales, regulatorias y contractuales, promoviendo una cultura de integridad y buena gobernanza en tu organización."
      objectives={[
        "Interpretar los requisitos de ISO 37301:2021",
        "Establecer funciones de cumplimiento efectivas",
        "Identificar y gestionar obligaciones de cumplimiento",
        "Evaluar riesgos de incumplimiento",
        "Implementar controles de compliance",
        "Desarrollar programas de formación en cumplimiento",
        "Preparar la organización para certificación"
      ]}
      program={[
        "Introducción al compliance y la gobernanza",
        "Marco normativo internacional de compliance",
        "Estructura y requisitos de ISO 37301:2021",
        "Gobernanza del cumplimiento",
        "Función de cumplimiento: roles y responsabilidades",
        "Contexto organizacional y partes interesadas",
        "Identificación de obligaciones de cumplimiento",
        "Evaluación de riesgos de incumplimiento",
        "Objetivos y planificación del compliance",
        "Cultura de cumplimiento e integridad",
        "Competencia y concienciación en compliance",
        "Comunicación y consulta en cumplimiento",
        "Controles operacionales de compliance",
        "Gestión de conflictos de interés",
        "Canales de denuncia y protección de denunciantes",
        "Gestión de incidentes de incumplimiento",
        "Evaluación del desempeño en compliance",
        "Mejora continua del sistema"
      ]}
      targetAudience="Oficiales de cumplimiento, gerentes legales, responsables de auditoría interna, directivos de gobernanza y profesionales involucrados en la gestión del cumplimiento normativo."
      requirements="Experiencia en áreas de cumplimiento, legal o auditoría. Conocimientos de normativa regulatoria aplicable a su sector."
      certification="Certificado de Especialista en Sistemas de Gestión del Compliance ISO 37301:2021 que acredita tu competencia en diseño e implementación de programas de cumplimiento."
    />
  );
};

export default SistemasGestionComplianceISO37301;
