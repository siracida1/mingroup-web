import { CourseDetailPage } from "@/components/CourseDetailPage";
import { BatteryCharging } from "lucide-react";
import heroImage from "@/assets/curso-auditor-iso-50001.png";

const AuditorInternoISO50001 = () => {
  return (
    <CourseDetailPage
      theme="sustainability-green"
      title="Auditor Interno ISO 50001:2018"
      heroImage={heroImage}
      subtitle="Sistemas de Gestión de la Energía"
      icon={<BatteryCharging className="w-12 h-12" />}
      duration="40 horas"
      description="Capacitación especializada en auditorías internas de sistemas de gestión de la energía según ISO 50001:2018. Desarrolla competencias para evaluar la efectividad de las revisiones energéticas, verificar indicadores de desempeño energético y auditar planes de acción de eficiencia energética en organizaciones."
      objectives={[
        "Dominar los requisitos de ISO 50001:2018",
        "Planificar auditorías de gestión energética",
        "Evaluar revisiones energéticas y líneas base",
        "Verificar indicadores de desempeño energético",
        "Auditar planes de acción energética",
        "Evaluar sistemas de medición y monitoreo",
        "Identificar oportunidades de mejora energética"
      ]}
      program={[
        "Fundamentos de gestión de la energía",
        "Requisitos de ISO 50001:2018 en detalle",
        "Principios de auditoría según ISO 19011",
        "Planificación de auditorías energéticas",
        "Auditoría de revisión energética",
        "Evaluación de usos significativos de energía",
        "Verificación de líneas base energéticas",
        "Auditoría de indicadores de desempeño",
        "Evaluación de objetivos y planes de acción",
        "Auditoría de competencia energética",
        "Verificación de sistemas de medición",
        "Evaluación de control operacional energético",
        "Auditoría de adquisiciones relacionadas con energía",
        "Técnicas específicas de auditoría energética",
        "Casos prácticos en instalaciones industriales"
      ]}
      targetAudience="Auditores de sistemas de gestión, ingenieros energéticos, responsables de eficiencia energética, consultores y profesionales involucrados en la gestión y auditoría de sistemas energéticos."
      requirements="Conocimiento de los requisitos de ISO 50001:2018. Experiencia en gestión energética o sistemas de gestión es recomendable."
      certification="Certificado de Auditor Interno ISO 50001:2018 que valida tu capacidad para realizar auditorías profesionales de sistemas de gestión de la energía."
    />
  );
};

export default AuditorInternoISO50001;
