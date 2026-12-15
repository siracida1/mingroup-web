import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Car } from "lucide-react";
import heroImage from "@/assets/curso-auditor-iso-39001.png";

const AuditorInternoISO39001 = () => {
  return (
    <CourseDetailPage
      theme="risk-compliance-red"
      title="Auditor Interno ISO 39001:2013"
      heroImage={heroImage}
      subtitle="Sistemas de Gestión de Seguridad Vial"
      icon={<Car className="w-12 h-12" />}
      duration="40 horas"
      description="Capacitación especializada en auditorías de sistemas de gestión de seguridad vial según ISO 39001:2013. Desarrolla competencias para evaluar la gestión de riesgos viales, verificar planes de seguridad vial y auditar el desempeño en seguridad vial de organizaciones con flotas de vehículos o impacto en la movilidad."
      objectives={[
        "Comprender los requisitos de ISO 39001:2013",
        "Identificar factores de riesgo vial",
        "Planificar auditorías de seguridad vial",
        "Evaluar planes de seguridad vial",
        "Auditar gestión de flotas vehiculares",
        "Verificar controles de seguridad vial",
        "Evaluar indicadores de desempeño vial"
      ]}
      program={[
        "Introducción a la seguridad vial y movilidad",
        "Factores de riesgo en tráfico y transporte",
        "Marco normativo de seguridad vial",
        "Requisitos de ISO 39001:2013 en detalle",
        "Política y objetivos de seguridad vial",
        "Identificación de factores de riesgo vial",
        "Evaluación del desempeño en seguridad vial",
        "Planificación de la seguridad vial",
        "Gestión de flotas y conductores",
        "Auditoría de vehículos seguros y apropiados",
        "Evaluación de viajes seguros",
        "Planificación y respuesta ante emergencias viales",
        "Investigación de accidentes de tráfico",
        "Principios de auditoría según ISO 19011",
        "Técnicas de auditoría de seguridad vial",
        "Casos prácticos en organizaciones"
      ]}
      targetAudience="Responsables de flotas vehiculares, gestores de transporte, coordinadores de seguridad vial, auditores de sistemas de gestión y profesionales de organizaciones con impacto en seguridad vial."
      requirements="Conocimientos básicos de gestión de flotas o transporte. Familiaridad con sistemas de gestión es recomendable."
      certification="Certificado de Auditor Interno ISO 39001:2013 que valida tu capacidad para realizar auditorías de sistemas de gestión de seguridad vial."
    />
  );
};

export default AuditorInternoISO39001;
