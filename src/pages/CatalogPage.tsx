import { ArrowRight } from 'lucide-react';
import { ModuleCatalogSection } from '../components/ModuleCatalogSection';
import { PageBanner } from '../components/PageBanner';
import type { PageRoute } from '../utils/navigation';

interface CatalogPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function CatalogPage({ onNavigate }: CatalogPageProps) {
  return (
    <>
      <PageBanner
        currentPageLabel="Katalog"
        kicker="Katalog Operasional AKPRO+"
        title="14 Modul Operasional untuk Seluruh Unit Usaha Koperasi"
        description="Lihat gambaran aktivitas operasional tiap bidang usaha, lalu pelajari rincian fungsi lapangan dari ke-14 modul AKPRO+."
        onNavigate={onNavigate}
      />

      <ModuleCatalogSection onGoToContact={() => onNavigate('kontak')} />

      <section className="bg-white py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold text-slate-900">
              Ingin mengetahui modul mana yang paling pas untuk koperasi Anda?
            </p>
            <p className="text-sm text-slate-600">
              Lanjutkan ke halaman harga untuk simulasi biaya langganan atau konsultasikan kebutuhan unit usaha bersama tim kami.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/harga"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('harga');
              }}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cek Rincian Harga
            </a>
            <a
              href="/kontak"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('kontak');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              <span>Konsultasi via Kontak</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
