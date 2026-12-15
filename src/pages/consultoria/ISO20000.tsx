import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import hero from "@/assets/desarrollo-medida.png";

const ISO20000 = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Sistemas de Gestión de Servicios de TI"
      subtitle="Entregue servicios tecnológicos fiables, medibles y alineados con el negocio"
      norm="ISO/IEC 20000-1"
      heroImage={hero}
      description="La norma ISO/IEC 20000-1 es el estándar internacional para establecer, implementar, mantener y mejorar un sistema de gestión de servicios de tecnologías de la información (SGSTI). Ayuda a que los servicios de TI se planifiquen, se entreguen y se mejoren con procesos definidos y orientados a las necesidades del cliente."
      benefits={[
        "Servicios de TI más estables y con niveles de servicio medibles",
        "Gestión ordenada de incidentes, problemas, cambios y capacidad",
        "Mayor satisfacción de clientes internos y externos",
        "Alineación de los servicios tecnológicos con los objetivos del negocio",
        "Ventaja competitiva en licitaciones y contratos de servicios",
        "Base compatible con ISO/IEC 27001 y ISO 9001"
      ]}
      services={[
        "Diagnóstico de madurez de la gestión de servicios TI",
        "Diseño del catálogo de servicios y acuerdos de nivel de servicio (SLA)",
        "Implantación de procesos de incidentes, cambios, problemas y configuración",
        "Definición de indicadores y cuadro de mando de servicio",
        "Formación del equipo y auditoría interna",
        "Preparación para la certificación ISO/IEC 20000-1"
      ]}
    />
  );
};

export default ISO20000;
