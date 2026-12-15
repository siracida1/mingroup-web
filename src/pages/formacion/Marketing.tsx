import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { TrendingUp } from "lucide-react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroMarketing from "@/assets/consultant-professional.png";

const Marketing = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroMarketing} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-[#0071e3] flex items-center justify-center text-white mb-6">
              <TrendingUp className="w-7 h-7" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Marketing
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Estrategias de marketing digital y tradicional para el crecimiento empresarial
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
                Capacitación completa en marketing digital y tradicional. Aprende a desarrollar
                estrategias efectivas de marketing, gestionar redes sociales, crear contenido
                atractivo y medir el ROI de tus campañas.
              </p>

              <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Cursos Disponibles</h3>
              <ul className="space-y-3">
                <li>
                  <Tilt3D max={8} className="block p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04]">
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Marketing Digital Integral</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Estrategias online completas</p>
                  </Tilt3D>
                </li>
                <li>
                  <Tilt3D max={8} className="block p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04]">
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Social Media Marketing</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Gestión de redes sociales</p>
                  </Tilt3D>
                </li>
                <li>
                  <Tilt3D max={8} className="block p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04]">
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white">SEO y SEM</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Posicionamiento web</p>
                  </Tilt3D>
                </li>
                <li>
                  <Tilt3D max={8} className="block p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04]">
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Email Marketing y Automatización</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Marketing automation</p>
                  </Tilt3D>
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <ContactFormCard serviceName="Marketing" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default Marketing;
