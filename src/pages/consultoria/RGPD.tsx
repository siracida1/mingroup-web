import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import hero from "@/assets/gestion-riesgos-2.png";

const RGPD = () => {
  return (
    <ConsultingServicePage
      theme="risk-compliance-red"
      title="Protección de Datos Personales (RGPD)"
      subtitle="Cumpla el Reglamento General de Protección de Datos y proteja a sus clientes"
      norm="RGPD / LOPDGDD"
      heroImage={hero}
      description="El Reglamento General de Protección de Datos (UE 2016/679) y, en España, la Ley Orgánica 3/2018 (LOPDGDD) establecen las obligaciones de las organizaciones que tratan datos personales. Le ayudamos a ordenar los tratamientos, documentar el cumplimiento y estar preparado ante derechos de los interesados, brechas de seguridad e inspecciones."
      benefits={[
        "Cumplimiento documentado ante la autoridad de control",
        "Reducción del riesgo de sanciones y de reclamaciones",
        "Procedimiento claro para brechas de datos y plazos de notificación",
        "Mayor confianza de clientes y proveedores",
        "Gestión ordenada de los derechos de las personas",
        "Complemento de ISO/IEC 27001 e ISO/IEC 27701"
      ]}
      services={[
        "Registro de actividades de tratamiento",
        "Análisis de riesgos y evaluaciones de impacto cuando proceda",
        "Cláusulas informativas, consentimientos y contratos con encargados",
        "Procedimientos de ejercicio de derechos y de gestión de brechas",
        "Asesoramiento y servicios de delegado de protección de datos",
        "Formación y auditoría de cumplimiento"
      ]}
    />
  );
};

export default RGPD;
