import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import hero from "@/assets/food-safety.png";

const HACCP = () => {
  return (
    <ConsultingServicePage
      theme="food-safety-orange"
      title="Sistema HACCP / APPCC"
      subtitle="Controle los peligros de su producción de alimentos y garantice la inocuidad"
      norm="HACCP (APPCC)"
      heroImage={hero}
      description="El sistema de Análisis de Peligros y Puntos Críticos de Control (HACCP o APPCC) es un enfoque preventivo y sistemático para identificar, evaluar y controlar los peligros biológicos, químicos y físicos que afectan a la inocuidad de los alimentos. Es la base de la mayoría de los programas y certificaciones de seguridad alimentaria."
      benefits={[
        "Prevención de peligros en lugar de detección al final del proceso",
        "Cumplimiento de la normativa de seguridad alimentaria aplicable",
        "Menos retiradas de producto, mermas y reclamaciones",
        "Base para certificaciones como ISO 22000 y FSSC 22000",
        "Confianza de clientes, distribuidores y autoridades",
        "Personal formado y procedimientos claros"
      ]}
      services={[
        "Diagnóstico de higiene y prerrequisitos (BPM)",
        "Análisis de peligros y determinación de puntos críticos de control",
        "Diseño del plan HACCP: límites críticos, vigilancia y acciones correctivas",
        "Procedimientos de verificación, validación y trazabilidad",
        "Formación de manipuladores y responsables",
        "Auditorías internas y preparación para auditorías externas"
      ]}
    />
  );
};

export default HACCP;
