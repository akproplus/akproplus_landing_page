const COOPERATIVE_SHIFTS = [
  {
    number: '01',
    title: 'Tutup buku tidak lagi menunggu rekap manual akhir bulan',
    detail:
      'Begitu kasir menerima pembayaran atau staf gudang mencatat barang masuk, Accounting Engine langsung menyusun jurnal yang seimbang. Bendahara cukup meninjau hasilnya kapan saja.',
  },
  {
    number: '02',
    title: 'Angka gerai, gudang, dan rekening bank selalu berbicara bahasa yang sama',
    detail:
      'Tidak ada lagi cerita stok di catatan kantor berbeda dengan barang di rak waserda, atau uang setoran tunai yang terselip saat rekonsiliasi mutasi bank.',
  },
  {
    number: '03',
    title: 'Aset, produksi, hingga pembagian SHU tertata rapi untuk jangka panjang',
    detail:
      'Dari penyusutan kendaraan operasional, biaya bahan baku unit produksi, hingga kerjasama investasi mitra, semuanya terekam dengan perhitungan yang jelas.',
  },
  {
    number: '04',
    title: 'Ketenangan bagi pengurus, pengawas, dan seluruh anggota koperasi',
    detail:
      'Jejak aktivitas mencatat siapa yang membuat, mengubah, atau menyetujui setiap transaksi. Pemeriksaan pengawas sebelum RAT menjadi jauh lebih singkat dan transparan.',
  },
];

export function ValuePropositionSection() {
  return (
    <section
      id="tentang"
      className="scroll-mt-16 bg-white py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Editorial Thesis */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-teal-700 mb-3">
              Mengapa Koperasi Beralih ke AKPRO+
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance leading-snug mb-4">
              Dibangun untuk ritme kerja koperasi, bukan sekadar kumpulan spreadsheet terpisah
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Banyak koperasi tumbuh pesat di jumlah anggota dan unit usaha, tetapi pencatatannya masih terpecah: kasir memakai aplikasi sendiri, gudang mencatat di buku tulis, dan akuntansi menyusun laporan RAT dengan menyalin angka dari nol.
            </p>
            <p className="text-base text-slate-600 leading-relaxed">
              AKPRO+ merapikan alur kerja harian tersebut ke dalam 14 modul operasional yang saling terhubung, ringan dipelajari staf baru, dan siap diaudit kapan pun dibutuhkan.
            </p>
          </div>

          {/* Right Numbered Editorial List (hairline dividers, no nested cards) */}
          <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200">
            {COOPERATIVE_SHIFTS.map((item) => (
              <div
                key={item.number}
                className="py-6 first:pt-5 last:pb-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
              >
                <span className="sm:col-span-2 font-mono text-sm font-medium text-teal-700 tabular-nums pt-0.5">
                  {item.number}.
                </span>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
