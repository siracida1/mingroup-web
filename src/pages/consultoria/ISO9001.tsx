import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import calidad from "@/assets/calidad.png";

const ISO9001 = () => {
  return (
    <ConsultingServicePage
      theme="quality-blue"
      title="Sistemas de Gestión de la Calidad ISO 9001"
      subtitle="Excelencia en calidad para cumplir requisitos y satisfacer clientes"
      norm="ISO 9001:2015"
      heroImage={calidad}
      youtubeVideoId="A3lrzIy-Q1s"
      description="ISO 9001 describe los requisitos para establecer un sistema de gestión de la calidad orientado al cumplimiento de requisitos de clientes y partes interesadas. Ofrece herramientas que permiten definir políticas y objetivos, monitorear procesos, establecer características de productos y fomentar la mejora continua. Con más de un millón de organizaciones certificadas mundialmente, ISO 9001 es el estándar de gestión con mayor reconocimiento internacional."
      benefits={[
        "Mejor gestión de recursos internos (humanos, materiales y económicos)",
        "Consolidación de la cartera de clientes con servicios más eficientes",
        "Aumento del número de clientes nuevos por confianza y recomendación",
        "Eficiencia en procesos mediante sistematización y mejora continua",
        "Gestión de riesgos para controlar amenazas y potenciar oportunidades",
        "Mayor competitividad en mercados exigentes",
        "Mejora de imagen y credibilidad organizacional"
      ]}
      services={[
        "Diagnóstico inicial del contexto y análisis de brechas",
        "Diseño del sistema de gestión basado en enfoque a procesos",
        "Implementación de controles operacionales y gestión del cambio",
        "Capacitación y toma de conciencia del personal",
        "Gestión de riesgos y oportunidades transversal",
        "Auditorías internas y preparación para certificación",
        "Soporte en mejora continua y auditorías de seguimiento"
      ]}
    />
  );
};

export default ISO9001;
