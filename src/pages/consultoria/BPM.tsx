import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import buenasPracticas from "@/assets/buenas-practicas-manufactura.png";

const BPM = () => {
  return (
    <ConsultingServicePage
      theme="food-safety-orange"
      title="Buenas Prácticas de Manufactura (BPM)"
      subtitle="Garantiza la producción de alimentos seguros"
      heroImage={buenasPracticas}
      description="Las Buenas Prácticas de Manufactura (BPM) son principios básicos cuyo objetivo es garantizar que los productos se fabriquen en condiciones sanitarias adecuadas y se disminuyan los riesgos inherentes en la producción y distribución. Son directrices desarrolladas por el Codex Alimentarius para proteger al cliente y asegurar condiciones favorables para la producción de alimentos seguros."
      benefits={[
        "Mejora de los sistemas de calidad de la empresa",
        "Conformidad con requisitos legales nacionales e internacionales",
        "Mejora del proceso de producción",
        "Reducción de tiempos de ejecución",
        "Personal capacitado y consciente",
        "Mejora de la comunicación interna",
        "Monitorización y trazabilidad de procesos",
        "Mayor alineación entre negocio y sistemas"
      ]}
      services={[
        "Mejora de infraestructura e instalaciones",
        "Desarrollo de planes de saneamiento básico",
        "Sistemas de trazabilidad y retiro de producto",
        "Plan de capacitación para el personal",
        "Analíticas de agua potable",
        "Monitoreo microbiológico de ambiente",
        "Documentación de planes y programas de higiene"
      ]}
    />
  );
};

export default BPM;
