import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import iso45001 from "@/assets/iso-45001-2.png";

const ISO45001 = () => {
  return (
    <ConsultingServicePage
      theme="health-gray"
      title="Sistemas de Gestión de Seguridad y Salud en el Trabajo"
      subtitle="Proteja a su personal y mejore la seguridad laboral"
      norm="ISO 45001:2018"
      heroImage={iso45001}
      youtubeVideoId="A3lrzIy-Q1s"
      description="La norma ISO 45001 especifica los requisitos para un sistema de gestión de la seguridad y salud en el trabajo (SST). Permite a una organización mejorar de forma proactiva su desempeño en SST mediante la prevención de lesiones y deterioro de la salud relacionados con el trabajo."
      benefits={[
        "Reducción de accidentes laborales y enfermedades profesionales",
        "Mejora del clima laboral y la satisfacción de los empleados",
        "Cumplimiento de la legislación en materia de prevención",
        "Reducción de costos asociados a bajas y siniestralidad",
        "Mejora de la imagen corporativa y responsabilidad social",
        "Mayor productividad y eficiencia operacional",
        "Prevención de sanciones y responsabilidades legales"
      ]}
      services={[
        "Evaluación inicial de riesgos laborales",
        "Diseño del Sistema de Gestión de SST",
        "Identificación de peligros y evaluación de riesgos",
        "Desarrollo de procedimientos de seguridad",
        "Formación en prevención de riesgos laborales",
        "Auditorías de seguridad y salud laboral",
        "Preparación para certificación ISO 45001"
      ]}
    />
  );
};

export default ISO45001;
