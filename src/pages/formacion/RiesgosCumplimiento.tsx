import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Shield } from "lucide-react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroRiesgos from "@/assets/gestion-riesgos.png";

const RiesgosCumplimiento = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroRiesgos} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-risk-compliance-red flex items-center justify-center text-white mb-6">
              <Shield className="w-7 h-7" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Riesgos y Cumplimiento
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Gestión integral de riesgos y cumplimiento normativo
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
                Formación especializada en gestión de riesgos, compliance y sistemas antisoborno.
                Aprende a identificar, evaluar y mitigar riesgos organizacionales según las normas
                ISO 31000, ISO 37001, ISO 37301 e ISO 28000.
              </p>

              <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Cursos Disponibles</h3>
              <ul className="space-y-3">
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/gestion-riesgos-iso-31000" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 31000 - Gestión de Riesgos</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Metodologías de análisis de riesgos</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/experto-antisoborno-iso-37001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 37001 - Sistemas Antisoborno</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Prevención de corrupción</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/sistemas-gestion-compliance-iso-37301" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 37301 - Gestión del Cumplimiento</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Compliance management</p>
                    </a>
                  </Tilt3D>
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <ContactFormCard serviceName="Riesgos y Cumplimiento" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default RiesgosCumplimiento;
