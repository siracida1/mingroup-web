import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import hero from "@/assets/auditor.png";

const ISO13485 = () => {
  return (
    <ConsultingServicePage
      theme="health-gray"
      title="Sistemas de Gestión de la Calidad para Productos Sanitarios"
      subtitle="Cumpla los requisitos regulatorios del sector de dispositivos médicos"
      norm="ISO 13485"
      heroImage={hero}
      description="La norma ISO 13485 establece los requisitos de un sistema de gestión de la calidad para organizaciones que diseñan, fabrican, distribuyen o dan servicio a productos sanitarios. Es la base habitual para demostrar la capacidad de suministrar dispositivos médicos seguros y conformes con los requisitos regulatorios aplicables."
      benefits={[
        "Base sólida para cumplir requisitos regulatorios de productos sanitarios",
        "Mayor control de riesgos durante todo el ciclo de vida del producto",
        "Trazabilidad y documentación preparadas para auditorías",
        "Acceso a mercados y clientes que exigen la certificación",
        "Reducción de no conformidades y reclamaciones",
        "Cultura de calidad y seguridad del paciente"
      ]}
      services={[
        "Análisis de brechas frente a ISO 13485 y requisitos regulatorios aplicables",
        "Diseño e implantación del sistema de gestión de la calidad",
        "Gestión de riesgos del producto y control de diseño y desarrollo",
        "Control de proveedores, trazabilidad y vigilancia posterior a la comercialización",
        "Auditorías internas y formación del personal",
        "Acompañamiento hasta la certificación"
      ]}
    />
  );
};

export default ISO13485;
