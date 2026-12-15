import { Link } from "react-router-dom";
import { Linkedin, Facebook, Instagram, Youtube, Send, GraduationCap, Crown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import mingroupLogo from "@/assets/mingroup-logo-footer-new.png";
import { Reveal3D } from "@/components/motion/Reveal3D";
import { sendToFormspree } from "@/lib/formspree";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes("@")) {
      toast({
        title: "Error",
        description: t('footer.validEmail'),
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      await sendToFormspree({ _subject: "Suscripción newsletter - Web Mingroup", Formulario: "Newsletter", Email: email });
      toast({
        title: t('footer.successSubscription'),
        description: t('footer.thankYou'),
      });
      setEmail("");
    } catch {
      toast({ title: "Error", description: "No se pudo completar la suscripción. Intenta de nuevo.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-[#1d1d1f] text-white py-16">
      <div className="container mx-auto px-4">
        <Reveal3D className="grid md:grid-cols-5 gap-8 mb-8">
          <div>
            <Link to="/" className="inline-block mb-4">
              <img src={mingroupLogo} alt="Mingroup Logo" className="h-16 w-16 object-contain rounded-2xl bg-white/5 p-2" />
            </Link>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Link
                to="/academy-login"
                className="inline-flex items-center gap-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 hover:text-white text-xs font-semibold px-3 py-1.5 transition-colors"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                Profesores
              </Link>
              <a
                href="https://director.mingroup.online"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold px-3 py-1.5 transition-colors"
              >
                <Crown className="h-3.5 w-3.5" />
                Director Asociado
              </a>
            </div>
            <p className="text-white/50 text-sm">
              {t('footer.slogan')}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/consultoria/iso-9001" className="hover:text-white transition-colors">{t('footer.qualityMgmt')}</Link></li>
              <li><Link to="/consultoria/iso-14001" className="hover:text-white transition-colors">{t('footer.envConsulting')}</Link></li>
              <li><Link to="/consultoria/iso-22000" className="hover:text-white transition-colors">{t('footer.foodSafety')}</Link></li>
              <li><Link to="/consultoria/iso-45001" className="hover:text-white transition-colors">{t('footer.workSafety')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link to="/red-oficinas" className="hover:text-white transition-colors">{t('nav.offices')}</Link></li>
              <li><Link to="/catalogo-cursos" className="hover:text-white transition-colors">{t('footer.courseCatalog')}</Link></li>
              <li><Link to="/desarrollo-software" className="hover:text-white transition-colors">{t('footer.softwareDev')}</Link></li>
              <li><Link to="/inscripcion" className="hover:text-white transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">{t('footer.newsletter')}</h4>
            <p className="text-white/50 text-sm mb-3">
              {t('footer.newsletterDesc')}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder={t('footer.emailPlaceholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-primary"
              />
              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {isLoading ? t('footer.sending') : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    {t('footer.subscribe')}
                  </>
                )}
              </Button>
            </form>
          </div>
          
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">{t('footer.followUs')}</h4>
            <div className="flex gap-3 flex-wrap">
              <a
                href="https://wa.me/34614239420"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200"
                aria-label="WhatsApp"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/mingroup/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://www.facebook.com/min.com8"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/mgmingroup/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.youtube.com/@MauricioOhaco"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200"
                aria-label="YouTube"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>
        </Reveal3D>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-white/40">
          <p>© 2008 MINGROUP. Todos los derechos reservados. · <a href="/terminos-y-condiciones/" className="underline hover:text-white">Términos y Condiciones</a></p>
        </div>
      </div>
    </footer>
  );
};
