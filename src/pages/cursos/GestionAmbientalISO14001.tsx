import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Leaf } from "lucide-react";
import heroImage from "@/assets/curso-iso-14001.png";

const GestionAmbientalISO14001 = () => {
  return (
    <CourseDetailPage
      theme="sustainability-green"
      title="Sistemas de Gestión Ambiental ISO 14001:2015"
      heroImage={heroImage}
      subtitle="Requisitos e Implementación"
      icon={<Leaf className="w-12 h-12" />}
      duration="80 horas"
      description="Curso completo sobre requisitos e implementación de sistemas de gestión ambiental según ISO 14001:2015. Aprende a diseñar, implementar y mantener un sistema que permita a tu organización mejorar su desempeño ambiental, cumplir con obligaciones legales y demostrar su compromiso con la protección del medio ambiente."
      objectives={[
        "Interpretar los requisitos de ISO 14001:2015",
        "Identificar aspectos ambientales y evaluar impactos",
        "Determinar y gestionar obligaciones legales ambientales",
        "Establecer objetivos ambientales medibles",
        "Implementar programas de gestión ambiental",
        "Desarrollar planes de emergencia ambiental",
        "Preparar la organización para certificación ISO 14001"
      ]}
      program={[
        "Introducción a la gestión ambiental empresarial",
        "Marco normativo ambiental internacional",
        "Estructura y requisitos de ISO 14001:2015",
        "Contexto organizacional y ciclo de vida",
        "Identificación de aspectos ambientales",
        "Evaluación de impactos ambientales",
        "Requisitos legales y otros requisitos ambientales",
        "Política y objetivos ambientales",
        "Roles y responsabilidades ambientales",
        "Competencia y concienciación ambiental",
        "Comunicación ambiental interna y externa",
        "Control operacional de aspectos significativos",
        "Preparación y respuesta ante emergencias ambientales",
        "Seguimiento, medición y análisis ambiental",
        "Evaluación del cumplimiento legal",
        "Mejora continua del desempeño ambiental"
      ]}
      targetAudience="Responsables ambientales, gerentes de sostenibilidad, consultores ambientales, auditores, ingenieros ambientales y profesionales involucrados en la gestión de aspectos ambientales de sus organizaciones."
      requirements="No se requieren conocimientos previos específicos, aunque es útil tener experiencia en gestión empresarial o conocimientos básicos de medio ambiente."
      certification="Certificado de Especialista en Sistemas de Gestión Ambiental ISO 14001:2015 que acredita tu competencia en diseño e implementación de sistemas de gestión ambiental."
    />
  );
};

export default GestionAmbientalISO14001;
