import { Link } from "react-router-dom";
import { ShieldCheck, MailWarning, DatabaseBackup, ArrowRight } from "lucide-react";
import { Reveal3D, StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";
import securityAudit from "@/assets/security-audit.png";

const points = [
  { icon: MailWarning, title: "Phishing y robo de credenciales", text: "Filtrado de correo, doble factor y formación para que tu equipo no caiga en el engaño." },
  { icon: DatabaseBackup, title: "Copias que se restauran", text: "Copias de seguridad verificadas, para volver a trabajar si te secuestran los datos." },
  { icon: ShieldCheck, title: "Plan de respuesta", text: "Un plan de una página y una persona de contacto para actuar desde el primer minuto." },
];

export const CyberHome = () => (
  <section className="py-24 md:py-32 bg-white dark:bg-black" aria-labelledby="cyber-home-heading">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
        <Reveal3D direction="left">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-[#af52de] mb-4">Ciberseguridad para pymes</p>
          <h2 id="cyber-home-heading" className="text-4xl md:text-5xl font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-5">
            Protege tu empresa antes de que te ataquen
          </h2>
          <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-8">
            El 59 % de las pymes españolas sufrió al menos un ciberataque en un año (Hiscox, 2025). Te ayudamos a prevenirlo y a saber qué hacer si ocurre.
          </p>
          <Link
            to="/consultoria/ciberseguridad"
            className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white font-semibold px-7 py-3.5 transition-colors"
          >
            Conoce el servicio <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal3D>
        <Reveal3D direction="right">
          <Tilt3D max={5} className="rounded-[28px] overflow-hidden">
            <img src={securityAudit} alt="Ciberseguridad para pymes" loading="lazy" className="w-full rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]" />
          </Tilt3D>
        </Reveal3D>
      </div>
      <StaggerGroup className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-14" stagger={0.1}>
        {points.map((p) => (
          <StaggerItem key={p.title}>
            <Tilt3D max={6} className="h-full">
              <div className="h-full rounded-3xl bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 p-6">
                <div className="w-12 h-12 rounded-2xl bg-[#af52de] flex items-center justify-center mb-4">
                  <p.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-[#1d1d1f] dark:text-white mb-2">{p.title}</h3>
                <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{p.text}</p>
              </div>
            </Tilt3D>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  </section>
);
