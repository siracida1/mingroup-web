import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Award } from "lucide-react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroCalidad from "@/assets/calidad.png";

const CalidadExcelencia = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroCalidad} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-quality-blue flex items-center justify-center text-white mb-6">
              <Award className="w-7 h-7" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Calidad y Excelencia
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Cursos especializados en sistemas de gestión de calidad y mejora continua
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <h2 className="text-3xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Descripción</h2>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-10 leading-relaxed">
                Nuestros cursos de Calidad y Excelencia están diseñados para proporcionar las herramientas
                y conocimientos necesarios para implementar y mantener sistemas de gestión de calidad efectivos.
                Aprende las mejores prácticas según normas ISO 9001, ISO 17025 y metodologías de mejora continua.
              </p>

              <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Cursos Disponibles</h3>
              <ul className="space-y-3">
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/sistemas-gestion-calidad-iso-9001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 9001 - Sistemas de Gestión de la Calidad</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Fundamentos e implementación</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/tecnico-especialista-calidad" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Técnico Especialista en Calidad</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Herramientas avanzadas</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/auditor-interno-iso-9001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Auditor Interno ISO 9001</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Técnicas de auditoría interna</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/consultoria/iso-17025" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 17025 - Laboratorios</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Requisitos técnicos y de gestión</p>
                    </a>
                  </Tilt3D>
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <ContactFormCard serviceName="Calidad y Excelencia" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default CalidadExcelencia;
