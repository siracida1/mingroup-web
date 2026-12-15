import { ConsultingServicePage } from "@/components/ConsultingServicePage";
import hero from "@/assets/iso-14001-2.png";

const ISO14064 = () => {
  return (
    <ConsultingServicePage
      theme="sustainability-green"
      title="Cuantificación y Verificación de Gases de Efecto Invernadero"
      subtitle="Mida, reduzca y comunique la huella de carbono de su organización"
      norm="ISO 14064"
      heroImage={hero}
      description="La familia ISO 14064 establece principios y requisitos para cuantificar, informar y verificar las emisiones y remociones de gases de efecto invernadero a nivel de organización y de proyecto. Es la base para calcular la huella de carbono con criterios reconocidos internacionalmente."
      benefits={[
        "Inventario de emisiones fiable y comparable en el tiempo",
        "Identificación de las fuentes que más emiten y de oportunidades de ahorro",
        "Respuesta a exigencias de clientes, financiadores y licitaciones",
        "Base para fijar objetivos de reducción",
        "Mejora de la reputación ambiental de la organización",
        "Complemento de ISO 14001 e ISO 50001"
      ]}
      services={[
        "Definición de límites de la organización y alcance del inventario",
        "Recopilación de datos de actividad y factores de emisión",
        "Cálculo de la huella de carbono por alcances",
        "Informe de gases de efecto invernadero conforme a ISO 14064",
        "Plan de reducción de emisiones",
        "Preparación para la verificación por un organismo independiente"
      ]}
    />
  );
};

export default ISO14064;
