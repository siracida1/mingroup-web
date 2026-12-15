import { CourseDetailPage } from "@/components/CourseDetailPage";
import { ShieldX } from "lucide-react";
import heroImage from "@/assets/curso-experto-antisoborno-iso-37001.png";

const ExpertoAntisobornoISO37001 = () => {
  return (
    <CourseDetailPage
      theme="risk-compliance-red"
      title="Experto Internacional en Sistemas de Gestión Anti-Soborno"
      heroImage={heroImage}
      subtitle="ISO 37001:2016"
      icon={<ShieldX className="w-12 h-12" />}
      duration="80 horas"
      description="Formación avanzada en diseño e implementación de sistemas de gestión antisoborno según ISO 37001:2016. Desarrolla competencias para prevenir, detectar y responder al soborno y la corrupción, implementando controles efectivos, realizando due diligence de socios comerciales y fomentando una cultura de integridad corporativa."
      objectives={[
        "Dominar los requisitos de ISO 37001:2016",
        "Diseñar políticas y procedimientos antisoborno",
        "Realizar evaluaciones de riesgos de corrupción",
        "Implementar controles antisoborno efectivos",
        "Ejecutar due diligence de terceros",
        "Gestionar conflictos de interés y obsequios",
        "Establecer canales de denuncia eficaces"
      ]}
      program={[
        "Marco internacional anticorrupción (FCPA, UK Bribery Act)",
        "Convenciones internacionales contra la corrupción",
        "Requisitos completos de ISO 37001:2016",
        "Función de cumplimiento antisoborno",
        "Evaluación de riesgos de soborno",
        "Políticas y procedimientos antisoborno",
        "Due diligence de socios comerciales",
        "Controles financieros antisoborno",
        "Gestión de obsequios, hospitalidad y donaciones",
        "Gestión de conflictos de interés",
        "Controles de contratación y adquisiciones",
        "Canales de denuncia y protección de denunciantes",
        "Investigación de incidentes de soborno",
        "Formación y concienciación antisoborno",
        "Monitoreo y mejora del sistema",
        "Preparación para certificación",
        "Casos prácticos y dilemas éticos"
      ]}
      targetAudience="Oficiales de cumplimiento, responsables de ética corporativa, auditores internos, gerentes legales, directivos y consultores especializados en prevención de corrupción."
      requirements="Experiencia en áreas de cumplimiento, legal o auditoría. Conocimientos de sistemas de gestión son recomendables."
      certification="Certificado de Experto Internacional en Sistemas de Gestión Anti-Soborno ISO 37001 que acredita tu especialización en prevención de corrupción."
    />
  );
};

export default ExpertoAntisobornoISO37001;
