import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import iso22000 from "@/assets/iso-22000-2.png";

const ISO22000 = () => {
  return (
    <ConsultingServicePage
      theme="food-safety-orange"
      title="Sistemas de Gestión de Seguridad Alimentaria"
      subtitle="Garantice la inocuidad de sus productos alimentarios"
      norm="ISO 22000:2018"
      heroImage={iso22000}
      youtubeVideoId="A3lrzIy-Q1s"
      description="La norma ISO 22000 especifica los requisitos para un sistema de gestión de seguridad alimentaria en la cadena alimentaria. Combina elementos clave reconocidos generalmente como esenciales para garantizar la seguridad de los alimentos hasta el punto de consumo final."
      benefits={[
        "Garantía de la inocuidad de los alimentos",
        "Cumplimiento de requisitos legales alimentarios",
        "Mejora de la confianza del consumidor",
        "Reducción de riesgos de contaminación",
        "Acceso a mercados internacionales",
        "Optimización de procesos en la cadena alimentaria",
        "Integración con otros sistemas de gestión"
      ]}
      services={[
        "Análisis de peligros y puntos críticos de control (APPCC/HACCP)",
        "Implementación de sistemas de trazabilidad",
        "Diseño del Sistema de Gestión de Seguridad Alimentaria",
        "Validación de medidas de control",
        "Formación en seguridad alimentaria",
        "Auditorías de seguridad alimentaria",
        "Preparación para certificación ISO 22000"
      ]}
    />
  );
};

export default ISO22000;
