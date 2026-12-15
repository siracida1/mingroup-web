import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  noIndex?: boolean;
  structuredData?: object;
}

const defaultTitle = "Mingroup | Consultoría Internacional en Sistemas de Gestión ISO";
const defaultDescription = "Mingroup es la firma internacional líder en consultoría, formación y auditoría de sistemas de gestión ISO. Especialistas en ISO 9001, ISO 14001, ISO 45001, ISO 27001, seguridad alimentaria y cumplimiento normativo.";
const defaultKeywords = "consultoría ISO, sistemas de gestión, ISO 9001, ISO 14001, ISO 45001, ISO 27001, ISO 22000, seguridad alimentaria, auditoría, formación ISO, cumplimiento normativo, certificación ISO, Mingroup";
const siteUrl = "https://mingroup.es";

export const SEOHead = ({
  title = defaultTitle,
  description = defaultDescription,
  keywords = defaultKeywords,
  canonical,
  ogType = "website",
  ogImage = "/og-image.jpg",
  noIndex = false,
  structuredData,
}: SEOHeadProps) => {
  const fullTitle = title === defaultTitle ? title : `${title} | Mingroup`;
  const canonicalUrl = canonical ? `${siteUrl}${canonical}` : siteUrl;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl} />
      
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${siteUrl}${ogImage}`} />
      <meta property="og:locale" content="es_ES" />
      <meta property="og:site_name" content="Mingroup" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}${ogImage}`} />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
};

// Datos estructurados predefinidos para la organización
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Mingroup",
  "alternateName": "MG Consultoría",
  "url": "https://mingroup.es",
  "logo": "https://mingroup.es/logo.png",
  "description": "Firma internacional líder en consultoría, formación y auditoría de sistemas de gestión ISO",
  "foundingDate": "2007",
  "sameAs": [
    "https://www.linkedin.com/company/mingroup",
    "https://twitter.com/mingroup"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "ES"
  },
  "areaServed": ["ES", "MX", "AR", "CO", "PE", "CL"],
  "knowsAbout": [
    "ISO 9001",
    "ISO 14001", 
    "ISO 45001",
    "ISO 27001",
    "ISO 22000",
    "ISO 37001",
    "ISO 37301",
    "Sistemas de Gestión de Calidad",
    "Gestión Ambiental",
    "Seguridad y Salud Ocupacional",
    "Seguridad de la Información",
    "Seguridad Alimentaria",
    "Cumplimiento Normativo",
    "Auditoría de Sistemas"
  ]
};

// Schema para servicios de consultoría
export const consultingServicesSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Mingroup - Consultoría en Sistemas de Gestión ISO",
  "description": "Servicios de consultoría especializada en implementación y certificación de normas ISO",
  "url": "https://mingroup.es",
  "priceRange": "$$",
  "serviceType": [
    "Consultoría ISO 9001 - Gestión de Calidad",
    "Consultoría ISO 14001 - Gestión Ambiental",
    "Consultoría ISO 45001 - Seguridad y Salud Ocupacional",
    "Consultoría ISO 27001 - Seguridad de la Información",
    "Consultoría ISO 22000 - Seguridad Alimentaria",
    "Consultoría ISO 37001 - Sistema Antisoborno",
    "Consultoría ISO 37301 - Cumplimiento Normativo",
    "Auditoría de Sistemas de Gestión",
    "Formación y Capacitación ISO"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Servicios de Consultoría ISO",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Implementación ISO 9001",
          "description": "Consultoría para implementar Sistema de Gestión de Calidad ISO 9001:2015"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Implementación ISO 14001",
          "description": "Consultoría para implementar Sistema de Gestión Ambiental ISO 14001:2015"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Implementación ISO 45001",
          "description": "Consultoría para implementar Sistema de Gestión de Seguridad y Salud ISO 45001:2018"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Implementación ISO 27001",
          "description": "Consultoría para implementar Sistema de Gestión de Seguridad de la Información ISO 27001"
        }
      }
    ]
  }
};

// Schema para cursos de formación
export const trainingCoursesSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "Mingroup - Centro de Formación ISO",
  "description": "Formación profesional en sistemas de gestión y normas ISO",
  "url": "https://mingroup.es/catalogo-cursos",
  "hasCredential": [
    {
      "@type": "EducationalOccupationalCredential",
      "credentialCategory": "Certificación Profesional",
      "name": "Auditor Interno ISO"
    }
  ]
};

// Schema FAQ para preguntas frecuentes
export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Qué es la certificación ISO 9001?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ISO 9001 es la norma internacional que especifica los requisitos para un sistema de gestión de calidad. Las organizaciones utilizan esta norma para demostrar su capacidad de proporcionar productos y servicios que cumplan los requisitos del cliente y los reglamentarios aplicables."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cuánto tiempo toma implementar un sistema de gestión ISO?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El tiempo de implementación varía según el tamaño de la organización y la complejidad de sus procesos. Típicamente, una implementación ISO puede tomar entre 3 y 12 meses, dependiendo de la norma específica y el nivel de madurez organizacional."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué beneficios ofrece la consultoría ISO de Mingroup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Mingroup ofrece más de 17 años de experiencia, un equipo multidisciplinar de consultores certificados, presencia internacional en España, México y Argentina, y un historial probado de certificaciones exitosas en múltiples industrias."
      }
    }
  ]
};

export default SEOHead;