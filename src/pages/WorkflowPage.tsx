import { ArrowRight } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { WorkflowSection } from '../components/WorkflowSection';
import type { PageRoute } from '../utils/navigation';

interface WorkflowPageProps {
  onNavigate: (route: PageRoute) => void;
}

const INTEGRATION_MATRIX = [
  {
    trigger: 'Pembelian Barang dari Pemasok',
    affectedModules: 'Pembelian · Persediaan · Kas & Bank',
    automaticOutput:
      'Kartu stok gudang bertambah otomatis, hutang pemasok tercatat, dan jurnal persediaan terbentuk.',
  },
  {
    trigger: 'Transaksi Belanja Anggota di Kasir (PoS)',
    affectedModules: 'PoS / Kasir · Persediaan · Akuntansi · Pajak',
    automaticOutput:
      'Struk keluar, stok rak berkurang, omzet kasir & HPP terjurnal otomatis, PPN Keluaran terekam.',
  },
  {
    trigger: 'Proses Batch Unit Produksi',
    affectedModules: 'Manufaktur · Persediaan · Perlengkapan · Akuntansi',
    automaticOutput:
      'Bahan baku berkurang sesuai komposisi (BOM), produk jadi bertambah, HPP per batch dihitung.',
  },
  {
    trigger: 'Tutup Buku & Penyusutan Bulanan',
    affectedModules: 'Aset Tetap · SDM · Anggaran · Audit Trail',
    automaticOutput:
      'Beban penyusutan aset & gaji masuk biaya divisi, dibandingkan dengan pagu RAPBK, tercatat di Audit Trail.',
  },
];

const ROLLOUT_STEPS = [
  {
    phase: 'Minggu 1',
    title: 'Penataan Bagan Akun & Saldo Awal',
    detail:
      'Tim kami membantu memetakan akun neraca terakhir koperasi, saldo kas/bank, serta daftar stok dan aset awal.',
  },
  {
    phase: 'Minggu 2',
    title: 'Pelatihan Kasir, Gudang & Pengurus',
    detail:
      'Simulasi transaksi nyata menggunakan data barang dan anggota Anda sehingga staf lapangan langsung terbiasa.',
  },
  {
    phase: 'Minggu 3–4',
    title: 'Operasional Penuh & Uji Tutup Buku',
    detail:
      'Seluruh gerai dan unit usaha berjalan penuh, diakhiri dengan uji tutup buku bulanan pertama bersama bendahara.',
  },
];

export function WorkflowPage({ onNavigate }: WorkflowPageProps) {
  return (
    <>
      <PageBanner
        currentPageLabel="Alur Kerja"
        kicker="Alur Kerja Operasional Terpadu"
        title="Bagaimana Transaksi Harian Mengalir Otomatis hingga Laporan Pengawas"
        description="Setiap bagian di koperasi tetap fokus pada pekerjaannya masing-masing, sementara sistem menjaga seluruh catatan keuangan, stok, dan audit tetap sinkron."
        onNavigate={onNavigate}
      />

      <WorkflowSection />

      {/* Matriks Keterhubungan Antarmodul */}
      <section className="bg-slate-50/70 py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-teal-700 mb-2">
              Contoh Keterhubungan Transaksi
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Apa yang terjadi di balik layar setiap kali staf mencatat transaksi?
            </h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="py-4 px-6 w-1/4">Aktivitas Lapangan</th>
                    <th className="py-4 px-6 w-1/3">Modul yang Bekerja Sama</th>
                    <th className="py-4 px-6">Hasil Otomatis di Sistem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {INTEGRATION_MATRIX.map((row) => (
                    <tr key={row.trigger} className="align-top">
                      <td className="py-4 px-6 font-semibold text-slate-900">
                        {row.trigger}
                      </td>
                      <td className="py-4 px-6 text-sky-800 font-medium">
                        {row.affectedModules}
                      </td>
                      <td className="py-4 px-6 text-slate-600 leading-relaxed">
                        {row.automaticOutput}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Tahapan Penerapan di Koperasi */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-sky-700 mb-2">
              Pendampingan Penerapan
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Langkah penerapan bertahap tanpa mengganggu pelayanan anggota
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {ROLLOUT_STEPS.map((item) => (
              <div
                key={item.phase}
                className="rounded-2xl border border-slate-200 p-6 bg-slate-50/40"
              >
                <p className="font-mono text-xs font-semibold text-teal-700 mb-2">
                  {item.phase}
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="/harga"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('harga');
              }}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              <span>Lihat Pilihan Paket &amp; Harga</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/kontak"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('kontak');
              }}
              className="px-5 py-3 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Konsultasi Jadwal Penerapan
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
