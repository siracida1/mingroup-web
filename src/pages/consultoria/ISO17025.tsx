import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import iso17025 from "@/assets/iso-17025-2.png";

const ISO17025 = () => {
  return (
    <ConsultingServicePage
      theme="cybersecurity-purple"
      title="Sistema de Gestión de la Calidad en Laboratorios ISO/IEC 17025"
      subtitle="Competencia técnica y resultados válidos para laboratorios"
      norm="ISO/IEC 17025:2017"
      heroImage={iso17025}
      description="La norma ISO/IEC 17025:2017 promueve la confianza en la operación de laboratorios de ensayo y calibración. Contiene todos los requisitos para demostrar que los laboratorios disponen de un sistema de gestión de calidad, son técnicamente competentes y capaces de producir resultados técnicamente válidos. Es acreditable por organismos nacionales, facilitando el reconocimiento internacional y el comercio global."
      benefits={[
        "Muchas organizaciones públicas y privadas solo contratan laboratorios acreditados",
        "Preferencia en contratos donde la acreditación no es obligatoria pero valorada",
        "Mejora de la imagen y confianza del cliente en los resultados",
        "Reconocimiento y reputación nacional e internacional",
        "Incremento en la rentabilidad por mayor calidad y eficiencia",
        "Reducción de quejas de clientes",
        "Facilitación del comercio internacional"
      ]}
      services={[
        "Evaluación de riesgos y controles para minimizar amenazas",
        "Programa de acogida para personal de nueva incorporación",
        "Control de condiciones ambientales mediante registro continuo",
        "Programa de mantenimiento de equipos según fabricante",
        "Gestión de inventario de reactivos con metodología FIFO",
        "Instructivos para manejo y transporte de equipos y patrones",
        "Participación en ensayos de intercomparación con otros laboratorios",
        "Preparación para acreditación nacional e internacional"
      ]}
    />
  );
};

export default ISO17025;
