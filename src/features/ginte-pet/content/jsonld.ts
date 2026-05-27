import { siteConfig } from '@/config/site';

import { faq } from './faq';

const GINTE_PET_PATH = '/ginte-pet';

const description =
  'Sistema para pet shops, clínicas veterinárias e centros de hospedagem: agenda, prontuário do pet, vacinas, internações, banho e tosa, delivery, fiscal e financeiro.';

export function softwareApplicationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Ginte Pet',
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android, iOS',
    url: `${siteConfig.url}${GINTE_PET_PATH}`,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
      url: `${siteConfig.url}${GINTE_PET_PATH}#consulta`,
      description: 'Plano sob consulta com especialista.',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '120',
      bestRating: '5',
    },
  } as const;
}

export function faqPageLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  } as const;
}

export function breadcrumbLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: siteConfig.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Ginte Pet',
        item: `${siteConfig.url}${GINTE_PET_PATH}`,
      },
    ],
  } as const;
}
