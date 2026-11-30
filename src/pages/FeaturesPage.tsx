import { ArrowRight, ExternalLink } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { ValuePropositionSection } from '../components/ValuePropositionSection';
import type { PageRoute } from '../utils/navigation';
import { PORTAL_AUTH_URL } from '../utils/subscriptionPlans';

interface FeaturesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const COMPARISON_ROWS = [
  {
    aspect: 'Pencatatan Kasir & Gudang',
    legacyWay: 'Rekap struk harian lalu input ulang ke spreadsheet sore hari',
    akproWay: 'Stok gudang langsung terpotong & jurnal penjualan tercipta saat itu juga',
  },
  {
    aspect: 'Rekonsiliasi Kas & Bank',
    legacyWay: 'Mencocokkan mutasi rekening koran secara manual satu per satu',
    akproWay: 'Posisi kas kecil, kas besar, dan multi-rekening bank tercatat dalam satu layar',
  },
  {
    aspect: 'Penyusutan Aset & Pajak',
    legacyWay: 'Dihitung setahun sekali menjelang RAT dengan risiko angka terlewat',
    akproWay: 'Penyusutan bulanan & rekap PPN/PPh berjalan otomatis setiap transaksi',
  },
  {
    aspect: 'Pemeriksaan Pengawas & RAT',
    legacyWay: 'Mencari bukti fisik di map arsip saat ada pertanyaan selisih angka',
    akproWay: 'Audit Trail merekam siapa mengubah apa, kapan, beserta nilai sebelum & sesudah',
  },
];

const ROLES_BENEFITS = [
  {
    role: 'Ketua & Bendahara Pengurus',
    benefit:
      'Memantau posisi kas, arus uang keluar-masuk, realisasi anggaran RAPBK, dan pergerakan omzet tiap unit usaha tanpa menunggu akhir bulan.',
  },
  {
    role: 'Kasir Gerai & Kepala Gudang',
    benefit:
      'Antarmuka kasir ringan untuk melayani anggota dengan barcode atau QRIS, serta kartu stok yang jujur saat serah terima shift maupun stock opname.',
  },
  {
    role: 'Bagian Akuntansi & Perpajakan',
    benefit:
      'Accounting Engine menyusun jurnal otomatis, mengurangi beban input ganda, dan mempercepat penyusunan Neraca serta PHU menjelang RAT.',
  },
  {
    role: 'Badan Pengawas & Anggota',
    benefit:
      'Transparansi penuh lewat jejak aktivitas yang tidak dapat dihapus sepihak serta laporan kerjasama investasi yang terukur.',
  },
];

export function FeaturesPage({ onNavigate }: FeaturesPageProps) {
  return (
    <>
      <PageBanner
        currentPageLabel="Keunggulan"
        kicker="Keunggulan Operasional AKPRO+"
        title="Mengapa Pengurus dan Pengawas Koperasi Memilih Bekerja di Satu Sistem"
        description="Dirancang mengikuti alur kerja nyata koperasi di Indonesia—dari melayani belanja anggota di gerai hingga pertanggungjawaban laporan keuangan pada saat RAT."
        onNavigate={onNavigate}
      />

      <ValuePropositionSection />

      {/* Comparison Table: Cara Lama vs AKPRO+ */}
      <section className="bg-slate-50/70 py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-sky-700 mb-2">
              Perbandingan Nyata di Lapangan
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Perubahan yang langsung terasa sejak bulan pertama pemakaian
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="py-4 px-6 w-1/4">Aspek Kerja</th>
                    <th className="py-4 px-6 w-3/8">Cara Terpisah (Manual / Spreadsheet)</th>
                    <th className="py-4 px-6 w-3/8 text-teal-800">Dengan AKPRO+</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspect} className="align-top">
                      <td className="py-4 px-6 font-semibold text-slate-900">
                        {row.aspect}
                      </td>
                      <td className="py-4 px-6 text-slate-500 leading-relaxed">
                        {row.legacyWay}
                      </td>
                      <td className="py-4 px-6 text-slate-800 font-medium leading-relaxed bg-teal-50/25">
                        {row.akproWay}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Manfaat Per Peran di Koperasi */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-teal-700 mb-2">
              Dampak Bagi Setiap Peran
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Memudahkan kerja pengurus, staf operasional, hingga badan pengawas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {ROLES_BENEFITS.map((item) => (
              <div
                key={item.role}
                className="rounded-2xl border border-slate-200 p-6 bg-slate-50/40"
              >
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                  {item.role}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.benefit}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200">
            <a
              href="/katalog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('katalog');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              <span>Lihat Katalog 14 Modul</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={PORTAL_AUTH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg transition-colors"
            >
              <span>Uji Coba Gratis di Portal</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
