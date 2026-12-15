import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import heroPriv from "@/assets/gestion-cumplimiento.png";

const ISO27701 = () => {
  return (
    <ConsultingServicePage
      heroImage={heroPriv}
      theme="cybersecurity-purple"
      title="ISO/IEC 27701 - Gestión de Información de Privacidad"
      subtitle="Extensión de ISO 27001 para protección de datos"
      norm="ISO/IEC 27001 Extensión ISO/IEC 27701"
      description="La certificación ISO 27701 como extensión de ISO 27001 permite evidenciar un cumplimiento efectivo de las normativas de protección de datos, consolidando la confianza de los clientes, protegiendo la reputación organizacional y protegiéndose contra responsabilidad legal y sanciones derivadas del incumplimiento de normativas de privacidad."
      benefits={[
        "Cumplimiento efectivo de normativas de protección de datos",
        "Reducción de riesgos de privacidad",
        "Protección contra sanciones legales",
        "Consolidación de confianza de clientes",
        "Gestión adecuada de datos personales",
        "Protección de reputación organizacional",
        "Evidencia de gestión proactiva ante autoridades"
      ]}
      services={[
        "Evaluación de Impacto en la Privacidad",
        "Registro de Actividades de Tratamiento de datos",
        "Nombramiento de Delegado de Protección de Datos",
        "Desarrollo de textos informativos",
        "Mecanismos para ejercicio de derechos de afectados",
        "Contratos de confidencialidad y tratamiento de datos",
        "Gestión de incidencias y brechas de seguridad"
      ]}
    />
  );
};

export default ISO27701;
