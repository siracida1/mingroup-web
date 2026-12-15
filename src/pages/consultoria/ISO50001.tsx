import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import iso50001 from "@/assets/iso-50001-2.png";

const ISO50001 = () => {
  return (
    <ConsultingServicePage
      theme="sustainability-green"
      title="Sistemas de Gestión de la Energía"
      subtitle="Optimice el uso de energía y reduzca costos"
      norm="ISO 50001:2018"
      heroImage={iso50001}
      description="La norma ISO 50001 le ayudará a implementar los procesos necesarios para entender su uso de la energía, poner en marcha planes, objetivos e indicadores de eficiencia energética, reducir el consumo e identificar oportunidades para mejorar el uso y rendimiento de la energía. Reducir el consumo de energía es clave para combatir la escasez energética y reducir emisiones de Gases de Efecto Invernadero."
      benefits={[
        "Ahorro de energía en corto, medio y largo plazo",
        "Toma de conciencia y control de energía consumida",
        "Reconocimiento y mejora de imagen pública",
        "Compromiso con consumo energético sostenible",
        "Reducción de emisión de Gases de Efecto Invernadero",
        "Marco para integración de eficiencia energética",
        "Identificación de medidas de ahorro energético"
      ]}
      services={[
        "Diagnóstico energético y revisión inicial",
        "Identificación de usos significativos de energía",
        "Establecimiento de línea de base energética",
        "Desarrollo e implementación de política energética",
        "Establecimiento de indicadores de desempeño",
        "Formación en gestión energética",
        "Preparación para certificación ISO 50001"
      ]}
    />
  );
};

export default ISO50001;
