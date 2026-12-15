import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";

export const Contact = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`py-24 md:py-32 bg-[#1d1d1f] text-white transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      aria-labelledby="contact-heading"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 id="contact-heading" className="text-4xl md:text-6xl font-semibold tracking-tight mb-5">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-white/55 mb-14">
            {t('contact.subtitle')}
          </p>

          <address className="mb-14 not-italic">
          <StaggerGroup className="grid md:grid-cols-3 gap-6" stagger={0.08}>
            <StaggerItem>
            <Tilt3D max={10} className="h-full">
            <div className="flex flex-col items-center bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#0071e3] flex items-center justify-center mb-4" aria-hidden="true">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">{t('contact.email')}</h3>
              <a href="mailto:info@mingroup.online" className="text-white/70 hover:text-white transition-colors">
                info@mingroup.online
              </a>
            </div>
            </Tilt3D>
            </StaggerItem>

            <StaggerItem>
            <Tilt3D max={10} className="h-full">
            <div className="flex flex-col items-center bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors duration-300">
              <div className="w-12 h-12 rounded-2xl bg-[#0071e3] flex items-center justify-center mb-4" aria-hidden="true">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">{t('contact.phone')}</h3>
              <a href="tel:+34614239420" className="text-white/70 hover:text-white transition-colors">
                +34 614 23 94 20
              </a>
            </div>
            </Tilt3D>
            </StaggerItem>

            <StaggerItem>
            <Tilt3D max={10} className="h-full">
            <Link
              to="/red-oficinas"
              className="flex flex-col items-center bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#0071e3] flex items-center justify-center mb-4" aria-hidden="true">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-2">{t('contact.location')}</h3>
              <span className="text-white/70">{t('contact.offices')}</span>
            </Link>
            </Tilt3D>
            </StaggerItem>
          </StaggerGroup>
          </address>

          <button
            className="inline-flex items-center justify-center rounded-full bg-white text-[#1d1d1f] font-medium text-base px-9 py-3.5 transition-all duration-300 hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98]"
            aria-label="Agendar una consulta con nuestros expertos"
          >
            {t('contact.schedule')}
          </button>
        </div>
      </div>
    </section>
  );
};
