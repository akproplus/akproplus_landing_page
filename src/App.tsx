import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import {
  HERO_MOCKUP_IMAGE,
  OPERATIONAL_MODULES,
  SHOWCASE_MOCKUPS,
} from './data/modules';
import { CatalogPage } from './pages/CatalogPage';
import { ContactPage } from './pages/ContactPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import { WorkflowPage } from './pages/WorkflowPage';
import {
  getRouteMeta,
  resolveRouteFromPathname,
  type PageRoute,
} from './utils/navigation';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    resolveRouteFromPathname(window.location.pathname)
  );

  useEffect(() => {
    const priorityImages = [
      HERO_MOCKUP_IMAGE,
      ...SHOWCASE_MOCKUPS.map((item) => item.image),
    ];
    const catalogImages = OPERATIONAL_MODULES.map((mod) => mod.mockupImage);
    const uniqueUrls = Array.from(
      new Set([...priorityImages, ...catalogImages])
    );

    const preloaded: HTMLImageElement[] = [];
    for (const url of uniqueUrls) {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      preloaded.push(img);
    }

    return () => {
      preloaded.length = 0;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRouteFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(currentRoute);
    document.title = meta.pageTitle;
  }, [currentRoute]);

  const handleNavigate = (nextRoute: PageRoute) => {
    const meta = getRouteMeta(nextRoute);
    if (window.location.pathname !== meta.path) {
      window.history.pushState({}, '', meta.path);
    }
    setCurrentRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentRoute === 'beranda' && <HomePage onNavigate={handleNavigate} />}
        {currentRoute === 'keunggulan' && (
          <FeaturesPage onNavigate={handleNavigate} />
        )}
        {currentRoute === 'katalog' && <CatalogPage onNavigate={handleNavigate} />}
        {currentRoute === 'alur-kerja' && (
          <WorkflowPage onNavigate={handleNavigate} />
        )}
        {currentRoute === 'harga' && <PricingPage onNavigate={handleNavigate} />}
        {currentRoute === 'kontak' && <ContactPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
