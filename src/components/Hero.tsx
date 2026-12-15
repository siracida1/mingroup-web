import heroVideo from "@/assets/hero-video.mp4";
import { useLanguage } from "@/contexts/LanguageContext";
import { ChevronDown } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          className="absolute inset-0 w-full h-full object-cover animate-fade-in"
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-8">
        <StaggerGroup className="max-w-3xl mx-auto text-center pt-24 pb-12" stagger={0.12}>
          <StaggerItem>
            <p className="text-sm md:text-base font-semibold tracking-[0.2em] uppercase text-[#2997ff] mb-5">
              {t('hero.slogan')}
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white mb-6">
              {t('hero.company')}
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="text-lg md:text-2xl text-white/85 leading-snug max-w-2xl mx-auto mb-5 font-medium">
              {t('hero.description')}
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="text-sm md:text-base text-white/55 leading-relaxed max-w-2xl mx-auto">
              {t('hero.subdescription')}
            </p>
          </StaggerItem>
        </StaggerGroup>
      </div>

      <ChevronDown
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-6 text-white/50 animate-bounce z-10"
        aria-hidden="true"
      />
    </section>
  );
};
