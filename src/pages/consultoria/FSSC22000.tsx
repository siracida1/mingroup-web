import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import foodSafety from "@/assets/food-safety.png";

const FSSC22000 = () => {
  return (
    <ConsultingServicePage
      theme="food-safety-orange"
      title="Certificación FSSC 22000"
      subtitle="Sistema de certificación reconocido internacionalmente para la seguridad alimentaria"
      norm="FSSC 22000"
      heroImage={foodSafety}
      description="FSSC 22000 (Food Safety System Certification) es un esquema de certificación completo para Sistemas de Gestión de Seguridad Alimentaria, alineado con el enfoque ISO y reconocido por la Global Food Safety Initiative (GFSI). Combina ISO 22000 con requisitos técnicos específicos del sector y requisitos adicionales de FSSC."
      benefits={[
        "Reconocimiento global por GFSI",
        "Acceso a mercados internacionales",
        "Mejora de la confianza del consumidor",
        "Cumplimiento de requisitos de retailers globales",
        "Reducción de auditorías múltiples",
        "Integración con otros sistemas ISO",
        "Mejora continua de la seguridad alimentaria"
      ]}
      services={[
        "Implementación de esquema FSSC 22000",
        "Gap analysis y evaluación inicial",
        "Desarrollo de programas de prerrequisitos (PRP)",
        "Implementación de sistemas HACCP",
        "Auditorías internas FSSC 22000",
        "Preparación para certificación",
        "Formación especializada en FSSC 22000"
      ]}
    />
  );
};

export default FSSC22000;
