import type { Metadata } from 'next';
import Link from 'next/link';
import SiteChrome from '@/components/Site/SiteChrome';
import { PRODUCT_NAME_ROUTE } from '@/lib/subpage-routes';
import { SITE_NAME, SITE_URL } from '@/lib/site';

/* Industries hub (Brandon, 2026-12-01; for Josh's review). One system, configured per industry. Every card links to a
   page that already exists on this site; the last card is an open invitation, not a claim of past work. */
const PATH = '/industries';
const TITLE = 'Industries';
const DESC =
  'One process-engineered system for owner-run companies in any industry: oilfield, construction, trucking, real estate, life sciences and medical devices, or yours.';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  robots: { index: true, follow: true },
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: new URL(PATH, SITE_URL).toString(), siteName: SITE_NAME, type: 'website' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
};

const INDUSTRIES: { name: string; line: string; href: string; tag: string }[] = [
  { name: 'Oilfield and field logistics', line: 'A spill call becomes a dispatched crew, a manifest and an invoice.', href: '/use-cases/oilfield-spill-response', tag: 'Ignition' },
  { name: 'Construction', line: 'Plan set in, priced bid out, job tracked in 3D.', href: PRODUCT_NAME_ROUTE.Titan, tag: 'Titan' },
  { name: 'Life sciences and medical devices', line: 'Physician questions answered from approved documents. Complaints routed to Quality the moment they are heard.', href: '/use-cases/medtech', tag: 'New' },
  { name: 'Trucking and logistics', line: 'Gate, dock and back office on one screen.', href: '/use-cases/trucking', tag: 'Use case' },
  { name: 'Real estate development', line: 'A traced site, walked in 3D.', href: '/use-cases/real-estate-development', tag: 'Use case' },
  { name: 'Crude treating', line: 'Off-spec crude to pipeline spec, step by step.', href: '/use-cases/how-crude-treating-works', tag: 'Use case' },
];

export default function IndustriesPage() {
  return (
    <>
      <SiteChrome />
      <main id="main">
        <div data-band="dark" style={{ background: 'var(--ao-void)', paddingTop: 'clamp(4rem, 9vw, 6rem)' }}>
          <div style={{ maxWidth: '1160px', margin: '0 auto', padding: '0 16px clamp(3rem, 7vw, 5rem)' }}>
            <p style={{ margin: '0 0 0.75rem', color: 'var(--ao-orbit)', fontSize: '0.95rem' }}>Industries</p>
            <h1 style={{ margin: '0 0 1rem', fontFamily: 'var(--e1-font-display)', fontSize: 'clamp(2rem, 5vw, 3.4rem)', fontWeight: 600, lineHeight: 1.05, color: 'var(--e1-white)', maxWidth: '18ch' }}>
              One system. Your industry.
            </h1>
            <p style={{ margin: '0 0 2.5rem', maxWidth: '62ch', fontSize: '1.08rem', lineHeight: 1.6, color: 'var(--ao-t1)' }}>
              Every company wins work, delivers it, keeps the books and decides what comes next. We map how yours does each of those, encode it, and run it with agents your team supervises. We launched with oilfield, construction and logistics operators. The same system runs a medical device company, a distributor or a professional practice, configured to how that business actually works.
            </p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '16px' }}>
              {INDUSTRIES.map((i) => (
                <li key={i.name} style={{ minWidth: 0 }}>
                  <Link href={i.href} style={{ display: 'block', height: '100%', padding: '22px', borderRadius: '14px', border: '1px solid var(--ao-bd-1)', background: 'var(--ao-glass)', color: 'var(--e1-white)', textDecoration: 'none' }}>
                    <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--ao-orbit)', marginBottom: '8px' }}>{i.tag}</span>
                    <span style={{ display: 'block', fontFamily: 'var(--e1-font-display)', fontSize: '1.3rem', fontWeight: 600, marginBottom: '8px' }}>{i.name}</span>
                    <span style={{ display: 'block', color: 'var(--ao-t1)', lineHeight: 1.5 }}>{i.line}</span>
                  </Link>
                </li>
              ))}
              <li style={{ minWidth: 0 }}>
                <Link href="/contact?src=industries&cta=your-industry" style={{ display: 'block', height: '100%', padding: '22px', borderRadius: '14px', border: '1px dashed var(--ao-orbit)', color: 'var(--e1-white)', textDecoration: 'none' }}>
                  <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--ao-orbit)', marginBottom: '8px' }}>Yours</span>
                  <span style={{ display: 'block', fontFamily: 'var(--e1-font-display)', fontSize: '1.3rem', fontWeight: 600, marginBottom: '8px' }}>Your industry</span>
                  <span style={{ display: 'block', color: 'var(--ao-t1)', lineHeight: 1.5 }}>Tell us how you run. We will show you the system on your own workflows.</span>
                </Link>
              </li>
            </ul>
            <p style={{ margin: '2.5rem 0 0', fontFamily: 'var(--e1-font-display)', fontSize: 'clamp(1.2rem, 2.4vw, 1.6rem)', color: 'var(--e1-white)' }}>
              Built by operators. Run by agents. Supervised by you.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
