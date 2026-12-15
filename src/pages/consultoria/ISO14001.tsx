import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import iso14001 from "@/assets/iso-14001-2.png";

const ISO14001 = () => {
  return (
    <ConsultingServicePage
      theme="sustainability-green"
      title="Sistemas de Gestión Medioambiental ISO 14001"
      subtitle="Compromiso con el medio ambiente y la sostenibilidad"
      norm="ISO 14001:2015"
      heroImage={iso14001}
      youtubeVideoId="A3lrzIy-Q1s"
      description="La norma ISO 14001 establece los requisitos para un sistema de gestión ambiental efectivo. Ayuda a las organizaciones a mejorar su desempeño ambiental mediante un uso más eficiente de los recursos y la reducción de residuos, ganando una ventaja competitiva y la confianza de las partes interesadas."
      benefits={[
        "Reducción del impacto ambiental de las actividades",
        "Cumplimiento de la legislación ambiental aplicable",
        "Mejora de la eficiencia en el uso de recursos",
        "Reducción de costos operativos y de gestión de residuos",
        "Mejora de la imagen corporativa y reputación",
        "Acceso a mercados con requisitos ambientales",
        "Prevención de la contaminación y protección del entorno"
      ]}
      services={[
        "Evaluación ambiental inicial y aspectos ambientales",
        "Diseño e implementación del Sistema de Gestión Ambiental",
        "Identificación y evaluación de requisitos legales",
        "Formación en gestión ambiental",
        "Auditorías ambientales internas",
        "Preparación para la certificación ISO 14001",
        "Seguimiento y mejora continua del desempeño ambiental"
      ]}
    />
  );
};

export default ISO14001;
