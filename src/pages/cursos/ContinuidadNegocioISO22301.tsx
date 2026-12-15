import { CourseDetailPage } from "@/components/CourseDetailPage";
import { RefreshCw } from "lucide-react";
import heroImage from "@/assets/curso-continuidad-negocio.png";

const ContinuidadNegocioISO22301 = () => {
  return (
    <CourseDetailPage
      theme="cybersecurity-purple"
      title="Sistemas de Gestión de Continuidad de Negocio"
      heroImage={heroImage}
      subtitle="ISO 22301:2019 - Requisitos"
      icon={<RefreshCw className="w-12 h-12" />}
      duration="60 horas"
      description="Formación especializada en sistemas de gestión de continuidad del negocio según ISO 22301:2019. Aprende a preparar tu organización para responder eficazmente ante interrupciones, desastres o emergencias, asegurando la continuidad de operaciones críticas y la resiliencia organizacional ante cualquier eventualidad."
      objectives={[
        "Comprender los conceptos de continuidad y resiliencia del negocio",
        "Interpretar los requisitos de ISO 22301:2019",
        "Realizar análisis de impacto en el negocio (BIA)",
        "Desarrollar estrategias de continuidad efectivas",
        "Diseñar planes de continuidad de negocio (BCP)",
        "Implementar planes de recuperación ante desastres (DRP)",
        "Establecer programas de ejercicios y pruebas",
        "Gestionar crisis y comunicación en emergencias"
      ]}
      program={[
        "Fundamentos de continuidad del negocio",
        "Marco normativo ISO 22301:2019",
        "Contexto organizacional y análisis de partes interesadas",
        "Liderazgo y compromiso en continuidad",
        "Política de continuidad del negocio",
        "Análisis de impacto en el negocio (BIA)",
        "Evaluación de riesgos para continuidad",
        "Estrategias de continuidad del negocio",
        "Desarrollo de planes de continuidad (BCP)",
        "Planes de recuperación ante desastres (DRP)",
        "Gestión de incidentes y crisis",
        "Comunicación en situaciones de emergencia",
        "Ejercicios, pruebas y simulacros",
        "Gestión de proveedores críticos",
        "Mejora y mantenimiento del sistema",
        "Preparación para auditorías de certificación"
      ]}
      targetAudience="Gerentes de continuidad de negocio, responsables de riesgos, directores de TI, jefes de operaciones, responsables de seguridad corporativa y profesionales involucrados en la resiliencia organizacional."
      requirements="Experiencia en gestión empresarial o áreas relacionadas. Conocimientos básicos de gestión de riesgos son recomendables."
      certification="Certificado de Especialista en Gestión de Continuidad de Negocio ISO 22301:2019 que valida tu capacidad para implementar sistemas de continuidad empresarial."
    />
  );
};

export default ContinuidadNegocioISO22301;
