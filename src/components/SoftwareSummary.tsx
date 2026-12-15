import { Code, Smartphone, Cloud, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import desarrolloMedida from "@/assets/desarrollo-medida.png";
import { Reveal3D, StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";

export const SoftwareSummary = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const features = [
    { icon: Code, titleKey: "software.web", descKey: "software.webDesc" },
    { icon: Smartphone, titleKey: "software.mobile", descKey: "software.mobileDesc" },
    { icon: Cloud, titleKey: "software.cloud", descKey: "software.cloudDesc" },
  ];

  return (
    <section ref={ref} className={`py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f] transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
            <Reveal3D direction="left" className="relative order-2 md:order-1">
            <Tilt3D max={6}>
              <img
                src={desarrolloMedida}
                alt="Desarrollo de software a medida"
                className="rounded-[32px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full h-auto"
              />
            </Tilt3D>
            </Reveal3D>
            <Reveal3D direction="right" className="order-1 md:order-2">
              <div className="w-14 h-14 rounded-2xl bg-[#0071e3] flex items-center justify-center mb-6">
                <Code className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white">
                {t('software.title')}
              </h2>
              <p className="text-xl text-[#6e6e73] dark:text-[#a1a1a6]">
                {t('software.subtitle')}
              </p>
            </Reveal3D>
          </div>

          <StaggerGroup className="grid md:grid-cols-3 gap-6 mb-14" stagger={0.08}>
            {features.map(({ icon: Icon, titleKey, descKey }) => (
              <StaggerItem key={titleKey}>
                <Tilt3D max={10} className="h-full">
                <div
                  className="group bg-white dark:bg-[#2c2c2e] border border-black/5 dark:border-white/10 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-[#0071e3]/10 p-4 rounded-2xl mb-5 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-[#0071e3]" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-[#1d1d1f] dark:text-white">{t(titleKey)}</h3>
                    <p className="text-[#6e6e73] dark:text-[#a1a1a6]">
                      {t(descKey)}
                    </p>
                  </div>
                </div>
                </Tilt3D>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="text-center">
            <Link
              to="/desarrollo-software"
              className="group inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white font-medium text-base px-8 py-3.5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              {t('software.cta')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
