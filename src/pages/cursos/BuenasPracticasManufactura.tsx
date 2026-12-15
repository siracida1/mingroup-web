import { CourseDetailPage } from "@/components/CourseDetailPage";
import { CheckCircle2 } from "lucide-react";
import heroImage from "@/assets/curso-bpm.png";

const BuenasPracticasManufactura = () => {
  return (
    <CourseDetailPage
      theme="food-safety-orange"
      title="Buenas Prácticas de Manufactura (BPM)"
      heroImage={heroImage}
      subtitle="Implementación estratégica con enfoque peligro-riesgo: la antesala al HACCP"
      icon={<CheckCircle2 className="w-12 h-12" />}
      duration="40 horas"
      description="Curso taller práctico que te permite implementar las Buenas Prácticas de Manufactura en tu trabajo de forma ágil, con enfoque en análisis de peligros y riesgos. Preparación efectiva para avanzar hacia el HACCP. Incluye herramientas pedagógicas para transmitir conocimientos a tu equipo y alcanzar su máximo potencial."
      objectives={[
        "Implementar BPM obligatorias en la elaboración de alimentos con herramientas prácticas",
        "Desarrollar estrategias para capacitar efectivamente al personal en BPM",
        "Construir una cultura de inocuidad alimentaria en tu organización",
        "Analizar lugares de trabajo con enfoque peligro-riesgo",
        "Prepararse para implementar el sistema HACCP",
        "Implementar POES (Procedimientos Operativos Estandarizados de Saneamiento) de forma práctica",
        "Gestionar programas MIP (Manejo Integrado de Plagas) efectivamente",
        "Confeccionar y completar registros de BPM para mejora continua"
      ]}
      program={[
        "Presentación e introducción a las BPM",
        "Importancia y obligatoriedad de las BPM en la industria alimentaria",
        "Análisis de peligros y enfoque de riesgos en manufactura",
        "Implementación de BPM en cada etapa de elaboración",
        "Procedimientos Operativos Estandarizados de Saneamiento (POES)",
        "Manejo Integrado de Plagas (MIP)",
        "Cultura de inocuidad alimentaria",
        "Liderazgo y capacitación del personal manipulador",
        "Herramientas pedagógicas para transmisión efectiva",
        "Preparación para el sistema HACCP",
        "Medición de resultados y gestión de registros",
        "Ejercicios prácticos y análisis de casos reales",
        "Detección de desviaciones y plan de mejora continua",
        "Cuaderno de desafíos aplicados a tu lugar de trabajo"
      ]}
      targetAudience="Profesionales de la industria alimentaria, responsables de pymes, directores técnicos, jefes de planta, líderes de líneas de producción, chefs a cargo de cocinas, recién graduados en estudios universitarios o ciclos formativos que quieran especializarse en la implementación de BPM."
      requirements="Experiencia básica en la industria alimentaria o conocimientos de procesos de elaboración de alimentos."
      certification="Certificado de Buenas Prácticas de Manufactura que acredita tu competencia para implementar BPM con enfoque peligro-riesgo en establecimientos de elaboración de alimentos."
    />
  );
};

export default BuenasPracticasManufactura;
