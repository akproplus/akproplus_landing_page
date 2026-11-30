import { ExternalLink } from 'lucide-react';
import { ConsultationSection } from '../components/ConsultationSection';
import { PageBanner } from '../components/PageBanner';
import type { PageRoute } from '../utils/navigation';
import { PORTAL_AUTH_URL } from '../utils/subscriptionPlans';

interface ContactPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <>
      <PageBanner
        currentPageLabel="Kontak"
        kicker="Hubungi Tim AKPRO+"
        title="Jadwalkan Demo Langsung atau Mulai Akun Uji Coba Mandiri"
        description="Anda dapat berkonsultasi lebih dulu melalui WhatsApp 085195522551, email tanya@akproplus.com, atau langsung mendaftarkan akun koperasi di portal."
        onNavigate={onNavigate}
      />

      <ConsultationSection />

      <section className="bg-white py-12 border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Sudah siap masuk atau mendaftarkan akun koperasi sekarang?
            </h2>
            <p className="text-sm text-slate-600">
              Anda akan diarahkan ke halaman resmi login dan pendaftaran koperasi.akproplus.com.
            </p>
          </div>
          <a
            href={PORTAL_AUTH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Masuk / Daftar di koperasi.akproplus.com</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
