import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Users, CheckCircle } from "lucide-react";
import ventasConsultoria from "@/assets/ventas-consultoria.png";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";

const VentasAtencion = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white">
                Formación en Ventas y Consultoría
              </h1>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-4 leading-relaxed">
                <strong className="text-[#1d1d1f] dark:text-white font-semibold">Formación en Ventas</strong> creada por <strong className="text-[#1d1d1f] dark:text-white font-semibold">Directivos de éxito</strong>, programas específicos para cada función comercial, con contenidos prácticos especializados.
              </p>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-8 leading-relaxed">
                Accede a la <strong className="text-[#1d1d1f] dark:text-white font-semibold">Metodología exclusiva de éxito</strong> y certifícate con Mingroup, especialistas en Formación en Ventas y Consultoría.
              </p>
            </div>
            <div className="relative">
              <img
                src={ventasConsultoria}
                alt="Formación en Ventas y Consultoría"
                className="rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programas Section */}
      <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-16 text-center text-[#1d1d1f] dark:text-white">
            Programas de Formación en Ventas y Consultoría
          </h2>

          <StaggerGroup className="grid md:grid-cols-2 gap-8" stagger={0.1}>
            {/* Consultor de Ventas */}
            <StaggerItem>
              <Tilt3D max={6} className="h-full">
                <div className="h-full bg-white dark:bg-white/[0.04] rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] p-8 hover:-translate-y-1 transition-all duration-300">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1.5 bg-[#0071e3]/10 text-[#0071e3] rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
                      Programa Certificado
                    </span>
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-2">Consultor de Ventas (CV)</h3>
                    <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                      Atrae, capta, desarrolla y fideliza clientes B2B como un consultor con visión estratégica de negocio.
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Metodología consultiva y estratégica</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Desarrollo de relaciones a largo plazo</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Certificación profesional</span>
                    </li>
                  </ul>
                </div>
              </Tilt3D>
            </StaggerItem>

            {/* Captación de Clientes */}
            <StaggerItem>
              <Tilt3D max={6} className="h-full">
                <div className="h-full bg-white dark:bg-white/[0.04] rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] p-8 hover:-translate-y-1 transition-all duration-300">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1.5 bg-[#0071e3]/10 text-[#0071e3] rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
                      Programa Certificado
                    </span>
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-2">Captación de Clientes (CC)</h3>
                    <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                      Especialízate en identificar, segmentar y conectar con prospectos ideales para potenciar tus resultados.
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Técnicas de prospección avanzada</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Segmentación estratégica de mercados</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Estrategias de primer contacto</span>
                    </li>
                  </ul>
                </div>
              </Tilt3D>
            </StaggerItem>

            {/* Key Account Management */}
            <StaggerItem>
              <Tilt3D max={6} className="h-full">
                <div className="h-full bg-white dark:bg-white/[0.04] rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] p-8 hover:-translate-y-1 transition-all duration-300">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1.5 bg-[#1d1d1f]/10 dark:bg-white/10 text-[#1d1d1f] dark:text-white rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
                      Executive Program
                    </span>
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-2">Key Account Management (KAM)</h3>
                    <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                      Aprende a gestionar Cuentas Clave con visión estratégica de Negocio.
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Gestión estratégica de cuentas clave</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Análisis y planificación de cuentas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Maximización del valor del cliente</span>
                    </li>
                  </ul>
                </div>
              </Tilt3D>
            </StaggerItem>

            {/* Negociación y Liderazgo */}
            <StaggerItem>
              <Tilt3D max={6} className="h-full">
                <div className="h-full bg-white dark:bg-white/[0.04] rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] p-8 hover:-translate-y-1 transition-all duration-300">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1.5 bg-[#1d1d1f]/10 dark:bg-white/10 text-[#1d1d1f] dark:text-white rounded-full text-xs font-semibold tracking-wide uppercase mb-3">
                      Executive Program
                    </span>
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-2">Negociación y Liderazgo</h3>
                    <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                      Fórmate con el Sistema de Liderazgo y Negociación con mayor reputación del mundo empresarial.
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Técnicas avanzadas de negociación</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Desarrollo de liderazgo comercial</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 mt-1 text-[#0071e3] flex-shrink-0" />
                      <span>Gestión de equipos de ventas</span>
                    </li>
                  </ul>
                </div>
              </Tilt3D>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-32 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 text-center text-[#1d1d1f] dark:text-white">Solicita Información</h2>
            <p className="text-center text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-8">
              Contacta con nuestro equipo para conocer más detalles sobre nuestros programas de formación en ventas y consultoría.
            </p>
            <ContactFormCard serviceName="Ventas y Atención al Cliente" />
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default VentasAtencion;
