import { useState } from 'react';
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
} from '../utils/catalog';
import { TOP_NAV_ROUTES, type PageRoute } from '../utils/navigation';
import { PORTAL_AUTH_URL } from '../utils/subscriptionPlans';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-slate-200">
          <div className="md:col-span-5 space-y-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('beranda');
              }}
              className="inline-block"
              aria-label="AKPRO+ Beranda"
            >
              {logoError ? (
                <span className="font-display text-xl font-extrabold text-slate-900">
                  AKPRO<span className="text-teal-600">+</span>
                </span>
              ) : (
                <img
                  src="/akpro-logo.png"
                  alt="AKPRO+"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-7 w-auto object-contain"
                />
              )}
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Sistem manajemen operasional dan akuntansi terpadu yang dirancang khusus untuk membantu koperasi Indonesia bekerja lebih rapi, akurat, dan siap diperiksa pengawas.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="font-display text-sm font-semibold text-slate-900">
              Halaman
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              {TOP_NAV_ROUTES.map((route) => (
                <li key={route.id}>
                  <a
                    href={route.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(route.id);
                    }}
                    className="hover:text-teal-700 transition-colors"
                  >
                    {route.navLabel}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={PORTAL_AUTH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-teal-700 hover:underline"
                >
                  Masuk / Daftar Portal
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="font-display text-sm font-semibold text-slate-900">
              Kontak Langsung
            </p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                WhatsApp:{' '}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER_E164}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-medium text-teal-700 hover:underline tabular-nums"
                >
                  {WHATSAPP_NUMBER_DISPLAY}
                </a>
              </li>
              <li>
                Email:{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-medium text-sky-700 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                Portal Aplikasi:{' '}
                <a
                  href={PORTAL_AUTH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-slate-800 hover:text-teal-700 hover:underline"
                >
                  koperasi.akproplus.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <p>&copy; 2026 AKPRO+. Seluruh hak cipta dilindungi.</p>
          <p>Sistem Operasional &amp; Akuntansi Koperasi Indonesia</p>
        </div>
      </div>
    </footer>
  );
}
