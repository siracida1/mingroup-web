import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import gestionCumplimiento from "@/assets/gestion-cumplimiento.png";

const ISO37301 = () => {
  return (
    <ConsultingServicePage
      theme="risk-compliance-red"
      title="Sistemas de Gestión del Cumplimiento"
      subtitle="Cultura de integridad y cumplimiento organizacional"
      norm="ISO 37301:2021"
      heroImage={gestionCumplimiento}
      description="La Norma ISO 37301:2021 define los requisitos estructurales mínimos que debe tener un programa/sistema de compliance para ser conforme con la normativa internacional y establecer un nivel razonable de aseguramiento en materia de cumplimiento. Los programas de compliance se han revelado como una necesidad para organizaciones públicas y privadas que necesitan demostrar mecanismos internos eficaces para prevenir y reaccionar ante posibles incumplimientos."
      benefits={[
        "Protección y mejora de reputación y credibilidad",
        "Reducción de riesgos legales",
        "Demostración de compromiso con el cumplimiento",
        "Aumento de confianza de terceros",
        "Minimización de riesgos de incumplimientos",
        "Mejora en toma de decisiones estratégicas",
        "Cumplimiento de requisitos de licitación",
        "Mejora de oportunidades de negocio"
      ]}
      services={[
        "Análisis y evaluación de obligaciones de cumplimiento",
        "Identificación y análisis de contexto organizacional",
        "Identificación y evaluación de riesgos de cumplimiento",
        "Desarrollo de Código Ético",
        "Establecimiento de canales de denuncia y consulta",
        "Formación en cultura de cumplimiento",
        "Auditoría interna del programa de compliance"
      ]}
    />
  );
};

export default ISO37301;
