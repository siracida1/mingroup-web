import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { ContactFormCard } from "@/components/ContactFormCard";
import { SEOHead } from "@/components/SEOHead";
import { CheckCircle, FileText, Target } from "lucide-react";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";

interface ConsultingServicePageProps {
  theme?: 'quality-blue' | 'sustainability-green' | 'health-gray' | 'food-safety-orange' | 'risk-compliance-red' | 'cybersecurity-purple';
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  services: string[];
  norm?: string;
  heroImage?: string;
  youtubeVideoId?: string;
  seoKeywords?: string[];
  extraSections?: React.ReactNode;
}

export const ConsultingServicePage = ({
  theme = 'quality-blue',
  title,
  subtitle,
  description,
  benefits,
  services,
  norm,
  heroImage,
  youtubeVideoId,
  seoKeywords = [],
  extraSections
}: ConsultingServicePageProps) => {
  const pageTitle = norm ? `${title} ${norm} | MG Consultoría` : `${title} | MG Consultoría`;
  const metaDescription = `${description.substring(0, 155)}...`;
  const defaultKeywords = ['consultoría', 'certificación', 'sistemas de gestión', 'MG Consultoría', 'México', 'Latinoamérica'];
  const allKeywords = [...seoKeywords, ...defaultKeywords].join(', ');
  
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": title,
    "description": description,
    "provider": {
      "@type": "Organization",
      "name": "MG Consultoría",
      "url": "https://mgconsultoria.com"
    },
    "serviceType": norm || "Consultoría en Sistemas de Gestión",
    "areaServed": {
      "@type": "Place",
      "name": "México y Latinoamérica"
    }
  };
  
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `¿Qué es ${norm || title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": description
        }
      },
      {
        "@type": "Question",
        "name": `¿Cuáles son los beneficios de implementar ${norm || title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": benefits.join('. ')
        }
      }
    ]
  };
  const badgeClasses = {
    'quality-blue': 'bg-quality-blue',
    'sustainability-green': 'bg-sustainability-green',
    'health-gray': 'bg-health-gray',
    'food-safety-orange': 'bg-food-safety-orange',
    'risk-compliance-red': 'bg-risk-compliance-red',
    'cybersecurity-purple': 'bg-cybersecurity-purple'
  };

  const iconClasses = {
    'quality-blue': 'text-quality-blue',
    'sustainability-green': 'text-sustainability-green',
    'health-gray': 'text-health-gray',
    'food-safety-orange': 'text-food-safety-orange',
    'risk-compliance-red': 'text-risk-compliance-red',
    'cybersecurity-purple': 'text-cybersecurity-purple'
  };
  return (
    <>
      <SEOHead
        title={pageTitle}
        description={metaDescription}
        keywords={allKeywords}
        structuredData={{ "@graph": [serviceSchema, faqSchema] }}
      />
      <div className="min-h-screen">
        <Navigation />

      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        {heroImage && (
          <>
            <ParallaxLayer className="absolute inset-0" speed={0.2}>
              <div
                className="absolute inset-0 opacity-[0.45] dark:opacity-[0.5]"
                style={{
                  backgroundImage: `url(${heroImage})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </ParallaxLayer>
            <div className="absolute inset-0 bg-gradient-to-t from-white/25 dark:from-black/25 to-transparent" />
          </>
        )}
        <div className="container mx-auto px-6 relative z-10">
          <div className={heroImage ? "grid md:grid-cols-2 gap-12 items-center" : ""}>
          <div className={heroImage ? "" : "max-w-3xl"}>
            {norm && (
              <div className={`inline-flex items-center ${badgeClasses[theme]} text-white text-xs font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full mb-5`}>
                {norm}
              </div>
            )}
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">{title}</h1>
            <p className="text-xl md:text-2xl text-[#6e6e73] dark:text-[#a1a1a6]">{subtitle}</p>
          </div>
          {heroImage && (
            <img
              src={heroImage}
              alt={title}
              className="w-full aspect-[4/3] object-cover rounded-[28px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.3)]"
            />
          )}
          </div>
        </div>
      </section>

      {/* YouTube Video Section */}
      {youtubeVideoId && (
        <section className="py-16 bg-[#f5f5f7] dark:bg-[#1d1d1f]">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="relative w-full aspect-video rounded-[28px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${youtubeVideoId}?rel=0&modestbranding=1&showinfo=0&controls=1&disablekb=0&fs=1&iv_load_policy=3&cc_load_policy=0`}
                  title="Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2">
              <div className="max-w-none">
                <h2 className="text-3xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white">Descripción del Servicio</h2>
                <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-10 leading-relaxed">{description}</p>

                <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white flex items-center gap-2">
                  <Target className={`w-6 h-6 ${iconClasses[theme]}`} />
                  Beneficios
                </h3>
                <ul className="space-y-3 mb-10">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className={`w-5 h-5 ${iconClasses[theme]} flex-shrink-0 mt-1`} />
                      <span className="text-[#6e6e73] dark:text-[#a1a1a6]">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="text-2xl font-semibold tracking-tight mb-5 text-[#1d1d1f] dark:text-white flex items-center gap-2">
                  <FileText className={`w-6 h-6 ${iconClasses[theme]}`} />
                  Nuestros Servicios
                </h3>
                <ul className="space-y-3">
                  {services.map((service, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className={`w-5 h-5 ${iconClasses[theme]} flex-shrink-0 mt-1`} />
                      <span className="text-[#6e6e73] dark:text-[#a1a1a6]">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="md:col-span-1">
              <ContactFormCard serviceName={title} />
            </div>
          </div>
        </div>
      </section>

        {extraSections}
        <Footer />
        <BackToHome />
      </div>
    </>
  );
};
