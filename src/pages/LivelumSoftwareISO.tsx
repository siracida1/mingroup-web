import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactFormCard } from "@/components/ContactFormCard";
import { CheckCircle, FileCheck, BarChart3, Users, Shield, Clock } from "lucide-react";
import softwareIsoLivelum from "@/assets/software-iso-livelum.png";

export default function LivelumSoftwareISO() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.45] dark:opacity-[0.5]"
          style={{
            backgroundImage: `url(${softwareIsoLivelum})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/10 dark:from-black/10 to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Livelum - Software ISO
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Plataforma integral para la gestión, implementación y certificación de sistemas de gestión ISO
            </p>
          </div>
        </div>
      </section>

      {/* ¿Qué es Livelum? */}
      <section className="py-24 md:py-32 px-6 bg-white dark:bg-black">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white">¿Qué es Livelum?</h2>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6] mb-4 leading-relaxed">
                Livelum es una solución de software avanzada diseñada específicamente para simplificar y optimizar
                la gestión de sistemas de calidad basados en normas ISO.
              </p>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6] mb-4 leading-relaxed">
                Nuestra plataforma centraliza todos los procesos relacionados con la implementación, mantenimiento
                y certificación de estándares ISO, permitiendo a las organizaciones alcanzar y mantener la
                excelencia operativa.
              </p>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
                Con Livelum, transformamos la complejidad de la gestión ISO en un proceso ágil, transparente y
                completamente digitalizado.
              </p>
            </div>
            <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] p-8 rounded-3xl border border-black/5 dark:border-white/10">
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white">Normas ISO Soportadas</h3>
              <ul className="space-y-2 text-[#6e6e73] dark:text-[#a1a1a6]">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#0071e3]" />
                  ISO 9001 - Gestión de Calidad
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#0071e3]" />
                  ISO 14001 - Gestión Ambiental
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#0071e3]" />
                  ISO 27001 - Seguridad de la Información
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#0071e3]" />
                  ISO 45001 - Seguridad y Salud en el Trabajo
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#0071e3]" />
                  ISO 22000 - Seguridad Alimentaria
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#0071e3]" />
                  Y muchas más...
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Funcionalidades Principales */}
      <section className="py-24 md:py-32 px-6 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12 text-center text-[#1d1d1f] dark:text-white">Funcionalidades Principales</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <FileCheck className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Gestión Documental</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Control total sobre la documentación ISO con versiones, aprobaciones y distribución automatizada.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <BarChart3 className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Indicadores KPI</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Dashboard con métricas en tiempo real y reporting automático de indicadores de desempeño.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <Users className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Gestión de Auditorías</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Planificación, ejecución y seguimiento de auditorías internas y externas de forma digital.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <Shield className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Control de No Conformidades</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Registro, análisis y seguimiento de no conformidades con planes de acción correctivos.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <Clock className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Gestión de Riesgos</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Identificación, evaluación y mitigación de riesgos según metodología ISO.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <CheckCircle className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Plan de Mejora Continua</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Seguimiento de acciones de mejora y cumplimiento de objetivos estratégicos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Beneficios */}
      <section className="py-24 md:py-32 px-6 bg-white dark:bg-black">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12 text-center text-[#1d1d1f] dark:text-white">Beneficios de Livelum</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Reducción de Costes</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Automatización de procesos que reduce hasta un 60% el tiempo dedicado a la gestión ISO.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Cumplimiento Garantizado</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Sistema diseñado siguiendo los requisitos de las normas ISO para facilitar la certificación.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Acceso en la Nube</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Plataforma 100% cloud que permite acceso desde cualquier lugar y dispositivo de forma segura.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Trazabilidad Total</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Registro completo de todas las acciones y cambios con auditoría automática del sistema.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Integración Fácil</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Se integra con tus sistemas existentes mediante APIs y conectores predefinidos.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Soporte Especializado</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Equipo de consultores ISO disponibles para guiarte en cada paso del proceso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proceso de Implementación */}
      <section className="py-24 md:py-32 px-6 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12 text-center text-[#1d1d1f] dark:text-white">Proceso de Implementación</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0071e3] text-white rounded-full flex items-center justify-center text-2xl font-semibold mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Diagnóstico</h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Evaluamos tu situación actual y necesidades específicas</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0071e3] text-white rounded-full flex items-center justify-center text-2xl font-semibold mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Configuración</h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Personalizamos Livelum según tu norma ISO y procesos</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0071e3] text-white rounded-full flex items-center justify-center text-2xl font-semibold mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Capacitación</h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Formamos a tu equipo en el uso de la plataforma</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0071e3] text-white rounded-full flex items-center justify-center text-2xl font-semibold mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Acompañamiento</h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Te apoyamos hasta lograr tu certificación ISO</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 bg-white dark:bg-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8 text-center text-[#1d1d1f] dark:text-white">
            Simplifica tu gestión ISO con Livelum
          </h2>
          <ContactFormCard serviceName="Livelum - Software ISO" />
        </div>
      </section>
      <Footer />
    </div>
  );
}
