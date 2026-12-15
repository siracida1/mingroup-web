import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Leaf } from "lucide-react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroSosten from "@/assets/iso-14001.png";

const Sostenibilidad = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroSosten} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-sustainability-green flex items-center justify-center text-white mb-6">
              <Leaf className="w-7 h-7" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Sostenibilidad
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Cursos en gestión ambiental y energética para un futuro sostenible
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
                Formación especializada en sistemas de gestión ambiental y energética. Aprende a implementar
                prácticas sostenibles en tu organización según las normas ISO 14001 e ISO 50001, reduciendo
                el impacto ambiental y optimizando el consumo energético.
              </p>

              <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Cursos Disponibles</h3>
              <ul className="space-y-3">
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/gestion-ambiental-iso-14001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 14001 - Sistemas de Gestión Medioambiental</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Implementación y certificación</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/sistemas-gestion-energia-iso-50001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 50001 - Gestión de la Energía</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Eficiencia energética organizacional</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/auditor-lider-iso-14001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Auditor Líder ISO 14001</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Auditorías ambientales</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/auditor-interno-iso-50001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Auditor Interno ISO 50001</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Auditorías energéticas</p>
                    </a>
                  </Tilt3D>
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <ContactFormCard serviceName="Sostenibilidad" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default Sostenibilidad;
