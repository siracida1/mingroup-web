import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import gestionRiesgos from "@/assets/gestion-riesgos.png";

const ISO31000 = () => {
  return (
    <ConsultingServicePage
      theme="risk-compliance-red"
      title="Gestión de Riesgos"
      subtitle="Identifique, evalúe y gestione los riesgos empresariales"
      norm="ISO 31000"
      heroImage={gestionRiesgos}
      description="La norma ISO 31000 proporciona directrices sobre la gestión de riesgos que enfrentan las organizaciones. Puede aplicarse a cualquier tipo de riesgo y ofrece principios, un marco de referencia y un proceso para gestionar riesgos de manera efectiva, mejorando la toma de decisiones y la resiliencia organizacional."
      benefits={[
        "Mejor toma de decisiones estratégicas",
        "Identificación efectiva de oportunidades y amenazas",
        "Asignación y uso eficaz de recursos",
        "Mejora de la resiliencia organizacional",
        "Mayor confianza de partes interesadas",
        "Cumplimiento de requisitos legales",
        "Mejora del gobierno corporativo"
      ]}
      services={[
        "Diseño de marco de gestión de riesgos",
        "Identificación y análisis de riesgos",
        "Evaluación y valoración de riesgos",
        "Desarrollo de planes de tratamiento",
        "Formación en gestión de riesgos",
        "Auditorías del sistema de gestión",
        "Integración con otros sistemas"
      ]}
    />
  );
};

export default ISO31000;
