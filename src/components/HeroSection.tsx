import { ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_MOCKUP_IMAGE } from '../data/modules';
import { WHATSAPP_NUMBER_E164 } from '../utils/catalog';
import { ResilientImage } from './ResilientImage';

const HERO_METRICS = [
  {
    value: '14 Modul',
    label: 'Operasional Koperasi Terhubung',
  },
  {
    value: '0 Entri Ulang',
    label: 'Kasir & Gudang Langsung Terjurnal',
  },
  {
    value: 'Real-Time',
    label: 'Posisi Kas, Bank & Stok Cabang',
  },
  {
    value: 'Siap RAT',
    label: 'Laporan Keuangan & Jejak Audit Utuh',
  },
];

export function HeroSection() {
  return (
    <section id="beranda" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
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
              Tidak perlu lagi menyalin ulang rekap harian ke lembar kerja terpisah menjelang tutup buku atau Rapat Anggota Tahunan.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#katalog"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <span>Lihat Katalog 14 Modul</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(
                  'Halo tim AKPRO+, saya ingin berdiskusi mengenai penerapan sistem untuk koperasi kami.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-medium text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Tanya via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Mockup Photo */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
              <ResilientImage
                src={HERO_MOCKUP_IMAGE}
                alt="Suasana kerja pengurus dan staf koperasi Indonesia yang teratur"
                fallbackLabel="Aktivitas Operasional Koperasi AKPRO+"
                loading="eager"
                className="w-full h-full min-h-[280px] lg:min-h-[420px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column Proof Strip */}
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
  );
}
