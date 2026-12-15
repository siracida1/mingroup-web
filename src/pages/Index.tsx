import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { SoftwareSummary } from "@/components/SoftwareSummary";
import { Statistics } from "@/components/Statistics";
import { AutomationSummary } from "@/components/AutomationSummary";
import { CertifiersCarousel } from "@/components/CertifiersCarousel";
import { Contact } from "@/components/Contact";
import { CyberHome } from "@/components/CyberHome";
import { Footer } from "@/components/Footer";
import { BackToHome } from "@/components/BackToHome";
import { SEOHead, organizationSchema, consultingServicesSchema, faqSchema } from "@/components/SEOHead";

const Index = () => {
  // Combinar schemas para la página principal
  const homePageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema,
      consultingServicesSchema,
      faqSchema,
      {
        "@type": "WebPage",
        "@id": "https://mingroup.es/#webpage",
        "url": "https://mingroup.es/",
        "name": "Mingroup | Consultoría Internacional en Sistemas de Gestión ISO",
        "description": "Firma internacional líder en consultoría, formación y auditoría de sistemas de gestión ISO",
        "isPartOf": {
          "@id": "https://mingroup.es/#website"
        },
        "about": {
          "@id": "https://mingroup.es/#organization"
        },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": "https://mingroup.es/og-image.jpg"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://mingroup.es/#website",
        "url": "https://mingroup.es/",
        "name": "Mingroup",
        "description": "Consultoría Internacional en Sistemas de Gestión ISO",
        "publisher": {
          "@id": "https://mingroup.es/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://mingroup.es/?s={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <>
      <SEOHead 
        canonical="/"
        structuredData={homePageSchema}
      />
      <div className="min-h-screen">
        <header role="banner">
          <Navigation />
        </header>
        
        <main role="main" id="main-content">
          {/* Hero Section - Primera impresión */}
          <Hero />
          
          {/* Servicios principales - Áreas de especialización */}
          <section aria-labelledby="services-heading">
            <Services />
          </section>
          
          {/* Sobre nosotros - Credenciales y experiencia */}
          <section aria-labelledby="about-heading">
            <About />
          </section>
          
          {/* Ciberseguridad para pymes */}
          <CyberHome />

          {/* Software - Soluciones tecnológicas */}
          <section aria-labelledby="software-heading">
            <SoftwareSummary />
          </section>
          
          {/* Estadísticas - Prueba social */}
          <section aria-labelledby="stats-heading">
            <Statistics />
          </section>
          
          {/* Automatización - Servicios digitales */}
          <section aria-labelledby="automation-heading">
            <AutomationSummary />
          </section>
          
          {/* Certificadores - Partners y credibilidad */}
          <aside aria-label="Organismos certificadores asociados">
            <CertifiersCarousel />
          </aside>
          
          {/* Contacto - Llamada a la acción */}
          <section aria-labelledby="contact-heading">
            <Contact />
          </section>
        </main>
        
        <footer role="contentinfo">
          <Footer />
        </footer>
        
        <BackToHome />
      </div>
    </>
  );
};

export default Index;