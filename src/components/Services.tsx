import { CheckCircle, Leaf, Shield, Scale, Globe, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";

export const Services = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      icon: CheckCircle,
      titleKey: "services.quality",
      color: "bg-[#0071e3]",
      link: "/formacion/calidad-excelencia"
    },
    {
      icon: Leaf,
      titleKey: "services.sustainability",
      color: "bg-[#34c759]",
      link: "/formacion/sostenibilidad"
    },
    {
      icon: Shield,
      titleKey: "services.health",
      color: "bg-[#8e8e93]",
      link: "/formacion/health-management"
    },
    {
      icon: Shield,
      titleKey: "services.food",
      color: "bg-[#ff9f0a]",
      link: "/formacion/seguridad-alimentaria"
    },
    {
      icon: Scale,
      titleKey: "services.risk",
      color: "bg-[#ff3b30]",
      link: "/formacion/riesgos-cumplimiento"
    },
    {
      icon: Lock,
      titleKey: "services.cyber",
      color: "bg-[#af52de]",
      link: "/formacion/cybersecurity"
    },
  ];

  return (
    <section
      ref={ref}
      className={`py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f] transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      aria-labelledby="services-heading"
    >
      <div className="container mx-auto px-6">
        <header className="text-center mb-16 max-w-2xl mx-auto">
          <h2 id="services-heading" className="text-4xl md:text-6xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white">
            {t('services.strategy')}
          </h2>
          <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6] font-medium">
            {t('services.innovate')}
          </p>
        </header>

        <nav aria-label="Áreas de consultoría">
        <StaggerGroup className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" stagger={0.06}>
          {services.map((service, index) => {
            const content = (
              <>
                <div className={`${service.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-[#1d1d1f] dark:text-white font-medium text-sm leading-tight">
                  {t(service.titleKey)}
                </h3>
              </>
            );

            const cardClass =
              "group bg-white dark:bg-[#2c2c2e] border border-black/5 dark:border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center text-center aspect-square shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-pointer";

            return (
              <StaggerItem key={index}>
                <Tilt3D max={12} className="h-full">
                  {service.link ? (
                    <Link to={service.link} className={cardClass} aria-label={`Ver servicios de ${t(service.titleKey)}`}>
                      {content}
                    </Link>
                  ) : (
                    <div className={cardClass}>{content}</div>
                  )}
                </Tilt3D>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
        </nav>
      </div>
    </section>
  );
};
