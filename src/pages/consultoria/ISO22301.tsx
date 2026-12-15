import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import continuidadNegocio from "@/assets/continuidad-negocio.png";

const ISO22301 = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Sistema de Gestión de Continuidad de Negocio"
      subtitle="Prepárese para afrontar eventos disruptivos"
      norm="ISO 22301"
      heroImage={continuidadNegocio}
      description="La norma ISO 22301 proporciona a las organizaciones un marco que asegura la continuidad de operaciones durante circunstancias difíciles e inesperadas, protegiendo a los empleados, manteniendo la reputación y proporcionando la capacidad de continuar trabajando y comercializando. La Gestión de Planes de Continuidad de Negocio permite prepararse mejor ante eventos de alto impacto."
      benefits={[
        "Protección de objetivos estratégicos",
        "Creación de ventaja competitiva",
        "Protección y mejora de reputación",
        "Contribución a resiliencia organizacional",
        "Reducción de exposición legal y financiera",
        "Reducción de costes de interrupciones",
        "Mejora de capacidad de respuesta ante crisis"
      ]}
      services={[
        "Análisis de riesgos e impacto de interrupciones",
        "Identificación de procesos críticos",
        "Definición de tiempos objetivos de recuperación",
        "Elaboración de procedimientos de recuperación",
        "Realización de simulacros y pruebas",
        "Establecimiento de sistemas redundantes",
        "Planes de continuidad y contingencia"
      ]}
    />
  );
};

export default ISO22301;
