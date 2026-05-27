import {
  GintePetCta,
  GintePetDashboardPreview,
  GintePetDeliveryPreview,
  GintePetFaq,
  GintePetFeatures,
  GintePetFichaPreview,
  GintePetHero,
  GintePetIntegrations,
  GintePetModules,
  GintePetStats,
  GintePetTestimonials,
} from '@/features/ginte-pet';
import {
  breadcrumbLd,
  faqPageLd,
  softwareApplicationLd,
} from '@/features/ginte-pet/content/jsonld';

export { metadata } from '@/features/ginte-pet/content/seo';

export default function GintePetPage() {
  return <GintePetLandingShell />;
}

async function GintePetLandingShell() {
  'use cache';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd()) }}
      />
      <GintePetHero />
      <GintePetStats />
      <GintePetModules />
      <GintePetFichaPreview />
      <GintePetDeliveryPreview />
      <GintePetFeatures />
      <GintePetIntegrations />
      <GintePetDashboardPreview />
      <GintePetTestimonials />
      <GintePetFaq />
      <GintePetCta />
    </>
  );
}
