import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import antisoborno from "@/assets/antisoborno-compliance-2.png";

const ISO37001 = () => {
  return (
    <ConsultingServicePage
      theme="risk-compliance-red"
      title="Sistemas de Gestión Antisoborno"
      subtitle="Prevención y detección de la corrupción empresarial"
      norm="ISO 37001:2025"
      heroImage={antisoborno}
      description="La norma ISO 37001 especifica los requisitos para establecer, implementar, mantener y mejorar un sistema de gestión antisoborno. Ayuda a las organizaciones a prevenir, detectar y responder al soborno, cumplir con leyes anticorrupción y proteger su reputación corporativa."
      benefits={[
        "Prevención de actos de corrupción y soborno",
        "Cumplimiento de legislación anticorrupción",
        "Protección de reputación corporativa",
        "Mejora de cultura ética organizacional",
        "Reducción de riesgos legales y financieros",
        "Ventaja competitiva en licitaciones",
        "Mayor confianza de inversores"
      ]}
      services={[
        "Evaluación de riesgos de soborno",
        "Diseño de políticas antisoborno",
        "Implementación del Sistema de Gestión Antisoborno",
        "Due diligence de socios comerciales",
        "Formación en prevención de corrupción",
        "Auditorías antisoborno",
        "Preparación para certificación"
      ]}
    />
  );
};

export default ISO37001;
