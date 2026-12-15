import { CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import aboutTeam from "@/assets/about-team.png";
import { Reveal3D } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";

export const About = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  const features = [
    t('about.feature1'),
    t('about.feature2'),
    t('about.feature3'),
    t('about.feature4'),
  ];

  return (
    <section
      ref={ref}
      className={`py-24 md:py-32 bg-white dark:bg-black transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal3D direction="left">
          <article>
            <h2 id="about-heading" className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white">
              {t('about.title')}
            </h2>
            <p className="text-lg md:text-xl text-[#6e6e73] dark:text-[#a1a1a6] mb-5 leading-relaxed">
              {t('about.description1')}
            </p>
            <p className="text-lg md:text-xl text-[#6e6e73] dark:text-[#a1a1a6] mb-9 leading-relaxed">
              {t('about.description2')}
            </p>
            <ul className="space-y-4" role="list" aria-label="Características de Mingroup">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#0071e3] flex items-center justify-center mt-0.5">
                    <CheckCircle className="w-4 h-4 text-white" aria-hidden="true" />
                  </span>
                  <span className="text-lg text-[#1d1d1f] dark:text-white">{feature}</span>
                </li>
              ))}
            </ul>
          </article>
          </Reveal3D>

          <Reveal3D direction="right">
          <Tilt3D max={6}>
          <figure className="relative">
            <img
              src={aboutTeam}
              alt="Equipo profesional de consultores de Mingroup trabajando en proyectos de certificación ISO"
              className="rounded-[32px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full h-auto"
              loading="lazy"
            />
            <figcaption className="absolute -bottom-8 -right-4 md:-right-8 bg-white/90 dark:bg-[#1d1d1f]/90 backdrop-blur-xl rounded-3xl p-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] border border-black/5 dark:border-white/10">
              <div className="text-center">
                <div className="text-5xl font-semibold tracking-tight mb-1 text-[#0071e3] dark:text-[#2997ff]" aria-label="Más de 15 años de experiencia">15+</div>
                <div className="text-sm font-medium text-[#1d1d1f] dark:text-white">{t('about.years')}</div>
              </div>
            </figcaption>
          </figure>
          </Tilt3D>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
};
