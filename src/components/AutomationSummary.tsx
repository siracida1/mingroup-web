import { Bot, Zap, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import automatizacionWorkflow from "@/assets/automatizacion-workflow.png";
import automatizacionProfesional from "@/assets/automatizacion-profesional.jpg";
import { Reveal3D, StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";

export const AutomationSummary = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const features = [
    { icon: TrendingUp, titleKey: "automation.productivity", descKey: "automation.productivityDesc" },
    { icon: Zap, titleKey: "automation.costs", descKey: "automation.costsDesc" },
    { icon: Bot, titleKey: "automation.ai", descKey: "automation.aiDesc" },
  ];

  return (
    <section ref={ref} className={`py-24 md:py-32 bg-white dark:bg-black transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-16">
            <Reveal3D direction="left" className="relative hidden md:block">
            <Tilt3D max={6}>
              <img
                src={automatizacionWorkflow}
                alt="Automatización Digital con IA"
                className="rounded-[32px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full h-auto"
              />
            </Tilt3D>
            </Reveal3D>
            <Reveal3D className="text-center">
              <div className="flex items-center justify-center mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#0071e3] flex items-center justify-center">
                  <Bot className="w-7 h-7 text-white" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white">
                {t('automation.title')}
              </h2>
              <p className="text-lg md:text-xl text-[#6e6e73] dark:text-[#a1a1a6]">
                {t('automation.subtitle')}
              </p>
            </Reveal3D>
            <Reveal3D direction="right" className="relative">
            <Tilt3D max={6}>
              <img
                src={automatizacionProfesional}
                alt="Profesional de automatización"
                className="rounded-[32px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full h-auto object-cover"
              />
            </Tilt3D>
            </Reveal3D>
          </div>

          <StaggerGroup className="grid md:grid-cols-3 gap-6 mb-14" stagger={0.08}>
            {features.map(({ icon: Icon, titleKey, descKey }) => (
              <StaggerItem key={titleKey}>
                <Tilt3D max={10} className="h-full">
                <div
                  className="bg-[#f5f5f7] dark:bg-[#1d1d1f] border border-black/5 dark:border-white/10 rounded-3xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-[#0071e3]/10 p-4 rounded-2xl mb-5">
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
              to="/automatizacion-digital"
              className="group inline-flex items-center justify-center rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white font-medium text-base px-8 py-3.5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              {t('automation.cta')}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
