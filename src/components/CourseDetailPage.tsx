import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { SEOHead } from "@/components/SEOHead";
import { CheckCircle2, Clock, Award, BookOpen } from "lucide-react";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { StaggerGroup, StaggerItem } from "@/components/motion/Reveal3D";
import { Tilt3D } from "@/components/motion/Tilt3D";

interface CourseDetailPageProps {
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  duration?: string;
  objectives: string[];
  program: string[];
  targetAudience: string;
  requirements?: string;
  certification?: string;
  theme?: 'quality-blue' | 'sustainability-green' | 'health-gray' | 'food-safety-orange' | 'risk-compliance-red' | 'cybersecurity-purple';
  heroImage?: string;
  seoKeywords?: string[];
}

export const CourseDetailPage = ({
  title,
  subtitle,
  description,
  icon,
  duration,
  objectives,
  program,
  targetAudience,
  requirements,
  certification,
  theme = 'quality-blue',
  heroImage,
  seoKeywords = []
}: CourseDetailPageProps) => {
  const pageTitle = `${title} | Formación MG Consultoría`;
  const metaDescription = `${description.substring(0, 155)}...`;
  const defaultKeywords = ['formación', 'curso', 'certificación', 'capacitación', 'MG Consultoría', 'México', 'Latinoamérica'];
  const allKeywords = [...seoKeywords, ...defaultKeywords].join(', ');
  
  // Schema.org Course structured data
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": title,
    "description": description,
    "provider": {
      "@type": "Organization",
      "name": "MG Consultoría",
      "url": "https://mgconsultoria.com",
      "sameAs": [
        "https://www.linkedin.com/company/mingroup/",
        "https://www.instagram.com/mgmingroup/"
      ]
    },
    "courseCode": title.replace(/\s+/g, '-').toUpperCase(),
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "online",
      "duration": duration || "Variable"
    },
    "audience": {
      "@type": "Audience",
      "audienceType": targetAudience
    },
    "teaches": objectives.join(', '),
    "syllabusSections": program.map((module, index) => ({
      "@type": "Syllabus",
      "name": `Módulo ${index + 1}: ${module}`
    })),
    "educationalCredentialAwarded": certification || "Certificado de finalización"
  };

  // FAQ Schema for course details
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `¿Qué aprenderé en el curso ${title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": objectives.slice(0, 3).join('. ')
        }
      },
      {
        "@type": "Question",
        "name": `¿A quién está dirigido el curso ${title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": targetAudience
        }
      },
      {
        "@type": "Question",
        "name": `¿Qué certificación obtendré al completar ${title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": certification || "Certificado oficial de MG Consultoría avalando la formación recibida."
        }
      }
    ]
  };
  const themeClasses = {
    'quality-blue': { accent: 'text-quality-blue', bg: 'bg-quality-blue', bgLight: 'bg-quality-blue-light' },
    'sustainability-green': { accent: 'text-sustainability-green', bg: 'bg-sustainability-green', bgLight: 'bg-sustainability-green-light' },
    'health-gray': { accent: 'text-health-gray', bg: 'bg-health-gray', bgLight: 'bg-health-gray-light' },
    'food-safety-orange': { accent: 'text-food-safety-orange', bg: 'bg-food-safety-orange', bgLight: 'bg-food-safety-orange-light' },
    'risk-compliance-red': { accent: 'text-risk-compliance-red', bg: 'bg-risk-compliance-red', bgLight: 'bg-risk-compliance-red-light' },
    'cybersecurity-purple': { accent: 'text-cybersecurity-purple', bg: 'bg-cybersecurity-purple', bgLight: 'bg-cybersecurity-purple-light' }
  };

  const currentTheme = themeClasses[theme];
  return (
    <>
      <SEOHead
        title={pageTitle}
        description={metaDescription}
        keywords={allKeywords}
        structuredData={{ "@graph": [courseSchema, faqSchema] }}
      />
      <div className="min-h-screen">
        <Navigation />

      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        {heroImage && (
          <>
            <ParallaxLayer className="absolute inset-0" speed={0.2}>
              <div
                className="absolute inset-0 bg-cover bg-center opacity-[0.45] dark:opacity-[0.5]"
                style={{ backgroundImage: `url(${heroImage})` }}
              />
            </ParallaxLayer>
            <div className="absolute inset-0 bg-gradient-to-t from-white/25 dark:from-black/25 to-transparent" />
          </>
        )}
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <div className={`w-14 h-14 rounded-2xl ${currentTheme.bg} flex items-center justify-center text-white mb-6 [&_svg]:w-7 [&_svg]:h-7`}>
              {icon}
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white">{title}</h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6] mb-5">
              {subtitle}
            </p>
            {duration && (
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#1d1d1f] dark:text-white bg-[#f5f5f7] dark:bg-white/10 px-4 py-2 rounded-full">
                <Clock className="w-4 h-4" />
                <span>{duration}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-10">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white">Descripción del Curso</h2>
                <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed">
                  {description}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white flex items-center gap-2">
                  <CheckCircle2 className={`w-6 h-6 ${currentTheme.accent}`} />
                  Objetivos del Curso
                </h3>
                <ul className="space-y-3">
                  {objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className={`mt-1 w-2 h-2 rounded-full ${currentTheme.bg} flex-shrink-0`} />
                      <span className="text-[#6e6e73] dark:text-[#a1a1a6]">{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white flex items-center gap-2">
                  <BookOpen className={`w-6 h-6 ${currentTheme.accent}`} />
                  Programa Formativo
                </h3>
                <StaggerGroup className="grid gap-3" stagger={0.06}>
                  {program.map((module, index) => (
                    <StaggerItem key={index}>
                      <Tilt3D max={6} className="h-full">
                        <div className={`p-4 ${currentTheme.bgLight} rounded-2xl`}>
                          <div className="flex items-start gap-3">
                            <span className={`font-semibold ${currentTheme.accent}`}>Módulo {index + 1}</span>
                            <span className="text-[#1d1d1f] dark:text-white">{module}</span>
                          </div>
                        </div>
                      </Tilt3D>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white">Dirigido a</h3>
                <p className="text-[#6e6e73] dark:text-[#a1a1a6] bg-[#f5f5f7] dark:bg-[#1d1d1f] p-5 rounded-2xl">
                  {targetAudience}
                </p>
              </div>

              {requirements && (
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white">Requisitos</h3>
                  <p className="text-[#6e6e73] dark:text-[#a1a1a6] bg-[#f5f5f7] dark:bg-[#1d1d1f] p-5 rounded-2xl">
                    {requirements}
                  </p>
                </div>
              )}

              {certification && (
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight mb-4 text-[#1d1d1f] dark:text-white flex items-center gap-2">
                    <Award className={`w-6 h-6 ${currentTheme.accent}`} />
                    Certificación
                  </h3>
                  <p className={`text-[#1d1d1f] dark:text-white ${currentTheme.bgLight} p-5 rounded-2xl`}>
                    {certification}
                  </p>
                </div>
              )}
            </div>

            <div className="md:col-span-1">
              <div className="sticky top-4">
                <ContactFormCard serviceName={title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToHome />
      </div>
    </>
  );
};
