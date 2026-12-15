import { CourseDetailPage } from "@/components/CourseDetailPage";
import { ClipboardCheck } from "lucide-react";
import heroImage from "@/assets/curso-auditor-iso-9001.png";

const AuditorInternoISO9001 = () => {
  return (
    <CourseDetailPage
      theme="quality-blue"
      title="Auditor Interno ISO 9001:2015"
      heroImage={heroImage}
      subtitle="Sistemas de Gestión de Calidad"
      icon={<ClipboardCheck className="w-12 h-12" />}
      duration="60 horas"
      description="Capacitación especializada para formar auditores internos competentes en sistemas de gestión de calidad ISO 9001:2015. Desarrolla habilidades para planificar, ejecutar y reportar auditorías internas efectivas, identificando oportunidades de mejora y asegurando el cumplimiento de los requisitos de la norma de calidad más reconocida internacionalmente."
      objectives={[
        "Interpretar los requisitos de ISO 9001:2015 en profundidad",
        "Aplicar principios de auditoría según ISO 19011",
        "Planificar programas y auditorías de calidad",
        "Ejecutar auditorías utilizando técnicas efectivas",
        "Identificar no conformidades y oportunidades de mejora",
        "Elaborar informes de auditoría profesionales",
        "Realizar seguimiento de acciones correctivas"
      ]}
      program={[
        "Introducción a los sistemas de gestión de calidad",
        "Requisitos de ISO 9001:2015 en detalle",
        "Principios de auditoría según ISO 19011",
        "Tipos de auditorías: primera, segunda y tercera parte",
        "Planificación del programa de auditorías",
        "Preparación de auditorías: alcance, criterios, plan",
        "Técnicas de entrevista y comunicación",
        "Recopilación y verificación de evidencias",
        "Muestreo en auditorías de calidad",
        "Evaluación de conformidad y hallazgos",
        "Redacción de no conformidades efectivas",
        "Elaboración de informes de auditoría",
        "Reuniones de apertura y cierre",
        "Seguimiento de acciones correctivas",
        "Ejercicios prácticos de auditoría"
      ]}
      targetAudience="Responsables de calidad, técnicos de calidad, personal de mejora continua, consultores y profesionales que deseen desarrollar competencias como auditores internos de calidad."
      requirements="Conocimiento de los requisitos de ISO 9001:2015. Experiencia en sistemas de gestión de calidad es recomendable."
      certification="Certificado de Auditor Interno ISO 9001:2015 que valida tu capacidad para realizar auditorías internas profesionales de sistemas de gestión de calidad."
    />
  );
};

export default AuditorInternoISO9001;
