import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import UseCasePage from '@/components/landing/UseCasePage';
import { medtechCopy } from '@/lib/landing/medtech';
import { breadcrumbSchema } from '@/lib/seo';
import { SITE_NAME, SITE_URL } from '@/lib/site';

const PATH = '/use-cases/medtech';

export const metadata: Metadata = {
  title: medtechCopy.seoTitle,
  description: medtechCopy.seoDesc,
  robots: { index: true, follow: true },
  alternates: { canonical: PATH },
  openGraph: {
    title: medtechCopy.seoTitle,
    description: medtechCopy.seoDesc,
    url: new URL(PATH, SITE_URL).toString(),
    siteName: SITE_NAME,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: medtechCopy.seoTitle,
    description: medtechCopy.seoDesc,
  },
};

export default function MedtechUseCase() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Medical device operations use case', path: PATH },
        ])}
      />
      <UseCasePage copy={medtechCopy} />
    </>
  );
}
