import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import inteligenciaArtificial from "@/assets/inteligencia-artificial.png";

const ISO42001 = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Sistemas de Gestión de Inteligencia Artificial"
      subtitle="Gestión responsable y ética de la IA"
      norm="ISO/IEC 42001:2023"
      heroImage={inteligenciaArtificial}
      description="La norma ISO/IEC 42001 define los mecanismos, controles y medidas necesarios para que las organizaciones puedan mantener los riesgos derivados del uso de la Inteligencia Artificial dentro de márgenes asumibles. Basa su funcionamiento en la gestión de riesgos asociados a la utilización de IA, permitiendo la adaptación a las características de cualquier tipo de organización."
      benefits={[
        "Reducción de probabilidad de materialización de amenazas IA",
        "Uso ético y responsable de la Inteligencia Artificial",
        "Transparencia y trazabilidad en sistemas de IA",
        "Minimización de impacto de incidencias",
        "Protección contra pérdidas financieras",
        "Prevención de daños de imagen",
        "Gestión efectiva de riesgos de IA"
      ]}
      services={[
        "Evaluación de riesgos e impacto de IA",
        "Desarrollo de política de IA",
        "Establecimiento de gobernanza y responsabilidades",
        "Capacitación en uso ético de IA",
        "Implementación de transparencia y trazabilidad",
        "Monitoreo y mejora continua de sistemas IA",
        "Auditorías de sistemas de gestión de IA"
      ]}
    />
  );
};

export default ISO42001;
