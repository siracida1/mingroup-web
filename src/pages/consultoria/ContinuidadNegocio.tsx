import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import continuidadNegocio from "@/assets/continuidad-negocio.png";

const ContinuidadNegocio = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Plan de Continuidad de Negocio y Gestión de la Resiliencia"
      subtitle="Preparación y recuperación ante eventos disruptivos"
      heroImage={continuidadNegocio}
      description="Las organizaciones deben prepararse para afrontar eventos disruptivos que impacten negativamente sus objetivos, poniendo en riesgo su continuidad. Un plan de continuidad y resiliencia es diferenciador para superar crisis externas de alto impacto, incrementando el valor organizacional al mejorar la resistencia. El 84% de empresas con planes de continuidad recuperaron su productividad total tras eventos disruptivos (Disaster Recovery Journal)."
      benefits={[
        "Reducción y atenuación del impacto negativo de eventos externos",
        "Identificación de nuevas oportunidades de negocio durante crisis",
        "Mejora de la solidez y resistencia organizacional",
        "Evidencia ante terceros de capacidad de control de situaciones",
        "Garantía de productos y servicios mínimos durante eventos disruptivos",
        "Herramienta preventiva aplicable a múltiples escenarios",
        "Ventajas competitivas transmitiendo seguridad y confianza"
      ]}
      services={[
        "Análisis del contexto organizacional para aplicación eficiente",
        "Comunicación con grupos de interés sobre eventos y compromisos",
        "Evaluación de capacidad de impacto de eventos disruptivos",
        "Planificación de acciones de control, contingencia y recuperación",
        "Diseño de respuestas específicas por grupo de interés",
        "Monitorización y actualización permanente del plan",
        "Seguimiento de actividades y tiempos de normalización",
        "Implementación para organizaciones de cualquier tamaño y sector"
      ]}
    />
  );
};

export default ContinuidadNegocio;
