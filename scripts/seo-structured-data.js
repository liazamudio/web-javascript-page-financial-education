/**
 * Datos estructurados JSON-LD para Bursatech
 * Mejora el SEO y la comprensión del contenido por motores de búsqueda
 */

// Organización principal
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Bursatech",
  "alternateName": "Bursatech - Educación Financiera",
  "description": "Plataforma líder en educación financiera y análisis bursátil. Aprende análisis fundamental, técnico y programación JavaScript aplicada a finanzas.",
  "url": "https://bursatech.com",
  "logo": {
    "@type": "ImageObject",
    "url": "https://bursatech.com/images/coltech-01.png",
    "width": "300",
    "height": "150"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+52-55-5555-1234",
    "contactType": "Customer Service",
    "availableLanguage": ["Spanish", "English"],
    "areaServed": ["MX", "LATAM"]
  },
  "sameAs": [
    "https://facebook.com/bursatech",
    "https://twitter.com/bursatech",
    "https://linkedin.com/company/bursatech",
    "https://youtube.com/bursatech"
  ],
  "foundingDate": "2020",
  "founders": [
    {
      "@type": "Person",
      "name": "Equipo Bursatech"
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "MX",
    "addressRegion": "CDMX"
  }
};

// Sitio web
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Bursatech",
  "alternateName": "Bursatech - Educación Financiera",
  "url": "https://bursatech.com",
  "description": "Aprende análisis fundamental, análisis técnico, valuación de empresas y programación JavaScript aplicada a finanzas con Bursatech.",
  "publisher": {
    "@type": "Organization",
    "name": "Bursatech"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://bursatech.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  },
  "mainEntity": {
    "@type": "EducationalOrganization",
    "name": "Bursatech",
    "educationalCredentialAwarded": "Certificado en Análisis Financiero"
  }
};

// Curso principal de análisis fundamental
const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Análisis Fundamental Completo",
  "description": "Curso completo de análisis fundamental que incluye estados financieros, razones financieras, valuación de empresas y análisis multi-empresarial.",
  "provider": {
    "@type": "Organization",
    "name": "Bursatech"
  },
  "url": "https://bursatech.com/analisis-fundamental.html",
  "courseCode": "AF-2024",
  "educationalCredentialAwarded": "Certificado en Análisis Fundamental",
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "online",
    "courseWorkload": "PT40H",
    "instructor": {
      "@type": "Person",
      "name": "Expertos Bursatech"
    }
  },
  "about": [
    {
      "@type": "Thing",
      "name": "Análisis Financiero"
    },
    {
      "@type": "Thing", 
      "name": "Estados Financieros"
    },
    {
      "@type": "Thing",
      "name": "Valuación de Empresas"
    },
    {
      "@type": "Thing",
      "name": "Razones Financieras"
    }
  ],
  "teaches": [
    "Estados financieros básicos",
    "Razones financieras fundamentales", 
    "Métodos de valuación empresarial",
    "Análisis comparativo multi-empresarial",
    "Flujos de efectivo descontados",
    "Múltiplos de valuación"
  ],
  "totalTime": "PT40H",
  "coursePrerequisites": "Conocimientos básicos de contabilidad",
  "educationalLevel": "Intermediate"
};

// Programa educativo
const educationalProgramSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "Bursatech Academy",
  "description": "Academia especializada en educación financiera y análisis bursátil",
  "url": "https://bursatech.com",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Catálogo de Cursos Financieros",
    "itemListElement": [
      {
        "@type": "Course",
        "name": "Conceptos Básicos de Finanzas",
        "url": "https://bursatech.com/conceptos-basicos.html"
      },
      {
        "@type": "Course", 
        "name": "Análisis Técnico",
        "url": "https://bursatech.com/analisis-tecnico.html"
      },
      {
        "@type": "Course",
        "name": "Análisis Fundamental",
        "url": "https://bursatech.com/analisis-fundamental.html"
      },
      {
        "@type": "Course",
        "name": "JavaScript para Finanzas",
        "url": "https://bursatech.com/guiaProgJS/ejemplos.html"
      }
    ]
  }
};

// Herramientas y calculadoras
const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Calculadoras Financieras Bursatech",
  "description": "Suite de calculadoras financieras interactivas para análisis fundamental, valuación de empresas y cálculo de razones financieras.",
  "url": "https://bursatech.com",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Web Browser",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "150",
    "bestRating": "5",
    "worstRating": "1"
  },
  "featureList": [
    "Cálculo de razones financieras",
    "Análisis de estados financieros",
    "Valuación por múltiplos",
    "Flujos de efectivo descontados",
    "Comparación multi-empresarial",
    "Gráficos interactivos"
  ]
};

// FAQ Schema
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "¿Qué es el análisis fundamental?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "El análisis fundamental es una metodología de evaluación de empresas que examina los estados financieros, ratios, y factores económicos para determinar el valor intrínseco de una acción."
      }
    },
    {
      "@type": "Question",
      "name": "¿Cómo se calculan las razones financieras?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Las razones financieras se calculan dividiendo diferentes partidas de los estados financieros. Por ejemplo, la razón de liquidez se calcula dividiendo activos circulantes entre pasivos circulantes."
      }
    },
    {
      "@type": "Question",
      "name": "¿Qué métodos de valuación empresarial enseñan?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Enseñamos múltiples métodos incluyendo flujos de efectivo descontados (DCF), valuación por múltiplos (P/E, P/B, EV/EBITDA), y análisis comparativo de empresas similares."
      }
    },
    {
      "@type": "Question",
      "name": "¿Es necesario saber programación para usar las herramientas?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No es necesario. Nuestras calculadoras financieras son intuitivas y fáciles de usar. Sin embargo, también ofrecemos contenido de JavaScript para quienes quieran crear sus propias herramientas."
      }
    }
  ]
};

// Breadcrumb para navegación
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Inicio",
      "item": "https://bursatech.com"
    },
    {
      "@type": "ListItem", 
      "position": 2,
      "name": "Análisis Fundamental",
      "item": "https://bursatech.com/analisis-fundamental.html"
    },
    {
      "@type": "ListItem",
      "position": 3, 
      "name": "Estados Financieros",
      "item": "https://bursatech.com/estados-financieros.html"
    }
  ]
};

// Función para inyectar schemas en el head
function injectStructuredData() {
  const schemas = [
    organizationSchema,
    websiteSchema,
    courseSchema,
    educationalProgramSchema,
    softwareApplicationSchema,
    faqSchema,
    breadcrumbSchema
  ];

  schemas.forEach((schema, index) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    script.id = `structured-data-${index}`;
    document.head.appendChild(script);
  });

  console.log('📊 Datos estructurados JSON-LD agregados:', schemas.length);
}

// Auto-ejecutar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectStructuredData);
} else {
  injectStructuredData();
}

// Exportar para uso manual si es necesario
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    organizationSchema,
    websiteSchema,
    courseSchema,
    educationalProgramSchema,
    softwareApplicationSchema,
    faqSchema,
    breadcrumbSchema,
    injectStructuredData
  };
}