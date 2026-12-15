import { Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { Building2, Users, Briefcase, Globe2, Target, TrendingUp, MapPin, ArrowRight } from "lucide-react";
import teamMeeting from "@/assets/team-meeting.png";
import redOficinas from "@/assets/red-oficinas.png";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";

const RedOficinas = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white">
                Presente su Candidatura a Director/a Asociado
              </h1>
              <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
                Contamos con una red mundial de oficinas y colaboradores ubicadas en Europa y América,
                que colabora estrechamente con numerosas empresas y organizaciones nacionales e internacionales
                en la permanente búsqueda de la mejora competitiva y la excelencia empresarial.
              </p>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="relative w-full rounded-[28px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/0lQ922XLhL8?controls=0&modestbranding=1&rel=0&showinfo=0"
                  title="Video Red de Oficinas MINGROUP"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="container mx-auto px-4">
            <StaggerGroup className="grid md:grid-cols-4 gap-8 text-center" stagger={0.08}>
              <StaggerItem>
                <Tilt3D max={10} className="h-full">
                  <div className="h-full">
                    <Globe2 className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <div className="text-4xl font-semibold tracking-tight text-foreground mb-2">3+</div>
                    <div className="text-muted-foreground">Presencia Directa en Países</div>
                  </div>
                </Tilt3D>
              </StaggerItem>
              <StaggerItem>
                <Tilt3D max={10} className="h-full">
                  <div className="h-full">
                    <Building2 className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <div className="text-4xl font-semibold tracking-tight text-foreground mb-2">3+</div>
                    <div className="text-muted-foreground">Clientes en Países</div>
                  </div>
                </Tilt3D>
              </StaggerItem>
              <StaggerItem>
                <Tilt3D max={10} className="h-full">
                  <div className="h-full">
                    <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <div className="text-4xl font-semibold tracking-tight text-foreground mb-2">20+</div>
                    <div className="text-muted-foreground">Profesionales</div>
                  </div>
                </Tilt3D>
              </StaggerItem>
              <StaggerItem>
                <Tilt3D max={10} className="h-full">
                  <div className="h-full">
                    <Briefcase className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <div className="text-4xl font-semibold tracking-tight text-foreground mb-2">750+</div>
                    <div className="text-muted-foreground">Clientes</div>
                  </div>
                </Tilt3D>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* Description Section */}
        <section className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src={teamMeeting}
                  alt="Equipo profesional de Mingroup"
                  className="rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full h-auto"
                />
              </div>
              <div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Dentro de su ambicioso proyecto de expansión global, MINGROUP selecciona profesionales de
                  excelente trayectoria en los ámbitos directivo, comercial y/o técnico para perfil de
                  Director/a Asociado/a.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  La persona seleccionada dirigirá, formando parte del Grupo Directivo y Empresarial de la
                  Red MINGROUP y tras un intenso proceso selectivo y formativo, la puesta en marcha, dirección
                  del negocio y prestación de todos los servicios MINGROUP, bajo el exclusivo y exitoso modelo
                  de la marca.
                </p>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  Una oficina MINGROUP es una iniciativa empresarial liderada por una persona que se adhiere a
                  MINGROUP mediante un acuerdo de franquicia para desarrollar un negocio en el ámbito de
                  consultoría normativa y la capacitación especializada.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center mb-6 text-foreground">
              Nuestra Red de Oficinas Asociadas
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Presencia internacional en España y Argentina con oficinas estratégicamente ubicadas
              para ofrecer el mejor servicio a nuestros clientes.
            </p>
            <div className="max-w-5xl mx-auto flex justify-center">
              <img
                src={redOficinas}
                alt="Red de oficinas Mingroup"
                className="rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full h-auto"
              />
            </div>
            <div className="mt-8 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="bg-background p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-4 text-primary">España</h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Barcelona
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    Valencia
                  </li>
                </ul>
              </div>
              <div className="bg-background p-6 rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)]">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-4 text-primary">Argentina</h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    Buenos Aires
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    Córdoba
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    Rosario
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    Mendoza
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    La Plata
                  </li>
                </ul>
              </div>
            </div>

            {/* Próximamente */}
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 bg-primary/10 px-6 py-3 rounded-full">
                <Globe2 className="w-5 h-5 text-primary" />
                <span className="text-lg font-semibold tracking-tight text-primary">Próximamente: México y Brasil</span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center mb-12 text-foreground">
              Servicios Centrales a toda la RED
            </h2>
            <StaggerGroup className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto" stagger={0.06}>
              <StaggerItem>
                <Tilt3D max={8} className="h-full">
                  <div className="h-full text-center p-6 bg-background rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300">
                    <Target className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-foreground">Metodologías</h3>
                    <p className="text-muted-foreground">Técnicas y comerciales</p>
                  </div>
                </Tilt3D>
              </StaggerItem>
              <StaggerItem>
                <Tilt3D max={8} className="h-full">
                  <div className="h-full text-center p-6 bg-background rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300">
                    <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-foreground">Tutorización</h3>
                    <p className="text-muted-foreground">y Soporte</p>
                  </div>
                </Tilt3D>
              </StaggerItem>
              <StaggerItem>
                <Tilt3D max={8} className="h-full">
                  <div className="h-full text-center p-6 bg-background rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300">
                    <TrendingUp className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-foreground">Marketing Estratégico</h3>
                    <p className="text-muted-foreground">y de Posicionamiento</p>
                  </div>
                </Tilt3D>
              </StaggerItem>
              <StaggerItem>
                <Tilt3D max={8} className="h-full">
                  <div className="h-full text-center p-6 bg-background rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300">
                    <Briefcase className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-foreground">Formación</h3>
                    <p className="text-muted-foreground">Continua</p>
                  </div>
                </Tilt3D>
              </StaggerItem>
              <StaggerItem>
                <Tilt3D max={8} className="h-full">
                  <div className="h-full text-center p-6 bg-background rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300">
                    <Building2 className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-foreground">Herramientas</h3>
                    <p className="text-muted-foreground">Informáticas de Gestión</p>
                  </div>
                </Tilt3D>
              </StaggerItem>
              <StaggerItem>
                <Tilt3D max={8} className="h-full">
                  <div className="h-full text-center p-6 bg-background rounded-3xl border border-black/5 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] transition-all duration-300">
                    <Globe2 className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl md:text-2xl font-semibold tracking-tight mb-2 text-foreground">Desarrollo</h3>
                    <p className="text-muted-foreground">e Innovación</p>
                  </div>
                </Tilt3D>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-32 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 text-foreground">
                Participa en el Proceso de Selección
              </h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                El formulario de candidatura a Director/a Asociado se gestiona desde nuestra página dedicada, con
                toda la información sobre el modelo de negocio y las dos vías de acceso a la red.
              </p>
              <Link
                to="/red-mg-consultores#solicitar-info"
                className="inline-flex items-center gap-2 rounded-full bg-[#0071e3] hover:bg-[#0077ED] text-white font-semibold text-base px-8 py-4 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Presentar mi Candidatura
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default RedOficinas;
