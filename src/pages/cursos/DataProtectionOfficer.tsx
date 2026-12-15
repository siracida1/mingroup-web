import { CourseDetailPage } from "@/components/CourseDetailPage";
import { UserCheck } from "lucide-react";
import heroImage from "@/assets/curso-data-protection.png";

const DataProtectionOfficer = () => {
  return (
    <CourseDetailPage
      theme="cybersecurity-purple"
      title="Data Protection Officer - Experto en Protección de Datos"
      heroImage={heroImage}
      subtitle="RGPD y Normativa Internacional"
      icon={<UserCheck className="w-12 h-12" />}
      duration="100 horas"
      description="Programa formativo especializado que prepara profesionales para desempeñar el rol de Delegado de Protección de Datos (DPO) según el RGPD y normativas internacionales. Adquiere competencias jurídicas y técnicas para supervisar el cumplimiento de protección de datos, asesorar a la organización y actuar como punto de contacto con autoridades de control."
      objectives={[
        "Dominar el RGPD y normativas de protección de datos",
        "Ejercer las funciones del DPO eficazmente",
        "Realizar análisis de riesgos y evaluaciones de impacto (DPIA)",
        "Implementar principios de privacy by design",
        "Gestionar derechos de los interesados",
        "Asesorar en transferencias internacionales de datos",
        "Coordinar con autoridades de protección de datos"
      ]}
      program={[
        "Evolución histórica de protección de datos",
        "Marco normativo: RGPD, LOPDGDD, ePrivacy",
        "Ámbito de aplicación territorial y material",
        "Principios de protección de datos",
        "Bases de legitimación del tratamiento",
        "Derechos de los interesados (ARCO-POL)",
        "Responsable y encargado del tratamiento",
        "Delegado de Protección de Datos: rol y funciones",
        "Registro de actividades de tratamiento",
        "Evaluación de impacto (DPIA)",
        "Notificación de brechas de seguridad",
        "Privacy by design y by default",
        "Transferencias internacionales de datos",
        "Medidas de seguridad técnicas y organizativas",
        "Análisis de riesgos en protección de datos",
        "Procedimientos y reclamaciones",
        "Régimen sancionador",
        "Coordinación con autoridades de control",
        "Protección de datos en ámbitos específicos",
        "Casos prácticos y estudios de caso"
      ]}
      targetAudience="Profesionales del área legal, compliance, IT, recursos humanos y cualquier persona que desee ejercer como Delegado de Protección de Datos en organizaciones públicas o privadas."
      requirements="Formación universitaria. Se recomienda conocimientos básicos de derecho y/o tecnologías de la información."
      certification="Certificado de Data Protection Officer - Experto en Protección de Datos que acredita tu cualificación para ejercer como DPO según requisitos del RGPD."
    />
  );
};

export default DataProtectionOfficer;
