import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';

const title = 'Ginte Pet · Sistema de gestão para pet shops, veterinárias e hospedagem';
const description =
  'Sistema para pet shops, clínicas veterinárias e centros de hospedagem: agenda, prontuário do pet, vacinas, internações, banho e tosa, delivery, fiscal e financeiro. Aplicativos SEUPOS, SEUPOS Hub, CONNECT e IMendes integrados.';
const canonical = '/ginte-pet';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: canonical,
    title,
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
};
