import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Salad } from "lucide-react";
import heroImage from "@/assets/curso-iso-22000.png";

const ExpertoSeguridadAlimentariaISO22000 = () => {
  return (
    <CourseDetailPage
      theme="food-safety-orange"
      title="Experto Internacional en Seguridad Alimentaria"
      heroImage={heroImage}
      subtitle="ISO 22000:2018"
      icon={<Salad className="w-12 h-12" />}
      duration="120 horas"
      description="Formación integral que desarrolla expertos en sistemas de gestión de seguridad alimentaria según ISO 22000:2018. Adquiere competencias avanzadas en análisis de peligros, diseño de programas HACCP, gestión de prerrequisitos y control de la cadena alimentaria para garantizar la inocuidad alimentaria en toda la organización."
      objectives={[
        "Dominar ISO 22000:2018 y normas relacionadas",
        "Diseñar sistemas completos de seguridad alimentaria",
        "Implementar HACCP según Codex Alimentarius",
        "Gestionar programas de prerrequisitos avanzados",
        "Controlar peligros en toda la cadena alimentaria",
        "Liderar equipos de seguridad alimentaria",
        "Preparar organizaciones para certificación internacional"
      ]}
      program={[
        "Fundamentos de microbiología alimentaria",
        "Peligros químicos, físicos y biológicos en alimentos",
        "Marco normativo internacional de inocuidad",
        "Requisitos completos de ISO 22000:2018",
        "Cultura de seguridad alimentaria",
        "Comunicación en la cadena alimentaria",
        "Programas de prerrequisitos (PPR) avanzados",
        "Análisis de peligros según metodología HACCP",
        "Determinación y validación de PCCs",
        "Programas de prerrequisitos operacionales (PPRO)",
        "Planes de control de procesos",
        "Validación de medidas de control",
        "Verificación y mejora del sistema",
        "Trazabilidad y gestión de crisis alimentarias",
        "Gestión de alergenos y contaminantes",
        "Auditoría y certificación ISO 22000",
        "Integración con FSSC 22000",
        "Proyecto final de implementación"
      ]}
      targetAudience="Responsables de calidad alimentaria, tecnólogos de alimentos, gerentes de producción alimentaria, consultores del sector y profesionales que buscan liderar la seguridad alimentaria en organizaciones."
      requirements="Conocimientos básicos de la industria alimentaria. Experiencia en seguridad alimentaria o calidad es recomendable."
      certification="Certificado de Experto Internacional en Sistemas de Gestión de Seguridad Alimentaria ISO 22000:2018, reconocido globalmente."
    />
  );
};

export default ExpertoSeguridadAlimentariaISO22000;
