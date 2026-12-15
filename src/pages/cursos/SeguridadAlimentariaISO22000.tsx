import { CourseDetailPage } from "@/components/CourseDetailPage";
import { UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/curso-iso-22000.png";

const SeguridadAlimentariaISO22000 = () => {
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="bg-gradient-subtle rounded-lg p-6 mb-8 border border-border">
          <h3 className="text-xl font-semibold mb-3 text-foreground">Curso Relacionado</h3>
          <p className="text-muted-foreground mb-4">
            Complementa tu formación en seguridad alimentaria con nuestro curso de Buenas Prácticas de Manufactura (BPM)
          </p>
          <Link to="/cursos/buenas-practicas-manufactura">
            <Button variant="outline" className="w-full sm:w-auto">
              Ver Curso de BPM
            </Button>
          </Link>
        </div>
      </div>
      <CourseDetailPage
      theme="food-safety-orange"
      title="Auditor Interno ISO 22000:2018"
      heroImage={heroImage}
      subtitle="Sistemas de Gestión de Seguridad Alimentaria"
      icon={<UtensilsCrossed className="w-12 h-12" />}
      duration="80 horas"
      description="Formación especializada para formar auditores competentes en sistemas de gestión de seguridad alimentaria. Este curso te capacita para realizar auditorías internas según ISO 22000:2018, verificando la implementación efectiva de programas de prerrequisitos, HACCP y el cumplimiento de requisitos de inocuidad alimentaria en toda la cadena de suministro."
      objectives={[
        "Interpretar los requisitos de ISO 22000:2018 en profundidad",
        "Comprender la relación entre ISO 22000 y HACCP",
        "Planificar y ejecutar auditorías de seguridad alimentaria",
        "Evaluar programas de prerrequisitos (PPR y PPRO)",
        "Verificar el análisis de peligros y puntos críticos de control",
        "Auditar sistemas de trazabilidad alimentaria",
        "Identificar no conformidades en inocuidad alimentaria",
        "Elaborar informes de auditoría especializados"
      ]}
      program={[
        "Fundamentos de seguridad e inocuidad alimentaria",
        "Estructura de alto nivel y requisitos ISO 22000:2018",
        "Contexto de la organización en la industria alimentaria",
        "Liderazgo y cultura de seguridad alimentaria",
        "Planificación y gestión de riesgos alimentarios",
        "Programas de prerrequisitos (PPR)",
        "Análisis de peligros según metodología HACCP",
        "Determinación de puntos críticos de control (PCC)",
        "Programas de prerrequisitos operacionales (PPRO)",
        "Validación, verificación y mejora del sistema",
        "Trazabilidad y gestión de incidentes alimentarios",
        "Principios de auditoría según ISO 19011",
        "Técnicas específicas de auditoría alimentaria",
        "Ejercicios prácticos en industria alimentaria"
      ]}
      targetAudience="Profesionales de la industria alimentaria, responsables de calidad y seguridad alimentaria, técnicos de producción, auditores internos, consultores del sector alimentario y personal involucrado en sistemas de gestión de inocuidad."
      requirements="Conocimientos básicos de la industria alimentaria y sistemas de gestión. Familiaridad con conceptos de HACCP es recomendable."
      certification="Certificado de Auditor Interno ISO 22000:2018 que acredita tu competencia para realizar auditorías profesionales de sistemas de gestión de seguridad alimentaria."
    />
    </>
  );
};

export default SeguridadAlimentariaISO22000;
