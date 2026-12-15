import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import securityAudit from "@/assets/security-audit.png";

const ISO27001 = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Sistemas de Gestión de Seguridad de la Información"
      subtitle="Proteja la información crítica de su organización"
      norm="ISO/IEC 27001"
      heroImage={securityAudit}
      youtubeVideoId="A3lrzIy-Q1s"
      description="La norma ISO/IEC 27001 es el estándar internacional para la gestión de la seguridad de la información. Proporciona un marco para establecer, implementar, mantener y mejorar continuamente un sistema de gestión de seguridad de la información (SGSI)."
      benefits={[
        "Protección de la confidencialidad, integridad y disponibilidad de la información",
        "Reducción de riesgos de ciberseguridad",
        "Cumplimiento de requisitos legales (RGPD, LOPDGDD)",
        "Mejora de la confianza de clientes y socios",
        "Ventaja competitiva en licitaciones",
        "Gestión eficaz de incidentes de seguridad",
        "Protección de la reputación empresarial"
      ]}
      services={[
        "Análisis de riesgos de seguridad de la información",
        "Diseño e implementación del SGSI",
        "Definición de políticas y procedimientos de seguridad",
        "Evaluación de controles de seguridad",
        "Formación en concienciación de seguridad",
        "Auditorías de seguridad de la información",
        "Preparación para certificación ISO 27001"
      ]}
    />
  );
};

export default ISO27001;
