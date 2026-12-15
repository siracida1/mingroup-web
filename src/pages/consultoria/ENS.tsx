import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import hero from "@/assets/inteligencia-artificial.png";

const ENS = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Esquema Nacional de Seguridad (ENS)"
      subtitle="Cumpla el ENS si trabaja con el sector público español"
      norm="ENS · Real Decreto 311/2022"
      heroImage={hero}
      description="El Esquema Nacional de Seguridad, regulado por el Real Decreto 311/2022, establece los principios y requisitos de seguridad de la información que deben cumplir las administraciones públicas y las empresas que les prestan servicios o les suministran soluciones. Le acompañamos desde el análisis de categorización hasta la conformidad o certificación."
      benefits={[
        "Cumplimiento exigible para contratar con el sector público español",
        "Mejor protección de la información y de los servicios",
        "Medidas de seguridad proporcionales a la categoría del sistema",
        "Ventaja competitiva en licitaciones públicas",
        "Alineación con ISO/IEC 27001",
        "Gestión ordenada de incidentes y continuidad"
      ]}
      services={[
        "Categorización de sistemas y análisis de riesgos",
        "Declaración de aplicabilidad y selección de medidas de seguridad",
        "Elaboración de política de seguridad y documentación",
        "Implantación y evidencias de las medidas",
        "Auditoría de conformidad y plan de mejora",
        "Apoyo para obtener la certificación de conformidad"
      ]}
    />
  );
};

export default ENS;
