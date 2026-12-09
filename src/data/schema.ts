// Geradores de dados estruturados (schema.org / JSON-LD).
import { site, type Service } from './site';

const abs = (path: string) => new URL(path, site.url).href;

export const ids = {
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
  logo: `${site.url}/#logo`,
};

const sameAs = Object.values(site.social).filter(Boolean);

export function businessSchema(services: Service[]) {
  return {
    '@type': ['LocalBusiness', 'Organization'],
    '@id': ids.business,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    slogan: site.tagline,
    url: site.url,
    logo: { '@type': 'ImageObject', '@id': ids.logo, url: abs(site.images.schemaLogo), width: 512, height: 512 },
    image: abs(site.images.share),
    telephone: site.contact.phoneHref,
    email: site.contact.email,
    foundingDate: site.foundingYear,
    taxID: site.cnpj,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.address.geo.lat, longitude: site.address.geo.lng },
    areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: site.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: site.contact.phoneHref,
      email: site.contact.email,
      contactType: 'customer service',
      areaServed: 'BR',
      availableLanguage: 'Portuguese',
    },
    knowsAbout: ['Automação residencial', 'Controle de acesso', 'Segurança eletrônica', 'CFTV', 'Alarmes', 'Cabeamento estruturado'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Serviços Ursat Telecom',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.title, url: abs(`/servicos#${s.id}`) },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: 'pt-BR',
    publisher: { '@id': ids.business },
  };
}

export function webPageSchema(opts: { path: string; title: string; description: string; type?: string }) {
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.title,
    description: opts.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': ids.website },
    about: { '@id': ids.business },
    ...(opts.path !== '/' ? { breadcrumb: { '@id': `${abs(opts.path)}#breadcrumb` } } : {}),
  };
}

export function breadcrumbSchema(path: string, crumbs: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function servicesSchema(services: Service[]) {
  return services.map((s) => ({
    '@type': 'Service',
    '@id': abs(`/servicos#${s.id}`),
    name: s.title,
    serviceType: s.title,
    description: s.description,
    provider: { '@id': ids.business },
    areaServed: site.areaServed.map((name) => ({ '@type': 'City', name })),
    url: abs(`/servicos#${s.id}`),
  }));
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export const graph = (...nodes: unknown[]) => ({ '@context': 'https://schema.org', '@graph': nodes.flat() });
