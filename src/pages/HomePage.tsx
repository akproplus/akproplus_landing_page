import { ArrowRight, ExternalLink, MessageCircle } from 'lucide-react';
import { HERO_MOCKUP_IMAGE, OPERATIONAL_MODULES, SHOWCASE_MOCKUPS } from '../data/modules';
import type { PageRoute } from '../utils/navigation';
import { WHATSAPP_NUMBER_E164 } from '../utils/catalog';
import { PORTAL_AUTH_URL, SUBSCRIPTION_PLANS, formatRupiah } from '../utils/subscriptionPlans';
import { ResilientImage } from '../components/ResilientImage';
import { useState } from 'react';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const HERO_METRICS = [
  { value: '14 Modul', label: 'Operasional Koperasi Terhubung' },
  { value: '0 Entri Ulang', label: 'Kasir & Gudang Langsung Terjurnal' },
  { value: 'Real-Time', label: 'Posisi Kas, Bank & Stok Cabang' },
  { value: 'Mulai Rp 0', label: 'Uji Coba Gratis 1 Bulan Penuh' },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeShowcaseId, setActiveShowcaseId] = useState(SHOWCASE_MOCKUPS[0].id);
  const activeShowcase =
    SHOWCASE_MOCKUPS.find((item) => item.id === activeShowcaseId) ||
    SHOWCASE_MOCKUPS[0];

  return (
    <>
      {/* Hero Split */}
      <section className="bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-teal-700 mb-3">
                Untuk Koperasi Indonesia · Operasional &amp; Pembukuan Terpadu
              </p>

              <h1 className="font-display text-[clamp(2.15rem,4vw,3.35rem)] font-bold tracking-tight text-slate-900 leading-[1.12] text-balance mb-5">
                Kelola Keuangan, Gerai, hingga RAT Koperasi dalam Satu Meja Kerja
              </h1>

              <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-xl mb-4">
                AKPRO+ membantu pengurus, kasir gerai, tim gudang, dan bagian keuangan bekerja di atas data yang sama. Setiap penjualan di kasir, pembelian stok, penyusutan aset, hingga gaji staf langsung rapi tercatat oleh Accounting Engine.
              </p>

              <p className="text-sm sm:text-base text-slate-500 leading-relaxed max-w-xl mb-8">
                Mulai dari uji coba gratis 1 bulan penuh atau pelajari dulu 14 modul operasional yang disiapkan khusus untuk ritme kerja koperasi.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="/katalog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('katalog');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Lihat Katalog 14 Modul</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={PORTAL_AUTH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Masuk / Daftar</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
                <ResilientImage
                  src={HERO_MOCKUP_IMAGE}
                  alt="Suasana kerja pengurus dan staf koperasi Indonesia yang teratur"
                  fallbackLabel="Aktivitas Operasional Koperasi AKPRO+"
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full min-h-[280px] lg:min-h-[420px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 4-column Proof Strip */}
        <div className="border-t border-b border-slate-200 bg-slate-50/80">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {HERO_METRICS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                    {item.value}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mockup Preview Strip on Beranda */}
      <section className="bg-slate-50/60 py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-700 mb-2">
                Gambaran Operasional Koperasi
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Dukungan nyata untuk aktivitas kasir, pembukuan, aset, hingga pengawasan koperasi
              </h2>
            </div>
            <a
              href="/katalog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('katalog');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
            >
              <span>Jelajahi 14 Modul Lengkap</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 lg:p-8">
            <div
              role="tablist"
              aria-label="Gambaran bidang operasional koperasi"
              className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg mb-6"
            >
              {SHOWCASE_MOCKUPS.map((item) => {
                const isActive = item.id === activeShowcase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveShowcaseId(item.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <ResilientImage
                  src={activeShowcase.image}
                  alt={activeShowcase.imageAlt}
                  fallbackLabel={activeShowcase.title}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full min-h-[240px] lg:min-h-[340px] object-cover"
                />
              </div>
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium text-sky-700">
                  {activeShowcase.includedModules.join(' · ')}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 leading-snug">
                  {activeShowcase.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeShowcase.description}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href="/katalog"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('katalog');
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                  >
                    <span>Buka Katalog ({OPERATIONAL_MODULES.length} Modul)</span>
                  </a>
                  <a
                    href="/alur-kerja"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('alur-kerja');
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <span>Pelajari Alur Kerja</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Pricing Strip on Beranda */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-sky-700 mb-2">
                Paket Berlangganan Jelas
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                Mulai gratis 1 bulan penuh, lanjutkan sesuai skala unit usaha
              </h2>
            </div>
            <a
              href="/harga"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('harga');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
            >
              <span>Buka Halaman Harga &amp; Simulasi</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-2xl border p-6 flex flex-col justify-between ${
                  plan.recommended
                    ? 'border-teal-600 bg-teal-50/30'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <p className="font-display text-lg font-bold text-slate-900">
                    {plan.name}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 mb-4">
                    {plan.userLimitLabel} · {plan.branchLimitLabel}
                  </p>
                  <div className="mb-4">
                    <p className="text-xs text-slate-400 line-through tabular-nums">
                      {formatRupiah(plan.strikethroughMonthlyPrice)}
                    </p>
                    <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                      {plan.monthlyPromoPrice === 0
                        ? 'Rp 0'
                        : formatRupiah(plan.monthlyPromoPrice)}
                      <span className="text-xs font-normal text-slate-500">
                        {plan.id === 'trial' ? ' / bulan ke-1' : ' / bulan'}
                      </span>
                    </p>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {plan.tagline}
                  </p>
                </div>

                <a
                  href="/harga"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('harga');
                  }}
                  className={`w-full inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                    plan.recommended
                      ? 'bg-teal-700 text-white hover:bg-teal-800'
                      : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  }`}
                >
                  Lihat Rincian {plan.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Direct Conversion Strip */}
      <section className="bg-slate-50/80 py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-2">
              Ingin melihat langsung cara kerjanya dengan data koperasi Anda?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Buat akun uji coba langsung di portal AKPRO+ atau jadwalkan sesi pendampingan bersama tim kami melalui WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PORTAL_AUTH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Daftar di koperasi.akproplus.com</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER_E164}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-teal-400 rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-teal-700" aria-hidden="true" />
              <span>WhatsApp 085195522551</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
