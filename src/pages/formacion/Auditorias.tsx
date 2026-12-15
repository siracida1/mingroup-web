import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Search } from "lucide-react";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import heroAuditoria from "@/assets/auditoria-sistemas.png";

const Auditorias = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <HeroBackdrop image={heroAuditoria} />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="w-14 h-14 rounded-2xl bg-[#0071e3] flex items-center justify-center text-white mb-6">
              <Search className="w-7 h-7" />
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">
              Auditorías de Sistemas
            </h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">
              Formación de auditores internos y externos certificados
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
                Capacitación especializada para formar auditores competentes en sistemas de gestión.
                Aprende técnicas de auditoría según ISO 19011, desarrolla habilidades de evaluación
                y certificación en diversos estándares internacionales.
              </p>

              <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Cursos Disponibles</h3>
              <ul className="space-y-3">
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/auditor-interno-integrado" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Auditor Interno de Sistemas Integrados ISO 9001, 14001 y 45001</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Auditorías integradas de calidad, ambiente y SST</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/auditor-interno-iso-9001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Auditor Interno ISO 9001:2015</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Auditorías de sistemas de calidad</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/auditor-lider-iso-14001" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Auditor Líder ISO 14001:2015</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Liderazgo en auditorías ambientales</p>
                    </a>
                  </Tilt3D>
                </li>
                <li className="p-4 rounded-2xl border border-black/5 dark:border-white/10 bg-[#f5f5f7] dark:bg-white/[0.04] hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 transition-all duration-300">
                  <Tilt3D max={8}>
                    <a href="/cursos/auditor-lider-iso-37301" className="block">
                      <h4 className="font-semibold text-[#1d1d1f] dark:text-white">Auditor Líder Compliance ISO 37301:2021</h4>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">Auditorías de sistemas de cumplimiento</p>
                    </a>
                  </Tilt3D>
                </li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <ContactFormCard serviceName="Auditorías de Sistemas" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default Auditorias;
