import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Building2 } from "lucide-react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroGestion from "@/assets/business-team.jpg";

const GestionEmpresarial = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroGestion} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-[#0071e3] flex items-center justify-center text-white mb-6">
              <Building2 className="w-7 h-7" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Gestión Empresarial
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Desarrollo de habilidades directivas y gestión organizacional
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
                Formación integral en administración y gestión empresarial. Desarrolla competencias
                directivas, aprende técnicas de liderazgo, planificación estratégica y mejora los
                procesos organizacionales de tu empresa.
              </p>

              <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Cursos Disponibles</h3>
              <ul className="space-y-3">
                <li>
                  <Tilt3D max={8} className="block p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04]">
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Liderazgo y Gestión de Equipos</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Habilidades directivas</p>
                  </Tilt3D>
                </li>
                <li>
                  <Tilt3D max={8} className="block p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04]">
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Planificación Estratégica</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Dirección por objetivos</p>
                  </Tilt3D>
                </li>
                <li>
                  <Tilt3D max={8} className="block p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04]">
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Gestión de Proyectos</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Metodologías ágiles y tradicionales</p>
                  </Tilt3D>
                </li>
                <li>
                  <Tilt3D max={8} className="block p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04]">
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Gestión del Cambio Organizacional</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Transformación empresarial</p>
                  </Tilt3D>
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <ContactFormCard serviceName="Gestión Empresarial" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default GestionEmpresarial;
