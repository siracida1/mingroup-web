import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { 
  Users, 
  Award, 
  Globe, 
  Briefcase, 
  Target, 
  HandshakeIcon,
  Building2,
  TrendingUp,
  CheckCircle,
  MapPin,
  FileText,
  Rocket
} from "lucide-react";

// Import images
import franchiseHero from "@/assets/franchise-hero.jpg";
import franchiseTeam from "@/assets/franchise-team.jpg";
import franchiseGlobal from "@/assets/franchise-global.jpg";
import franchisePartnership from "@/assets/franchise-partnership.jpg";

const FranquiciasExpansion = () => {
  const { t } = useLanguage();

  const characteristics = [
    {
      icon: Award,
      title: t('franchises.experience'),
      description: t('franchises.experienceDesc')
    },
    {
      icon: Users,
      title: t('franchises.team'),
      description: t('franchises.teamDesc')
    },
    {
      icon: Briefcase,
      title: t('franchises.resources'),
      description: t('franchises.resourcesDesc')
    },
    {
      icon: HandshakeIcon,
      title: t('franchises.agreements'),
      description: t('franchises.agreementsDesc')
    },
    {
      icon: Target,
      title: t('franchises.dedication'),
      description: t('franchises.dedicationDesc')
    }
  ];

  const contributions = [
    {
      icon: Users,
      title: t('franchises.teamContrib'),
      description: t('franchises.teamContribDesc')
    },
    {
      icon: Award,
      title: t('franchises.trajectory'),
      description: t('franchises.trajectoryDesc')
    },
    {
      icon: MapPin,
      title: t('franchises.geographic'),
      description: t('franchises.geographicDesc')
    },
    {
      icon: Globe,
      title: t('franchises.resourcesContrib'),
      description: t('franchises.resourcesContribDesc')
    },
    {
      icon: TrendingUp,
      title: t('franchises.successCases'),
      description: t('franchises.successCasesDesc')
    }
  ];

  const services = [
    {
      icon: FileText,
      title: t('franchises.service1'),
      description: t('franchises.service1Desc')
    },
    {
      icon: Target,
      title: t('franchises.service2'),
      description: t('franchises.service2Desc')
    },
    {
      icon: Building2,
      title: t('franchises.service3'),
      description: t('franchises.service3Desc')
    },
    {
      icon: Rocket,
      title: t('franchises.service4'),
      description: t('franchises.service4Desc')
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={franchiseHero} 
            alt="Franchise expansion" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/40"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-foreground mb-6 leading-tight">
              {t('franchises.title')}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              {t('franchises.heroDescription')}
            </p>
            <Link to="/inscripcion">
              <Button size="lg" className="text-lg px-8 py-6">
                {t('franchises.cta')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction Section with Image */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('franchises.intro1')}
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {t('franchises.intro2')}
              </p>
              <p className="text-xl text-foreground font-semibold tracking-tight">
                {t('franchises.intro3')}
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/10 rounded-[28px] transform rotate-3"></div>
              <img
                src={franchiseTeam}
                alt="Professional consulting team"
                className="relative rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full object-cover aspect-square"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Characteristics Section */}
      <section className="py-24 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center text-foreground mb-4">
              {t('franchises.characteristicsTitle')}
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-lg">
              {t('franchises.characteristicsSubtitle')}
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {characteristics.map((item, index) => (
                <Card key={index} className="border-black/5 dark:border-white/10 hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 bg-background">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mb-4 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
                      <item.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl tracking-tight">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Section with Image */}
      <section className="py-24 md:py-32 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-[28px] transform -rotate-2"></div>
                <img
                  src={franchiseGlobal}
                  alt="Global franchise network"
                  className="relative rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground mb-4">
                {t('franchises.contributionsTitle')}
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                {t('franchises.contributionsSubtitle')}
              </p>

              <div className="space-y-4">
                {contributions.slice(0, 3).map((item, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-2xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold tracking-tight text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contributions Grid */}
      <section className="py-24 md:py-32 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {contributions.slice(3).map((item, index) => (
                <Card key={index} className="border-black/5 dark:border-white/10 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] transition-shadow bg-gradient-to-br from-background to-secondary/20">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-lg tracking-tight">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center text-foreground mb-4">
              {t('franchises.servicesTitle')}
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto text-lg">
              {t('franchises.servicesSubtitle')}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div key={index} className="flex gap-5 p-8 bg-background rounded-3xl border border-black/5 dark:border-white/10 hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
                      <service.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why MG Section with Image */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground mb-8">
                  {t('franchises.whyMG')}
                </h2>

                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {t('franchises.whyMGDesc1')}
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  {t('franchises.whyMGDesc2')}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    t('franchises.benefit1'),
                    t('franchises.benefit2'),
                    t('franchises.benefit3'),
                    t('franchises.benefit4')
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 rounded-2xl bg-primary/5 hover:bg-primary/10 transition-colors">
                      <CheckCircle className="w-6 h-6 text-primary flex-shrink-0" />
                      <span className="text-foreground font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary/15 to-secondary/15 rounded-[28px] transform rotate-2"></div>
                <img
                  src={franchisePartnership}
                  alt="Business partnership"
                  className="relative rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full object-cover aspect-square"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "17+", label: "Años de experiencia" },
                { number: "30+", label: "Profesionales" },
                { number: "3", label: "Países" },
                { number: "500+", label: "Proyectos exitosos" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-semibold tracking-tight text-primary mb-2">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-primary via-primary/90 to-primary/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-primary-foreground mb-6">
            {t('franchises.ctaTitle')}
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            {t('franchises.ctaDescription')}
          </p>
          <Link to="/inscripcion">
            <Button size="lg" variant="secondary" className="text-lg px-10 py-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.35)] hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] transition-all">
              {t('franchises.ctaButton')}
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FranquiciasExpansion;
