import { clinic } from '@/data/clinic';

export const siteUrl = 'https://clinic26.ru';
const suffix = 'Медицинский центр «Семья»';

export function createMetadata(title, description, path) {
  const fullTitle = `${title} | ${suffix}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type: 'website', locale: 'ru_RU', siteName: clinic.name,
      title: fullTitle, description, url: path, images: [{ url: '/assets/logo.png' }],
    },
    twitter: { card: 'summary' },
  };
}

export function StructuredData({ title, description, path, schema }) {
  const canonical = `${siteUrl}${path}`;
  const pageSchema = schema ? { ...schema } : null;
  if (pageSchema) delete pageSchema['@context'];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: clinic.name, inLanguage: 'ru-RU' },
      {
        '@type': 'MedicalClinic', '@id': `${siteUrl}/#clinic`, name: clinic.name, url: `${siteUrl}/`, logo: `${siteUrl}/assets/logo.png`, telephone: clinic.phone, email: clinic.email,
        address: { '@type': 'PostalAddress', streetAddress: 'ул. Свердлова, 12А', addressLocality: 'п. Иноземцево', addressRegion: 'Ставропольский край', addressCountry: 'RU' },
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '15:00' },
        ],
      },
      { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: `${title} | ${suffix}`, description, inLanguage: 'ru-RU', isPartOf: { '@id': `${siteUrl}/#website` }, about: { '@id': `${siteUrl}/#clinic` } },
      ...(pageSchema ? [pageSchema] : []),
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
