import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Zap } from "lucide-react";
import heroImage from "@/assets/curso-energia-iso50001.png";

const SistemasGestionEnergiaISO50001 = () => {
  return (
    <CourseDetailPage
      theme="sustainability-green"
      title="Sistemas de Gestión de la Energía ISO 50001:2018"
      heroImage={heroImage}
      subtitle="Requisitos e Implementación"
      icon={<Zap className="w-12 h-12" />}
      duration="60 horas"
      description="Curso especializado en implementación de sistemas de gestión de la energía según ISO 50001:2018. Aprende a identificar usos significativos de energía, establecer líneas base, definir indicadores de desempeño energético y desarrollar planes de acción para mejorar continuamente la eficiencia energética de tu organización."
      objectives={[
        "Interpretar los requisitos de ISO 50001:2018",
        "Realizar revisiones energéticas efectivas",
        "Identificar usos significativos de energía (USE)",
        "Establecer líneas base e indicadores energéticos",
        "Desarrollar planes de acción energética",
        "Implementar sistemas de medición y monitoreo",
        "Preparar la certificación ISO 50001"
      ]}
      program={[
        "Introducción a la gestión de la energía",
        "Marco normativo y requisitos ISO 50001:2018",
        "Política y objetivos energéticos",
        "Revisión energética: metodología y herramientas",
        "Identificación de usos significativos de energía",
        "Variables que afectan el consumo energético",
        "Líneas base energéticas (LBEn)",
        "Indicadores de desempeño energético (IDEn)",
        "Objetivos, metas y planes de acción energética",
        "Diseño para eficiencia energética",
        "Adquisición de servicios y productos energéticos",
        "Sistemas de medición y monitoreo energético",
        "Control operacional de la energía",
        "Evaluación del desempeño energético",
        "Mejora continua del sistema de gestión",
        "Integración con ISO 9001 e ISO 14001"
      ]}
      targetAudience="Gerentes de energía, ingenieros de eficiencia energética, responsables de sostenibilidad, facility managers y profesionales involucrados en la gestión energética de instalaciones industriales o comerciales."
      requirements="Conocimientos básicos de ingeniería o gestión de instalaciones. Familiaridad con conceptos de energía es recomendable."
      certification="Certificado de Especialista en Sistemas de Gestión de la Energía ISO 50001:2018 que acredita tu capacidad para implementar sistemas de eficiencia energética."
    />
  );
};

export default SistemasGestionEnergiaISO50001;
