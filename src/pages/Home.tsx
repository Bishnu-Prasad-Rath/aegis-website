import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SeoHead } from '@/components/seo/SeoHead';
import { ScrollProgress } from '@/components/navigation/ScrollProgress';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { useLatestRelease } from '@/hooks/useLatestRelease';
import { useScrollTo } from '@/hooks/useScrollTo';
import { buildHomeSeo } from '@/lib/seo';
import { HeroSection } from '@/sections/Hero';
import { DifferentiatorsSection } from '@/sections/Differentiators';
import { GitShowcaseSection } from '@/sections/GitShowcase';
import { ObservatoryShowcaseSection } from '@/sections/ObservatoryShowcase';
import { Studio3DShowcaseSection } from '@/sections/Studio3DShowcase';
import { CapabilitiesSection } from '@/sections/Capabilities';
import { TechnicalFAQSection } from '@/sections/TechnicalFAQ';
import { FinalCTASection } from '@/sections/FinalCTA';

export function Home() {
  const location = useLocation();
  const scrollTo = useScrollTo();
  const { release } = useLatestRelease();

  useEffect(() => {
    if (!location.hash) return;
    const target = location.hash;
    const raf = window.requestAnimationFrame(() => {
      scrollTo(target, target === '#top' ? 0 : -56);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [location.hash, scrollTo]);

  return (
    <>
      <SeoHead {...buildHomeSeo(release.version)} />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="bg-base text-primary">
        <HeroSection />
        <DifferentiatorsSection />
        <GitShowcaseSection />
        <ObservatoryShowcaseSection />
        <Studio3DShowcaseSection />
        <CapabilitiesSection />
        <TechnicalFAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
