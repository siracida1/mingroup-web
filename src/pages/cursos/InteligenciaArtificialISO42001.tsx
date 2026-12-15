import { CourseDetailPage } from "@/components/CourseDetailPage";
import { Brain } from "lucide-react";
import heroImage from "@/assets/curso-ia-iso42001.png";

const InteligenciaArtificialISO42001 = () => {
  return (
    <CourseDetailPage
      theme="cybersecurity-purple"
      title="Auditor Interno ISO 42001:2023"
      heroImage={heroImage}
      subtitle="Sistemas de Gestión de Inteligencia Artificial"
      icon={<Brain className="w-12 h-12" />}
      duration="60 horas"
      description="Formación pionera en auditorías de sistemas de gestión de inteligencia artificial según la nueva norma ISO 42001:2023. Desarrolla competencias para evaluar el uso responsable y ético de la IA, verificar el cumplimiento de requisitos de transparencia, verificar controles de sesgo algorítmico y asegurar la gobernanza adecuada de sistemas de IA en las organizaciones."
      objectives={[
        "Comprender los fundamentos de la inteligencia artificial",
        "Dominar los requisitos de ISO 42001:2023",
        "Evaluar sistemas de gobernanza de IA",
        "Auditar controles de transparencia y explicabilidad",
        "Verificar gestión de sesgos y discriminación algorítmica",
        "Evaluar cumplimiento de ética y responsabilidad en IA",
        "Auditar gestión de datos para sistemas de IA",
        "Realizar auditorías de sistemas de aprendizaje automático"
      ]}
      program={[
        "Introducción a la inteligencia artificial y machine learning",
        "Marco regulatorio de IA (AI Act, normativas nacionales)",
        "Estructura y requisitos de ISO 42001:2023",
        "Gobernanza y responsabilidad en sistemas de IA",
        "Gestión de riesgos específicos de IA",
        "Transparencia y explicabilidad de algoritmos",
        "Identificación y mitigación de sesgos",
        "Privacidad y protección de datos en IA",
        "Seguridad de sistemas de IA",
        "Calidad y gestión de datos para IA",
        "Validación y verificación de modelos de IA",
        "Auditoría de ciclo de vida de sistemas de IA",
        "Principios de auditoría aplicados a IA",
        "Técnicas de evaluación de sistemas inteligentes",
        "Casos prácticos y ejercicios de auditoría de IA"
      ]}
      targetAudience="Auditores de sistemas de gestión, profesionales de TI, científicos de datos, responsables de IA y transformación digital, oficiales de cumplimiento, consultores tecnológicos y profesionales interesados en la gobernanza de IA."
      requirements="Conocimientos básicos de sistemas de gestión. Familiaridad con conceptos de inteligencia artificial y tecnologías digitales es recomendable."
      certification="Certificado de Auditor Interno ISO 42001:2023 que te acredita como profesional pionero en auditorías de sistemas de gestión de inteligencia artificial."
    />
  );
};

export default InteligenciaArtificialISO42001;
