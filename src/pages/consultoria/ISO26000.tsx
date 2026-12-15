import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import hero from "@/assets/about-team.png";

const ISO26000 = () => {
  return (
    <ConsultingServicePage
      theme="sustainability-green"
      title="Responsabilidad Social Empresarial"
      subtitle="Integre prácticas responsables en la gestión de su organización"
      norm="ISO 26000"
      heroImage={hero}
      description="La ISO 26000 es una guía internacional de responsabilidad social. A diferencia de otras normas, no es certificable ni establece requisitos: ofrece orientación para que cualquier organización integre en su gestión aspectos como gobernanza, derechos humanos, prácticas laborales, medio ambiente, asuntos de consumidores y desarrollo de la comunidad."
      benefits={[
        "Relaciones más sólidas con empleados, clientes, comunidad y proveedores",
        "Mejora de la reputación y de la marca",
        "Identificación y reducción de riesgos sociales y ambientales",
        "Base para informes de sostenibilidad",
        "Cultura organizacional más ética y transparente",
        "Complemento natural de ISO 14001 e ISO 45001"
      ]}
      services={[
        "Diagnóstico de responsabilidad social frente a las siete materias fundamentales",
        "Diálogo y mapa de partes interesadas",
        "Plan de acción y política de responsabilidad social",
        "Indicadores y seguimiento de impacto",
        "Apoyo en memorias e informes de sostenibilidad",
        "Formación de directivos y equipos"
      ]}
    />
  );
};

export default ISO26000;
