import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import heroNom from "@/assets/buenas-practicas-manufactura.png";

const NOM251 = () => {
  return (
    <ConsultingServicePage
      heroImage={heroNom}
      theme="food-safety-orange"
      title="NOM 251 (México)"
      subtitle="Prácticas de higiene para el proceso de alimentos"
      norm="NOM-251-SSA1-2009"
      description="La Norma Oficial Mexicana NOM-251-SSA1-2009 establece los requisitos mínimos de buenas prácticas de higiene que deben observarse en la elaboración de alimentos, bebidas o suplementos alimenticios y sus materias primas, con el fin de evitar su contaminación a lo largo de su proceso."
      benefits={[
        "Aplicable a toda la cadena de suministro alimentario",
        "Mejora de la comunicación en la cadena de suministro",
        "Integración de Sistemas de Gestión de Calidad y Seguridad Alimentaria",
        "Mejora de transparencia y seguridad alimentaria",
        "Aumento de confianza de los consumidores",
        "Sistema de producción seguro e inocuo",
        "Mejora de comercialización de productos mexicanos"
      ]}
      services={[
        "Implementación de prácticas de higiene",
        "Diseño de instalaciones y áreas conforme a norma",
        "Control de operaciones y materias primas",
        "Buenas prácticas de salud e higiene del personal",
        "Control de transporte y manipulación de alimentos",
        "Capacitación de trabajadores",
        "Sistemas de documentación y registros"
      ]}
    />
  );
};

export default NOM251;
