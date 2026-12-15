import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { UtensilsCrossed } from "lucide-react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroFood from "@/assets/food-safety.png";

const SeguridadAlimentaria = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroFood} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-food-safety-orange flex items-center justify-center text-white mb-6">
              <UtensilsCrossed className="w-7 h-7" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Seguridad e Inocuidad Alimentaria
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Formación en sistemas de gestión de inocuidad alimentaria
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
                Formación especializada en sistemas de gestión de inocuidad alimentaria.
                Aprende normas ISO 22000, FSSC 22000, HACCP y BPM para garantizar
                la seguridad alimentaria en toda la cadena productiva.
              </p>

              <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Cursos Disponibles</h3>
              <ul className="space-y-3">
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/experto-seguridad-alimentaria-iso-22000" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 22000 - Gestión de Inocuidad Alimentaria</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Sistema FSMS completo</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/seguridad-alimentaria-iso-22000" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Auditor Interno ISO 22000</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Auditorías de inocuidad</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/buenas-practicas-manufactura" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Buenas Prácticas de Manufactura (BPM)</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Implementación estratégica con enfoque peligro-riesgo</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/consultoria/fssc-22000" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">FSSC 22000</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Esquema reconocido por GFSI</p>
                    </a>
                  </Tilt3D>
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <ContactFormCard serviceName="Seguridad e Inocuidad Alimentaria" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default SeguridadAlimentaria;
