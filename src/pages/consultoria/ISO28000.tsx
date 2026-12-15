import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import cadenaSuministro from "@/assets/cadena-suministro.png";

const ISO28000 = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Gestión de la Seguridad en la Cadena de Suministro"
      subtitle="Asegure la integridad de su cadena de suministro"
      norm="ISO 28000"
      heroImage={cadenaSuministro}
      description="La norma ISO 28000 especifica los requisitos para un sistema de gestión de la seguridad en la cadena de suministro. Aplica a organizaciones de todos los tamaños y en cualquier etapa de la producción o cadena de suministro."
      benefits={[
        "Mejora de la seguridad en la cadena de suministro",
        "Reducción de riesgos de seguridad y pérdidas",
        "Cumplimiento de requisitos regulatorios",
        "Mejora de la eficiencia operacional",
        "Mayor confianza de clientes y socios",
        "Facilitación del comercio internacional",
        "Protección contra amenazas y vulnerabilidades"
      ]}
      services={[
        "Evaluación de riesgos en la cadena de suministro",
        "Diseño del Sistema de Gestión de Seguridad",
        "Implementación de controles de seguridad",
        "Verificación de proveedores y partners",
        "Formación en seguridad de la cadena de suministro",
        "Auditorías de seguridad",
        "Preparación para certificación ISO 28000"
      ]}
    />
  );
};

export default ISO28000;
