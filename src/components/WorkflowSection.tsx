const WORKFLOW_STAGES = [
  {
    step: 'Tahap 01',
    title: 'Transaksi Harian Gerai & Gudang',
    modules: 'PoS / Kasir · Penjualan · Pembelian · Manajemen Persediaan',
    description:
      'Kasir melayani anggota di gerai, sementara staf pembelian dan gudang menerima barang dari pemasok. Stok langsung bertambah atau berkurang pada saat itu juga.',
  },
  {
    step: 'Tahap 02',
    title: 'Accounting Engine & Rekonsiliasi Kas Bank',
    modules: 'Akuntansi & Laporan Keuangan · Kas & Bank · Manajemen Pajak',
    description:
      'Setiap transaksi niaga otomatis membentuk jurnal akuntansi dan catatan pajak PPN/PPh, lalu dicocokkan dengan arus kas tunai maupun mutasi rekening bank koperasi.',
  },
  {
    step: 'Tahap 03',
    title: 'Operasional Aset, Produksi & SDM',
    modules: 'Aset Tetap · Perlengkapan · Manufaktur · Manajemen SDM',
    description:
      'Penyusutan aset berwujud maupun tidak berwujud, pemakaian perlengkapan kantor, biaya batch unit produksi, dan gaji staf berjalan beriringan ke pos biaya yang tepat.',
  },
  {
    step: 'Tahap 04',
    title: 'Anggaran, Kerjasama & Pemeriksaan Pengawas',
    modules: 'Anggaran & Biaya · Investasi & Kerjasama · Audit & Jejak Aktivitas',
    description:
      'Pengurus membandingkan realisasi terhadap RAPBK, memantau bagi hasil proyek mitra, sementara pengawas memeriksa setiap jejak perubahan angka dengan tenang.',
  },
];

export function WorkflowSection() {
  return (
    <section
      id="alur-kerja"
      className="scroll-mt-16 bg-white py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-sky-700 mb-2">
            Alur Kerja Terhubung
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance mb-3">
            Satu kali catat di depan, langsung beres hingga laporan pengawas
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Seluruh modul bekerja dalam satu aliran data yang wajar, mengikuti cara kerja koperasi sehari-hari di Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKFLOW_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs font-medium text-teal-700 mb-2">
                  {stage.step}
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 leading-snug mb-2">
                  {stage.title}
                </h3>
                <p className="text-xs font-medium text-sky-800 leading-relaxed mb-4">
                  {stage.modules}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
