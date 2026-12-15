import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ContactFormCard } from "@/components/ContactFormCard";
import { CheckCircle, Code, Zap, Shield, Users, Rocket } from "lucide-react";
import desarrolloMedida from "@/assets/desarrollo-medida.png";

export default function DesarrolloSoftware() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.45] dark:opacity-[0.5]"
          style={{
            backgroundImage: `url(${desarrolloMedida})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/10 dark:from-black/10 to-transparent" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Desarrollo de Software a Medida
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Creamos soluciones tecnológicas personalizadas que se adaptan perfectamente a las necesidades de tu negocio
            </p>
          </div>
        </div>
      </section>

      {/* Servicios Principales */}
      <section className="py-24 md:py-32 px-6 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12 text-center text-[#1d1d1f] dark:text-white">Nuestros Servicios</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <Code className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Desarrollo Web</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Aplicaciones web modernas y escalables con las últimas tecnologías. Diseños responsivos y optimizados para todos los dispositivos.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <Rocket className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Aplicaciones Móviles</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Apps nativas e híbridas para iOS y Android que conectan con tus usuarios donde sea que estén.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <Zap className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">SaaS Empresariales</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Plataformas Software as a Service personalizadas para tu modelo de negocio con arquitecturas escalables.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <Shield className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Integración de Sistemas</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Conectamos tus sistemas existentes para una operación fluida y centralizada de toda tu infraestructura tecnológica.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <Users className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Consultoría Tecnológica</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Asesoramiento experto para elegir las mejores soluciones tecnológicas según tus objetivos empresariales.
              </p>
            </div>

            <div className="bg-white dark:bg-black p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.2)] transition-shadow">
              <CheckCircle className="w-12 h-12 text-[#0071e3] mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 text-[#1d1d1f] dark:text-white">Mantenimiento y Soporte</h3>
              <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                Soporte continuo y actualizaciones para garantizar que tu software funcione siempre de manera óptima.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Metodología */}
      <section className="py-24 md:py-32 px-6 bg-white dark:bg-black">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12 text-center text-[#1d1d1f] dark:text-white">Nuestro Proceso</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#0071e3] text-white rounded-full flex items-center justify-center text-2xl font-semibold mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Análisis</h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Entendemos tus necesidades y objetivos de negocio</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0071e3] text-white rounded-full flex items-center justify-center text-2xl font-semibold mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Diseño</h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Creamos la arquitectura y experiencia de usuario ideal</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0071e3] text-white rounded-full flex items-center justify-center text-2xl font-semibold mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Desarrollo</h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Programamos tu solución con código de alta calidad</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#0071e3] text-white rounded-full flex items-center justify-center text-2xl font-semibold mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Lanzamiento</h3>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Desplegamos y te acompañamos en la puesta en marcha</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ventajas Competitivas */}
      <section className="py-24 md:py-32 px-6 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-12 text-center text-[#1d1d1f] dark:text-white">¿Por Qué Elegirnos?</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Experiencia Comprobada</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Equipo con años de experiencia en desarrollo de software empresarial y proyectos complejos.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Tecnologías Modernas</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Utilizamos las últimas tecnologías y frameworks para garantizar software eficiente y escalable.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Desarrollo Ágil</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Metodología ágil con entregas incrementales y comunicación constante durante todo el proyecto.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Código de Calidad</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Estándares de desarrollo rigurosos, testing completo y documentación detallada.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Soporte Dedicado</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Acompañamiento continuo post-lanzamiento y actualizaciones según las necesidades del negocio.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">Enfoque ROI</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                  Soluciones orientadas a generar valor y retorno de inversión medible para tu empresa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 px-6 bg-white dark:bg-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8 text-center text-[#1d1d1f] dark:text-white">
            ¿Listo para transformar tu negocio con software a medida?
          </h2>
          <ContactFormCard serviceName="Desarrollo de Software a Medida" />
        </div>
      </section>
      <Footer />
    </div>
  );
}
