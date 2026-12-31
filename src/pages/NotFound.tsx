import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/seo/SeoHead';
import { AegisMark } from '@/components/visual/AegisMark';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import {
  DEFAULT_OG_ALT,
  DEFAULT_OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  SITE_URL,
} from '@/config/site';

export function NotFound() {
  return (
    <>
      <SeoHead
        title={`404 — Page Not Found | ${SITE_NAME}`}
        description="The requested AEGIS Terminal page or documentation guide was not found."
        canonical={`${SITE_URL}/`}
        robots="noindex, follow"
        omitCanonical
        ogType="website"
        ogImage={`${SITE_URL}${DEFAULT_OG_IMAGE}`}
        ogImageAlt={DEFAULT_OG_ALT}
        ogImageWidth={OG_IMAGE_WIDTH}
        ogImageHeight={OG_IMAGE_HEIGHT}
        jsonLd={[]}
      />
      <Navbar />
      <main
        id="main-content"
        className="flex min-h-[calc(100vh-14rem)] items-center justify-center bg-base px-6 pt-20 pb-16"
      >
        <div className="text-center">
          <AegisMark className="mx-auto mb-8 h-14 w-14 text-muted" />
          <h1 className="mb-3 text-4xl font-semibold tracking-tight text-primary">
            404
          </h1>
          <p className="mb-8 text-base text-secondary">
            The requested AEGIS page or documentation guide was not found.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-md btn-mono-primary px-5 py-2.5 text-sm font-medium transition-colors duration-150"
            >
              Return to AEGIS homepage
            </Link>
            <Link
              to="/docs/introduction"
              className="inline-flex items-center justify-center rounded-md border border-primary/15 px-5 py-2.5 text-sm font-medium text-primary transition-colors duration-150 hover:bg-primary/[0.06]"
            >
              Browse AEGIS documentation
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}