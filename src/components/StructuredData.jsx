const ORGANIZATION_ID = "https://taxi-nice-06.com/#organization";

export default function StructuredData() {
  const structuredData = [
    // Données structurées principales de l'entreprise
    // Pas d'AggregateRating / Review : notes non vérifiables côté code
    // (règles Google sur les avis d'entreprises locales).
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": ORGANIZATION_ID,
      name: "Taxi Nice 06",
      alternateName: "Taxi Nice Côte d'Azur",
      description:
        "Chauffeur privé 24/7 à Nice et Côte d'Azur. Transferts Aéroport Nice, Hôtels, taxi conventionné CPAM, Excursions. Mercedes GLC et Van Premium. Service professionnel et fiable.",
      url: "https://taxi-nice-06.com",
      telephone: "+33 6 51 68 36 87",
      email: "taxiniceca@gmail.com",
      logo: "https://taxi-nice-06.com/logo1.png",
      image: "https://taxi-nice-06.com/bg-image.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: "10 rue Blacas",
        addressLocality: "Nice",
        addressRegion: "Provence-Alpes-Côte d'Azur",
        postalCode: "06000",
        addressCountry: "FR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 43.70082,
        longitude: 7.27022,
      },
      openingHours: "Mo-Su 00:00-23:59",
      priceRange: "€€",
      paymentAccepted: ["Cash", "Credit Card", "Bank Transfer"],
      currenciesAccepted: "EUR",
      serviceArea: {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: 43.70082,
          longitude: 7.27022,
        },
        geoRadius: 50000,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Nice",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Alpes-Maritimes",
          },
        },
        {
          "@type": "City",
          name: "Cannes",
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: "Alpes-Maritimes",
          },
        },
        {
          "@type": "City",
          name: "Monaco",
          containedInPlace: {
            "@type": "Country",
            name: "Monaco",
          },
        },
      ],
      // Catalogue de services sans prix : les tarifs vérifiés sont publiés sur /tarifs.
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services de Transport",
        itemListElement: [
          {
            "@type": "Offer",
            url: "https://taxi-nice-06.com/tarifs",
            itemOffered: {
              "@type": "Service",
              name: "Transfert Aéroport Nice",
              description:
                "Transfert depuis et vers l'aéroport de Nice Côte d'Azur",
              url: "https://taxi-nice-06.com/services/taxi-aeroport-nice",
              provider: { "@id": ORGANIZATION_ID },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Taxi conventionné CPAM",
              description:
                "Transport médical assis à Nice pour rendez-vous médicaux et soins réguliers",
              url: "https://taxi-nice-06.com/services/vsl",
              provider: { "@id": ORGANIZATION_ID },
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Excursions Côte d'Azur",
              description: "Visites touristiques et excursions dans la région",
              url: "https://taxi-nice-06.com/services/excursions-decouvertes",
              provider: { "@id": ORGANIZATION_ID },
            },
          },
        ],
      },
      sameAs: ["https://maps.app.goo.gl/UzPCMHMeFYZaeZNH8"],
    },
    // Données structurées pour le site web
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://taxi-nice-06.com/#website",
      url: "https://taxi-nice-06.com",
      name: "Taxi Nice 06",
      alternateName: "Taxi Nice Côte d'Azur",
      description:
        "Site officiel du service de taxi premium à Nice et Côte d'Azur",
      publisher: {
        "@id": ORGANIZATION_ID,
      },
      inLanguage: "fr-FR",
    },
    // TaxiService : uniquement sur les pages commerciales dédiées
    // (aéroport, van, VSL, Sophia, etc.) pour éviter les doublons.
    // BreadcrumbList : uniquement via SEOBreadcrumb page par page.
  ];

  return (
    <>
      {structuredData.map((data, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
    </>
  );
}
