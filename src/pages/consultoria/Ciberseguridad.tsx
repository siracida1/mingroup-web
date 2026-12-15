import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import securityAudit from "@/assets/security-audit.png";
import { CyberSections } from "@/components/CyberSections";

const Ciberseguridad = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Ciberseguridad para Pymes"
      subtitle="Prevenga el ataque y sepa exactamente a quién llamar el día que ocurra"
      heroImage={securityAudit}
      extraSections={<CyberSections />}
      seoKeywords={["ciberseguridad pymes", "ciberseguridad gestionada", "plan de respuesta a incidentes", "protección contra ransomware", "phishing"]}
      description="Las pymes son un objetivo habitual de ciberataques: suelen tener menos defensas que una gran empresa y la misma información valiosa. Un solo correo engañoso o una contraseña robada puede dejar equipos parados, datos secuestrados y clientes sin respuesta. En Mingroup protegemos sus equipos, su correo y sus copias de seguridad, y lo acompañamos con un plan claro de respuesta para que, si ocurre un incidente, cada persona sepa qué hacer y a quién avisar."
      benefits={[
        "Reducción del riesgo de phishing, ransomware y robo de credenciales",
        "Un plan de respuesta a incidentes escrito y a la vista, antes de que haga falta",
        "Copias de seguridad verificadas: se comprueba que se pueden restaurar",
        "Una persona de contacto con nombre para consultas y emergencias",
        "Cumplimiento de obligaciones de protección de datos (RGPD, LOPDGDD) y aviso de brechas en plazo",
        "Costes previsibles frente a contratar un equipo de seguridad propio",
        "Mejora de la confianza de clientes, proveedores y aseguradoras",
        "Base para certificar después ISO/IEC 27001 e ISO/IEC 27701"
      ]}
      services={[
        "Diagnóstico inicial: qué se ve de su empresa desde internet y dónde están los puntos débiles",
        "Protección de equipos y del correo electrónico, con filtrado de mensajes fraudulentos",
        "Gestión de contraseñas y doble factor de autenticación",
        "Copias de seguridad con pruebas de restauración periódicas",
        "Plan de respuesta a incidentes de una página, listo para imprimir y colgar",
        "Acompañamiento en la gestión de incidentes durante el horario laboral",
        "Simulacros de phishing y formación de concienciación para el equipo",
        "Documentación de la seguridad y apoyo para cumplir RGPD y ENS",
        "Hoja de ruta hacia la certificación ISO/IEC 27001 e ISO/IEC 27701"
      ]}
    />
  );
};

export default Ciberseguridad;
