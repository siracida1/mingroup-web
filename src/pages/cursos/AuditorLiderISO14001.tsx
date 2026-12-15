import { CourseDetailPage } from "@/components/CourseDetailPage";
import { TreePine } from "lucide-react";
import heroImage from "@/assets/curso-auditor-iso-14001.png";

const AuditorLiderISO14001 = () => {
  return (
    <CourseDetailPage
      theme="sustainability-green"
      title="Auditor Líder ISO 14001:2015"
      heroImage={heroImage}
      subtitle="Sistemas de Gestión Ambiental"
      icon={<TreePine className="w-12 h-12" />}
      duration="40 horas"
      description="Formación avanzada para auditores líderes en sistemas de gestión ambiental ISO 14001:2015. Desarrolla competencias de liderazgo en equipos de auditoría, planificación de auditorías de tercera parte y técnicas avanzadas de evaluación ambiental, preparándote para realizar auditorías de certificación y vigilancia como auditor líder."
      objectives={[
        "Liderar equipos de auditoría ambiental",
        "Planificar auditorías de certificación ISO 14001",
        "Aplicar técnicas avanzadas de auditoría ambiental",
        "Evaluar aspectos ambientales complejos",
        "Gestionar conflictos en procesos de auditoría",
        "Dirigir reuniones de apertura y cierre",
        "Tomar decisiones de certificación fundamentadas"
      ]}
      program={[
        "Rol y responsabilidades del auditor líder",
        "Competencias del auditor líder según ISO 19011",
        "Planificación de auditorías de certificación",
        "Formación y gestión de equipos de auditoría",
        "Técnicas avanzadas de auditoría ambiental",
        "Evaluación de aspectos ambientales significativos",
        "Auditoría de análisis de ciclo de vida",
        "Verificación de cumplimiento legal ambiental",
        "Evaluación de desempeño ambiental",
        "Gestión de situaciones difíciles en auditoría",
        "Toma de decisiones y juicio profesional",
        "Dirección de reuniones de certificación",
        "Elaboración de informes de certificación",
        "Ética y conducta profesional del auditor líder",
        "Simulaciones de auditorías de certificación"
      ]}
      targetAudience="Auditores internos con experiencia, consultores ambientales, responsables de sistemas de gestión que deseen desarrollarse como auditores líderes de certificación en ISO 14001."
      requirements="Experiencia previa como auditor interno de ISO 14001. Conocimientos avanzados de gestión ambiental y normativa aplicable."
      certification="Certificado de Auditor Líder ISO 14001:2015 que te habilita para liderar auditorías de certificación de sistemas de gestión ambiental."
    />
  );
};

export default AuditorLiderISO14001;
