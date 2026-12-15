import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Lock } from "lucide-react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroCyber from "@/assets/security-audit.png";

const Cybersecurity = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroCyber} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-cybersecurity-purple flex items-center justify-center text-white mb-6">
              <Lock className="w-7 h-7" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Cybersecurity Solutions
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Formación en seguridad de la información y ciberseguridad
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
                Formación especializada en seguridad de la información y ciberseguridad. Aprende
                a proteger los activos de información de tu organización según ISO 27001, ISO 27701,
                ISO 22301 e ISO 42001, implementando controles efectivos de seguridad.
              </p>

              <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Cursos Disponibles</h3>
              <ul className="space-y-3">
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/auditor-interno-iso-27001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 27001 - Seguridad de la Información</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">ISMS implementation</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/continuidad-negocio-iso-22301" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 22301 - Continuidad de Negocio</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Business continuity planning</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/inteligencia-artificial-iso-42001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">ISO 42001 - Gestión de Inteligencia Artificial</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">AI governance y ética</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/data-protection-officer" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Data Protection Officer</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">GDPR y protección de datos</p>
                    </a>
                  </Tilt3D>
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <ContactFormCard serviceName="Cybersecurity Solutions" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default Cybersecurity;
