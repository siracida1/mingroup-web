import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import seguridadVial from "@/assets/seguridad-vial.png";

const ISO39001 = () => {
  return (
    <ConsultingServicePage
      theme="risk-compliance-red"
      title="Sistemas de Gestión de Seguridad Vial"
      subtitle="Reducción de accidentes y mejora de la seguridad vial"
      norm="ISO 39001"
      heroImage={seguridadVial}
      description="La Norma ISO 39001 establece los requisitos para implementar y certificar un Sistema de Gestión de la Seguridad Vial, con el propósito de reducir los riesgos de accidentes viales y controlar los índices de mortalidad y lesiones graves relacionadas con los accidentes de tráfico."
      benefits={[
        "Reducción de costes relacionados con siniestralidad vial",
        "Optimización de la eficiencia en costes de transporte",
        "Disminución de incidentes y accidentes en carretera",
        "Evidenciar compromiso con la seguridad vial",
        "Reducción de primas de seguros",
        "Mejora de la imagen corporativa",
        "Cumplimiento de requisitos legales de tráfico"
      ]}
      services={[
        "Desarrollo de política de seguridad vial",
        "Definición de objetivos de seguridad vial",
        "Planes de acción considerando requisitos legales",
        "Indicadores de desempeño de seguridad vial",
        "Identificación de necesidades de partes interesadas",
        "Evaluación de factores de desempeño vial",
        "Investigación de accidentes e incidentes viales"
      ]}
    />
  );
};

export default ISO39001;
