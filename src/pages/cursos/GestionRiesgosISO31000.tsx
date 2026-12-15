import { CourseDetailPage } from "@/components/CourseDetailPage";
import { AlertTriangle } from "lucide-react";
import heroImage from "@/assets/curso-gestion-riesgos.png";

const GestionRiesgosISO31000 = () => {
  return (
    <CourseDetailPage
      theme="risk-compliance-red"
      title="Gestión de Riesgos ISO 31000:2018"
      heroImage={heroImage}
      subtitle="Directrices para la Gestión del Riesgo"
      icon={<AlertTriangle className="w-12 h-12" />}
      duration="60 horas"
      description="Programa formativo que proporciona directrices internacionales para la gestión efectiva de riesgos empresariales. Aprende a identificar, analizar, evaluar y tratar los riesgos que enfrenta tu organización, mejorando la toma de decisiones estratégicas y la resiliencia organizacional mediante un enfoque estructurado y sistemático."
      objectives={[
        "Comprender los principios fundamentales de la gestión de riesgos",
        "Establecer un marco de gestión de riesgos en la organización",
        "Aplicar el proceso de gestión de riesgos según ISO 31000",
        "Identificar y analizar riesgos estratégicos y operacionales",
        "Evaluar y priorizar riesgos mediante técnicas cuantitativas y cualitativas",
        "Desarrollar estrategias efectivas de tratamiento de riesgos",
        "Integrar la gestión de riesgos en la toma de decisiones"
      ]}
      program={[
        "Introducción a la gestión de riesgos empresariales",
        "Principios de la gestión de riesgos ISO 31000",
        "Marco de referencia para la gestión del riesgo",
        "Contexto organizacional y partes interesadas",
        "Proceso de gestión de riesgos: visión general",
        "Comunicación y consulta sobre riesgos",
        "Identificación de riesgos: técnicas y herramientas",
        "Análisis de riesgos: cualitativo y cuantitativo",
        "Evaluación y priorización de riesgos",
        "Tratamiento de riesgos: estrategias y opciones",
        "Monitoreo y revisión de riesgos",
        "Registro e informe de riesgos",
        "Integración con otros sistemas de gestión",
        "Casos prácticos y ejercicios aplicados"
      ]}
      targetAudience="Directivos, gerentes de riesgo, responsables de cumplimiento, auditores internos, consultores empresariales y profesionales involucrados en la planificación estratégica y la toma de decisiones organizacionales."
      requirements="Experiencia en gestión empresarial o áreas relacionadas. No se requieren conocimientos previos específicos en gestión de riesgos."
      certification="Certificado de Especialista en Gestión de Riesgos ISO 31000:2018, que valida tu capacidad para implementar y gestionar sistemas de gestión de riesgos según estándares internacionales."
    />
  );
};

export default GestionRiesgosISO31000;
