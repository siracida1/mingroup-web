import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { Link } from "react-router-dom";
import {
  Award,
  Leaf,
  Heart,
  UtensilsCrossed,
  Shield,
  Building2,
  Search,
  Users,
  TrendingUp,
  Lock,
  Video,
  Clock,
  CheckCircle,
  GraduationCap,
  Headphones
} from "lucide-react";
import consultorProfessional from "@/assets/consultant-professional.png";
import directoresAsociados from "@/assets/directores-asociados.png";
import { Tilt3D } from "@/components/motion/Tilt3D";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";

const courseCategories = [
  {
    title: "Calidad y Excelencia",
    icon: Award,
    link: "/formacion/calidad-excelencia",
    description: "Sistemas de gestión de calidad y mejora continua"
  },
  {
    title: "Sostenibilidad",
    icon: Leaf,
    link: "/formacion/sostenibilidad",
    description: "Gestión ambiental y energética sostenible"
  },
  {
    title: "Health Management",
    icon: Heart,
    link: "/formacion/health-management",
    description: "Seguridad y salud en el trabajo"
  },
  {
    title: "Seguridad e Inocuidad Alimentaria",
    icon: UtensilsCrossed,
    link: "/formacion/seguridad-alimentaria",
    description: "Sistemas de gestión de inocuidad alimentaria"
  },
  {
    title: "Riesgos y Cumplimiento",
    icon: Shield,
    link: "/formacion/riesgos-cumplimiento",
    description: "Gestión de riesgos y cumplimiento normativo"
  },
  {
    title: "Gestión Empresarial",
    icon: Building2,
    link: "/formacion/gestion-empresarial",
    description: "Administración y gestión organizacional"
  },
  {
    title: "Auditorías de Sistemas",
    icon: Search,
    link: "/formacion/auditorias",
    description: "Formación de auditores internos y externos"
  },
  {
    title: "Ventas y Atención al Cliente",
    icon: Users,
    link: "/formacion/ventas-atencion",
    description: "Técnicas de ventas y servicio al cliente"
  },
  {
    title: "Marketing",
    icon: TrendingUp,
    link: "/formacion/marketing",
    description: "Estrategias de marketing digital y tradicional"
  },
  {
    title: "Cybersecurity Solutions",
    icon: Lock,
    link: "/formacion/cybersecurity",
    description: "Seguridad de la información y ciberseguridad"
  }
];

const FormacionVirtual = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white">
                Formación Virtual Especializada
              </h1>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-4 leading-relaxed">
                Accede a programas de formación online diseñados por expertos, con metodología práctica
                y orientada a resultados.
              </p>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-8 leading-relaxed">
                Certificaciones reconocidas internacionalmente y acompañamiento personalizado
                por nuestros asesores académicos.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#1d1d1f] dark:text-white bg-[#f5f5f7] dark:bg-white/10 px-4 py-2 rounded-full">
                  <Video className="w-4 h-4 text-[#0071e3]" />
                  <span>100% Online</span>
                </div>
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#1d1d1f] dark:text-white bg-[#f5f5f7] dark:bg-white/10 px-4 py-2 rounded-full">
                  <Clock className="w-4 h-4 text-[#0071e3]" />
                  <span>Acceso 24/7</span>
                </div>
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[#1d1d1f] dark:text-white bg-[#f5f5f7] dark:bg-white/10 px-4 py-2 rounded-full">
                  <GraduationCap className="w-4 h-4 text-[#0071e3]" />
                  <span>Certificado</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src={consultorProfessional}
                alt="Formación Virtual Profesional"
                className="rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Asesores Académicos Section */}
      <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src={directoresAsociados}
                alt="Asesores Académicos"
                className="rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)] w-full"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white">
                Nuestros Asesores Académicos
              </h2>
              <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-6 leading-relaxed">
                Contamos con un equipo de profesionales altamente cualificados que te acompañarán
                durante todo tu proceso formativo.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">Orientación Personalizada</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                      Asesoramiento individualizado para diseñar tu plan de formación ideal
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">Seguimiento Continuo</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                      Apoyo constante durante toda tu experiencia de aprendizaje
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">Expertos en la Industria</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                      Profesionales con amplia experiencia en consultoría y formación
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Headphones className="w-6 h-6 text-[#0071e3] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-[#1d1d1f] dark:text-white mb-1">Soporte Técnico</h4>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                      Asistencia técnica disponible para resolver cualquier duda
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-24 md:py-32 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-center mb-4 text-[#1d1d1f] dark:text-white">
            Áreas de Formación
          </h2>
          <p className="text-center text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-16 max-w-2xl mx-auto">
            Explora nuestras categorías de cursos especializados, diseñados para impulsar
            tu desarrollo profesional y el de tu organización
          </p>

          <StaggerGroup className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.06}>
            {courseCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <StaggerItem key={index}>
                  <Tilt3D max={8} className="h-full">
                    <Link
                      to={category.link}
                      className="group h-full block bg-white dark:bg-white/[0.04] border border-black/5 dark:border-white/10 rounded-3xl p-6 hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="mb-4 w-14 h-14 rounded-2xl bg-[#f5f5f7] dark:bg-white/10 flex items-center justify-center group-hover:bg-[#0071e3] transition-colors duration-300">
                          <Icon className="w-7 h-7 text-[#0071e3] group-hover:text-white transition-colors duration-300" />
                        </div>
                        <h3 className="text-xl font-semibold tracking-tight mb-2 text-[#1d1d1f] dark:text-white">
                          {category.title}
                        </h3>
                        <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                          {category.description}
                        </p>
                      </div>
                    </Link>
                  </Tilt3D>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 md:py-32 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 text-[#1d1d1f] dark:text-white">
              Ventajas de la Formación Virtual con Mingroup
            </h2>
            <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6]">
              Metodología innovadora que combina flexibilidad, calidad académica y aplicabilidad práctica
            </p>
          </div>
          <StaggerGroup className="grid md:grid-cols-4 gap-8" stagger={0.08}>
            <StaggerItem>
              <Tilt3D max={10} className="h-full">
                <div className="h-full text-center">
                  <div className="text-5xl font-semibold tracking-tight text-[#0071e3] mb-2">100%</div>
                  <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1">Online</p>
                  <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">Aprende desde cualquier lugar</p>
                </div>
              </Tilt3D>
            </StaggerItem>
            <StaggerItem>
              <Tilt3D max={10} className="h-full">
                <div className="h-full text-center">
                  <div className="text-5xl font-semibold tracking-tight text-[#0071e3] mb-2">24/7</div>
                  <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1">Acceso Ilimitado</p>
                  <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">Contenido siempre disponible</p>
                </div>
              </Tilt3D>
            </StaggerItem>
            <StaggerItem>
              <Tilt3D max={10} className="h-full">
                <div className="h-full text-center">
                  <div className="text-5xl font-semibold tracking-tight text-[#0071e3] mb-2">+500</div>
                  <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1">Profesionales</p>
                  <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">Ya certificados</p>
                </div>
              </Tilt3D>
            </StaggerItem>
            <StaggerItem>
              <Tilt3D max={10} className="h-full">
                <div className="h-full text-center">
                  <div className="text-5xl font-semibold tracking-tight text-[#0071e3] mb-2">+15</div>
                  <p className="text-sm font-semibold text-[#1d1d1f] dark:text-white mb-1">Años</p>
                  <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">De experiencia</p>
                </div>
              </Tilt3D>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-32 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6 text-center text-[#1d1d1f] dark:text-white">
              Habla con un Asesor Académico
            </h2>
            <p className="text-center text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-8">
              Nuestros asesores te ayudarán a elegir el programa de formación más adecuado
              para tus objetivos profesionales
            </p>
            <ContactFormCard serviceName="Formación Virtual" />
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
    </div>
  );
};

export default FormacionVirtual;
