import { useState } from 'react';
import { ExternalLink, Menu, X } from 'lucide-react';
import { TOP_NAV_ROUTES, type PageRoute } from '../utils/navigation';
import { PORTAL_AUTH_URL } from '../utils/subscriptionPlans';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute
  ) => {
    event.preventDefault();
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'beranda')}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 rounded-md"
          aria-label="AKPRO+ Beranda"
        >
          {logoError ? (
            <span className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
              AKPRO<span className="text-teal-600">+</span>
            </span>
          ) : (
            <img
              src="/akpro-logo.png"
              alt="AKPRO+"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-7 sm:h-8 w-auto object-contain"
            />
          )}
        </a>

        {/* Zone 2: 5 concise single-line menu links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-600"
        >
          {TOP_NAV_ROUTES.map((route) => {
            const isActive = currentRoute === route.id;
            return (
              <a
                key={route.id}
                href={route.path}
                onClick={(e) => handleLinkClick(e, route.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 ${
                  isActive
                    ? 'text-teal-800 border-teal-700 font-semibold'
                    : 'border-transparent hover:text-teal-700 hover:border-teal-600'
                }`}
              >
                {route.navLabel}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Masuk / Daftar -> koperasi.akproplus.com) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PORTAL_AUTH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <span>Masuk / Daftar</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1">
            {TOP_NAV_ROUTES.map((route) => {
              const isActive = currentRoute === route.id;
              return (
                <a
                  key={route.id}
                  href={route.path}
                  onClick={(e) => handleLinkClick(e, route.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-teal-50 text-teal-800 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-teal-700'
                  }`}
                >
                  {route.navLabel}
                </a>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-slate-100">
            <a
              href={PORTAL_AUTH_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              <span>Masuk / Daftar</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
