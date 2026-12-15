import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import hero from "@/assets/formacion-profesional.png";

const ISO21001 = () => {
  return (
    <ConsultingServicePage
      theme="quality-blue"
      title="Sistemas de Gestión para Organizaciones Educativas"
      subtitle="Mejore la experiencia de estudiantes y de toda la comunidad educativa"
      norm="ISO 21001"
      heroImage={hero}
      description="La norma ISO 21001 define los requisitos de un sistema de gestión para organizaciones educativas: colegios, universidades, centros de formación y academias. Se centra en las necesidades de los estudiantes y otros beneficiarios, y en la mejora continua de los procesos de enseñanza y aprendizaje."
      benefits={[
        "Mayor foco en las necesidades de estudiantes y beneficiarios",
        "Procesos académicos y administrativos ordenados y medibles",
        "Mejora continua de la calidad de la enseñanza",
        "Credibilidad y diferenciación frente a otras instituciones",
        "Mayor satisfacción de alumnos, familias y docentes",
        "Integración con ISO 9001"
      ]}
      services={[
        "Diagnóstico de la organización educativa y de sus partes interesadas",
        "Diseño e implantación del sistema de gestión ISO 21001",
        "Definición de indicadores de aprendizaje y satisfacción",
        "Documentación de procesos académicos y de apoyo",
        "Formación de directivos y docentes, y auditoría interna",
        "Preparación para la certificación"
      ]}
    />
  );
};

export default ISO21001;
