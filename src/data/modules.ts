export type ModuleCategory =
  | 'semua'
  | 'keuangan'
  | 'niaga'
  | 'aset_produksi'
  | 'tata_kelola';

export interface OperationalModule {
  id:
    | 'accounting'
    | 'cash_bank'
    | 'sales'
    | 'purchasing'
    | 'pos'
    | 'inventory'
    | 'fixed_assets'
    | 'supplies'
    | 'hrm'
    | 'tax'
    | 'manufacturing'
    | 'budgeting'
    | 'investment'
    | 'audit';
  indexLabel: string;
  name: string;
  shortSubtitle: string;
  category: Exclude<ModuleCategory, 'semua'>;
  categoryLabel: string;
  mockupImage: string;
  mockupAlt: string;
  mockupCaption: string;
  summary: string;
  humanStory: string;
  keyCapabilities: string[];
  deliverables: string[];
}

export interface ShowcaseMockup {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  includedModules: string[];
  samplePreviewTitle: string;
  sampleRows: Array<{ label: string; value: string; note: string }>;
}

export const HERO_MOCKUP_IMAGE =
  '/src/assets/images/hero_koperasi_indonesia_1795770227742.jpg';

export const CATEGORY_TABS: Array<{ id: ModuleCategory; label: string }> = [
  { id: 'semua', label: 'Semua Modul' },
  { id: 'keuangan', label: 'Keuangan & Pajak' },
  { id: 'niaga', label: 'Niaga & Gudang' },
  { id: 'aset_produksi', label: 'Aset & Produksi' },
  { id: 'tata_kelola', label: 'SDM & Tata Kelola' },
];

export const SHOWCASE_MOCKUPS: ShowcaseMockup[] = [
  {
    id: 'keuangan',
    label: 'Akuntansi & Kas',
    title: 'Buku besar, Accounting Engine, dan rekonsiliasi bank dalam satu layar',
    description:
      'Setiap nota penjualan, kasir, hingga belanja pembelian langsung membentuk jurnal otomatis. Pengurus tidak perlu menyalin ulang mutasi bank ke lembar kerja terpisah saat tutup buku.',
    image: '/src/assets/images/foto_keuangan_akuntansi_1795770227812.jpg',
    imageAlt:
      'Ilustrasi meja kerja bagian keuangan dan pembukuan koperasi yang rapi',
    includedModules: [
      'Akuntansi & Laporan Keuangan',
      'Kas & Bank',
      'Anggaran & Biaya',
      'Manajemen Pajak',
    ],
    samplePreviewTitle: 'Ringkasan Tutup Buku Harian',
    sampleRows: [
      {
        label: 'Kas Operasional Gerai',
        value: 'Rp 48.250.000',
        note: 'Cocok dengan setoran kasir',
      },
      {
        label: 'Rekening Bank Koperasi',
        value: 'Rp 614.900.000',
        note: 'Terekonsiliasi 14:30 WIB',
      },
      {
        label: 'Jurnal Otomatis Hari Ini',
        value: '128 entri',
        note: 'Diposting oleh Accounting Engine',
      },
    ],
  },
  {
    id: 'niaga',
    label: 'Kasir & Gudang',
    title: 'Kasir gerai cepat yang langsung memotong stok gudang dan menghitung HPP',
    description:
      'Cocok untuk toko serba ada (waserda) maupun unit perdagangan koperasi. Mendukung harga khusus anggota dan non-anggota, barcode, serta kartu stok yang akurat.',
    image: '/src/assets/images/foto_gerai_gudang_1795770229193.jpg',
    imageAlt:
      'Suasana gerai toko serba ada dan rak penyimpanan stok barang koperasi yang tertata',
    includedModules: [
      'PoS / Kasir',
      'Penjualan',
      'Pembelian',
      'Manajemen Persediaan',
    ],
    samplePreviewTitle: 'Aktivitas Gerai & Gudang',
    sampleRows: [
      {
        label: 'Transaksi Kasir Hari Ini',
        value: '214 struk',
        note: '68% belanja anggota',
      },
      {
        label: 'SKU Stok Perlu Pesan Ulang',
        value: '9 barang',
        note: 'Batas minimum gudang utama',
      },
      {
        label: 'Tagihan Pemasok Jatuh Tempo',
        value: 'Rp 19.400.000',
        note: '3 faktur minggu ini',
      },
    ],
  },
  {
    id: 'aset_produksi',
    label: 'Aset & Produksi',
    title: 'Pantau nilai penyusutan aset, barang habis pakai, dan biaya batch produksi',
    description:
      'Dari kendaraan operasional dan mesin produksi hingga lisensi perangkat lunak tercatat umur ekonomisnya. Unit pengolahan koperasi juga bisa menghitung modal per batch produksi secara rapi.',
    image: '/src/assets/images/foto_aset_produksi_1795770229176.jpg',
    imageAlt:
      'Ruang pengolahan, perlengkapan kerja, dan pengelolaan aset unit produksi koperasi',
    includedModules: [
      'Manajemen Aset Tetap',
      'Manajemen Perlengkapan',
      'Manajemen Manufaktur',
    ],
    samplePreviewTitle: 'Catatan Aset & Unit Produksi',
    sampleRows: [
      {
        label: 'Nilai Buku Aset Tetap',
        value: 'Rp 1.240.000.000',
        note: 'Berwujud & tidak berwujud',
      },
      {
        label: 'Penyusutan Bulan Berjalan',
        value: 'Rp 14.850.000',
        note: 'Masuk biaya otomatis',
      },
      {
        label: 'Batch Produksi Aktif',
        value: '4 batch',
        note: 'HPP rata-rata Rp 18.400/kg',
      },
    ],
  },
  {
    id: 'tata_kelola',
    label: 'SDM & Audit',
    title: 'Penggajian staf, bagi hasil kerjasama, dan jejak audit untuk pengawas',
    description:
      'Setiap perubahan angka atau persetujuan transaksi terekam nama pengguna dan waktunya. Pengurus dan badan pengawas bisa memeriksa laporan tanpa rasa ragu menjelang RAT.',
    image: '/src/assets/images/foto_rapat_tatakelola_1795770230227.jpg',
    imageAlt:
      'Ruang rapat pengurus dan pengawas koperasi untuk koordinasi SDM, kemitraan, dan audit',
    includedModules: [
      'Manajemen SDM',
      'Manajemen Pajak',
      'Manajemen Investasi & Kerjasama',
      'Audit & Jejak Aktivitas',
    ],
    samplePreviewTitle: 'Kepatuhan & Tata Kelola',
    sampleRows: [
      {
        label: 'Slip Gaji & PPh 21 Staf',
        value: '32 karyawan',
        note: 'Siap bayar tanggal 25',
      },
      {
        label: 'Proyek Kerjasama Mitra',
        value: '6 perjanjian',
        note: 'Bagi hasil berjalan tepat jadwal',
      },
      {
        label: 'Riwayat Audit Tercatat',
        value: '100% aktivitas',
        note: 'Tidak bisa dihapus sepihak',
      },
    ],
  },
];

export const OPERATIONAL_MODULES: OperationalModule[] = [
  {
    id: 'accounting',
    indexLabel: '01',
    name: 'Akuntansi & Laporan Keuangan',
    shortSubtitle: 'Termasuk Accounting Engine otomatis',
    category: 'keuangan',
    categoryLabel: 'Keuangan & Pajak',
    mockupImage: '/src/assets/images/foto_keuangan_akuntansi_1795770227812.jpg',
    mockupAlt: 'Ilustrasi meja kerja pembukuan dan laporan keuangan koperasi',
    mockupCaption: 'Ilustrasi aktivitas pembukuan, pemetaan Accounting Engine, dan neraca koperasi',
    summary:
      'Menyusun jurnal, buku besar, neraca, hingga perhitungan hasil usaha secara otomatis dari transaksi harian lewat Accounting Engine.',
    humanStory:
      'Saat menjelang Rapat Anggota Tahunan (RAT), bagian akuntansi tidak perlu lembur mencocokkan ratusan bukti kas dan nota penjualan. Accounting Engine menerjemahkan setiap transaksi operasional menjadi jurnal seimbang sesuai aturan akun koperasi.',
    keyCapabilities: [
      'Accounting Engine yang memetakan jurnal otomatis dari penjualan, kasir, pembelian, stok, hingga penyusutan',
      'Struktur bagan akun (COA) fleksibel mengikuti standar akuntansi koperasi Indonesia',
      'Laporan Neraca, Perhitungan Hasil Usaha (PHU), Arus Kas, dan Perubahan Ekuitas secara real-time',
      'Fitur tutup buku bulanan dan tahunan agar angka periode lalu tetap terkunci aman',
    ],
    deliverables: [
      'Neraca Saldo & Buku Besar',
      'Laporan Keuangan Siap RAT',
      'Jurnal Penyesuaian & Tutup Buku',
    ],
  },
  {
    id: 'cash_bank',
    indexLabel: '02',
    name: 'Kas & Bank',
    shortSubtitle: 'Arus kas tunai dan rekening bank',
    category: 'keuangan',
    categoryLabel: 'Keuangan & Pajak',
    mockupImage: '/src/assets/images/mod_kas_bank_1795770718347.jpg',
    mockupAlt: 'Kotak kas baja dan amplop setoran bank di meja bendahara koperasi',
    mockupCaption: 'Ilustrasi pengelolaan kas kecil, kas utama, dan dokumen setoran bank koperasi',
    summary:
      'Catat uang masuk, uang keluar, transfer antar kas, dan cocokkan mutasi rekening bank tanpa selisih yang terlewat.',
    humanStory:
      'Pengurus sering kesulitan melacak apakah uang tunai dari kasir sudah benar-benar disetor ke rekening bank koperasi. Modul ini mencatat posisi kas kecil, kas utama, dan setiap rekening bank secara terpisah namun tetap terhubung.',
    keyCapabilities: [
      'Multi-kas dan multi-rekening bank untuk memisahkan dana operasional tiap unit usaha',
      'Pencatatan kas bon, uang muka kerja, dan pertanggungjawaban biaya operasional',
      'Rekonsiliasi rekening koran untuk mendeteksi biaya admin bank atau transaksi tertunda',
      'Persetujuan berjenjang sebelum pengeluaran kas di atas nominal tertentu dicairkan',
    ],
    deliverables: [
      'Laporan Arus Kas Harian',
      'Bukti Kas Masuk & Kas Keluar',
      'Berita Acara Rekonsiliasi Bank',
    ],
  },
  {
    id: 'sales',
    indexLabel: '03',
    name: 'Penjualan',
    shortSubtitle: 'Penawaran, faktur, hingga piutang',
    category: 'niaga',
    categoryLabel: 'Niaga & Gudang',
    mockupImage: '/src/assets/images/mod_penjualan_1795770720013.jpg',
    mockupAlt: 'Petugas koperasi menyiapkan pengiriman paket penjualan grosir dengan troli',
    mockupCaption: 'Ilustrasi aktivitas penjualan partai besar, pengiriman barang, dan penagihan mitra',
    summary:
      'Kelola penjualan partai besar ke anggota maupun mitra usaha, lengkap dengan jadwal jatuh tempo dan status pembayaran piutang.',
    humanStory:
      'Untuk koperasi yang menyalurkan sembako, pupuk, atau hasil panen ke toko mitra secara kredit/tempo, penagihan yang terlambat sering mengganggu perputaran kas. Modul ini mengingatkan tanggal jatuh tempo sebelum piutang menumpuk.',
    keyCapabilities: [
      'Alur lengkap dari surat penawaran, surat jalan pengiriman, hingga faktur penjualan',
      'Pengaturan harga bertingkat: harga khusus anggota aktif, grosir, dan pelanggan umum',
      'Pemantauan umur piutang (aging schedule) dan pengingat faktur jatuh tempo',
      'Pencatatan retur penjualan dan potongan harga yang langsung mengoreksi stok serta piutang',
    ],
    deliverables: [
      'Faktur Penjualan & Surat Jalan',
      'Kartu Piutang Pelanggan & Anggota',
      'Rekap Omzet per Unit Usaha',
    ],
  },
  {
    id: 'purchasing',
    indexLabel: '04',
    name: 'Pembelian',
    shortSubtitle: 'Pengadaan barang dan hutang pemasok',
    category: 'niaga',
    categoryLabel: 'Niaga & Gudang',
    mockupImage: '/src/assets/images/mod_pembelian_1795770718967.jpg',
    mockupAlt: 'Petugas memeriksa karung komoditas dan peti barang masuk dari pemasok di gudang',
    mockupCaption: 'Ilustrasi penerimaan pengadaan barang dari pemasok dan pengecekan jumlah fisik',
    summary:
      'Kendalikan pengadaan barang dagangan maupun bahan baku dari permintaan beli, penerimaan barang, hingga pelunasan ke pemasok.',
    humanStory:
      'Pembelian barang tanpa pencocokan antara surat jalan dan faktur sering membuat koperasi membayar barang yang tidak pernah diterima gudang. Di sini, staf gudang dan keuangan memeriksa dokumen yang sama.',
    keyCapabilities: [
      'Pengajuan permintaan pembelian (PR) dan penerbitan Purchase Order (PO) resmi',
      'Pencocokan tiga dokumen: PO, Berita Acara Penerimaan Barang, dan Tagihan Pemasok',
      'Riwayat harga beli dari tiap pemasok untuk membantu pengurus memilih harga terbaik',
      'Jadwal pembayaran hutang usaha agar koperasi terhindar dari denda keterlambatan',
    ],
    deliverables: [
      'Surat Pesanan Pembelian (PO)',
      'Laporan Penerimaan Barang',
      'Daftar Hutang Usaha per Pemasok',
    ],
  },
  {
    id: 'pos',
    indexLabel: '05',
    name: 'PoS / Kasir',
    shortSubtitle: 'Layanan kasir cepat di gerai koperasi',
    category: 'niaga',
    categoryLabel: 'Niaga & Gudang',
    mockupImage: '/src/assets/images/foto_gerai_gudang_1795770229193.jpg',
    mockupAlt: 'Ilustrasi meja kasir gerai waserda koperasi yang bersih dan teratur',
    mockupCaption: 'Gambaran pelayanan kasir gerai waserda untuk transaksi anggota maupun umum',
    summary:
      'Layani antrean belanja anggota di waserda atau gerai ritel koperasi dengan cepat, mendukung barcode, QRIS, tunai, maupun potong simpanan.',
    humanStory:
      'Kasir toko koperasi butuh layar yang ringan, mudah dipahami staf baru, dan tidak macet saat jam ramai. Setiap akhir shift, kasir cukup tutup laci dan sistem mencocokkan uang fisik dengan catatan penjualan.',
    keyCapabilities: [
      'Pencarian barang cepat lewat barcode scanner maupun nama produk',
      'Identifikasi nomor anggota koperasi untuk rekap poin belanja dan perhitungan jasa anggota',
      'Menerima pembayaran tunai, transfer, QRIS, maupun pembayaran tempo anggota',
      'Laporan tutup shift kasir untuk serah terima uang tunai antar petugas',
    ],
    deliverables: [
      'Struk Belanja Anggota & Umum',
      'Rekap Tutup Shift Kasir Harian',
      'Laporan Produk Terlaris Gerai',
    ],
  },
  {
    id: 'inventory',
    indexLabel: '06',
    name: 'Manajemen Persediaan',
    shortSubtitle: 'Stok gudang, multi-lokasi, dan stock opname',
    category: 'niaga',
    categoryLabel: 'Niaga & Gudang',
    mockupImage: '/src/assets/images/mod_persediaan_1795770719107.jpg',
    mockupAlt: 'Lorong rak gudang koperasi berisi kotak persediaan, stoples, dan wadah penyimpanan rapi',
    mockupCaption: 'Ilustrasi penataan rak stok gudang multi-lokasi dan pengendalian persediaan',
    summary:
      'Ketahui jumlah stok nyata di setiap rak dan gudang cabang, lengkap dengan riwayat keluar-masuk barang dan peringatan stok menipis.',
    humanStory:
      'Selisih stok antara catatan buku dan barang fisik di gudang bisa menggerus sisa hasil usaha koperasi. Dengan kartu stok yang tercatat per transaksi, tim gudang mudah melacak siapa yang memindahkan atau mengeluarkan barang.',
    keyCapabilities: [
      'Pemantauan stok multi-gudang dan transfer barang antar cabang gerai',
      'Perhitungan nilai persediaan otomatis (FIFO / Rata-Rata Tertimbang)',
      'Peringatan batas stok minimum dan pemantauan tanggal kedaluwarsa barang',
      'Lembar kerja Stock Opname untuk penyesuaian selisih barang rusak atau hilang',
    ],
    deliverables: [
      'Kartu Stok per Item & Gudang',
      'Laporan Valuasi Persediaan',
      'Berita Acara Stock Opname',
    ],
  },
  {
    id: 'fixed_assets',
    indexLabel: '07',
    name: 'Manajemen Aset Tetap',
    shortSubtitle: 'Aset berwujud & tidak berwujud beserta penyusutan',
    category: 'aset_produksi',
    categoryLabel: 'Aset & Produksi',
    mockupImage: '/src/assets/images/mod_aset_tetap_1795770719887.jpg',
    mockupAlt: 'Kendaraan operasional putih terparkir rapi di halaman gedung kantor koperasi modern',
    mockupCaption: 'Ilustrasi inventaris gedung, kendaraan operasional, dan aset tetap milik koperasi',
    summary:
      'Catat seluruh aset milik koperasi—baik berwujud seperti tanah, ruko, kendaraan, maupun tidak berwujud seperti hak paten dan lisensi—beserta penyusutannya.',
    humanStory:
      'Banyak koperasi memiliki kendaraan operasional, mesin, hingga lisensi sistem, tetapi daftarnya masih tersebar di file terpisah dan penyusutannya baru dihitung setahun sekali. Modul ini menghitung penyusutan tiap bulan secara otomatis.',
    keyCapabilities: [
      'Registrasi aset tetap berwujud (bangunan, kendaraan, peralatan) dan tidak berwujud (lisensi, hak cipta)',
      'Perhitungan penyusutan dan amortisasi bulanan otomatis (Garis Lurus atau Saldo Menurun)',
      'Pelacakan penanggung jawab aset, lokasi penempatan, dan jadwal servis berkala',
      'Pencatatan pelepasan, penjualan, atau penghapusan aset beserta perhitungan laba/rugi pelepasannya',
    ],
    deliverables: [
      'Daftar Inventaris Aset Tetap',
      'Jadwal Penyusutan & Amortisasi',
      'Kartu Riwayat Pemeliharaan Aset',
    ],
  },
  {
    id: 'supplies',
    indexLabel: '08',
    name: 'Manajemen Perlengkapan',
    shortSubtitle: 'Kontrol barang habis pakai operasional',
    category: 'aset_produksi',
    categoryLabel: 'Aset & Produksi',
    mockupImage: '/src/assets/images/mod_perlengkapan_1795770721049.jpg',
    mockupAlt: 'Lemari kayu berisi tumpukan kertas, selongsong kemasan, selotip, dan perlengkapan kantor',
    mockupCaption: 'Ilustrasi penyimpanan ATK, kemasan, dan barang habis pakai operasional koperasi',
    summary:
      'Pisahkan pencatatan barang dagangan dengan perlengkapan habis pakai seperti ATK, kertas struk, kemasan, dan seragam agar biaya kantor lebih terkendali.',
    humanStory:
      'Perlengkapan kantor dan bahan pengemas sering dibeli berulang tanpa tahu divisi mana yang paling banyak memakai. Pencatatan terpisah menjaga stok barang dagangan tetap bersih sekaligus menghemat pengeluaran rutin.',
    keyCapabilities: [
      'Katalog khusus perlengkapan habis pakai yang terpisah dari stok barang jual',
      'Permintaan pengambilan perlengkapan oleh tiap unit atau cabang',
      'Pembebanan otomatis nilai pemakaian perlengkapan ke pos biaya departemen terkait',
      'Notifikasi saat persediaan perlengkapan penting hampir habis',
    ],
    deliverables: [
      'Laporan Pemakaian Perlengkapan per Unit',
      'Saldo Sisa Perlengkapan Kantor',
      'Rekap Pengeluaran Barang Habis Pakai',
    ],
  },
  {
    id: 'hrm',
    indexLabel: '09',
    name: 'Manajemen SDM',
    shortSubtitle: 'Data karyawan, absensi, hingga penggajian',
    category: 'tata_kelola',
    categoryLabel: 'SDM, Investasi & Audit',
    mockupImage: '/src/assets/images/foto_rapat_tatakelola_1795770230227.jpg',
    mockupAlt: 'Ilustrasi ruang koordinasi pengurus dan staf pengelola koperasi',
    mockupCaption: 'Gambaran pengelolaan profil staf koperasi, cuti, tunjangan, dan slip gaji bulanan',
    summary:
      'Kelola data pegawai pengelola koperasi, kehadiran, cuti, struktur gaji, hingga pencetakan slip gaji bulanan yang langsung terjurnal ke bagian keuangan.',
    humanStory:
      'Mengelola karyawan di berbagai gerai atau unit kerja butuh kepastian data kontrak, tunjangan, lembur, dan potongan BPJS. Bagian SDM dan bendahara tidak lagi perlu menghitung manual satu per satu setiap akhir bulan.',
    keyCapabilities: [
      'Database pegawai pengelola lengkap dengan riwayat kontrak, jabatan, dan penempatan unit',
      'Rekap kehadiran, pengajuan izin, cuti tahunan, serta perhitungan lembur',
      'Perhitungan gaji bulanan otomatis termasuk tunjangan, potongan pinjaman karyawan, dan BPJS',
      'Distribusi slip gaji rapi dan pembuatan jurnal beban gaji otomatis',
    ],
    deliverables: [
      'Slip Gaji Karyawan Bulanan',
      'Rekap Kehadiran & Lembur',
      'Laporan Beban Gaji per Unit Kerja',
    ],
  },
  {
    id: 'tax',
    indexLabel: '10',
    name: 'Manajemen Pajak',
    shortSubtitle: 'Perekaman PPN, PPh, dan kesiapan pelaporan',
    category: 'keuangan',
    categoryLabel: 'Keuangan & Pajak',
    mockupImage: '/src/assets/images/mod_pajak_1795770720524.jpg',
    mockupAlt: 'Deretan map arsip dokumen pajak berwarna hijau kebiruan dan abu-abu di meja kerja',
    mockupCaption: 'Ilustrasi pengarsipan bukti potong PPh, faktur PPN, dan berkas kepatuhan pajak',
    summary:
      'Rekam pemotongan PPh dan penghitungan PPN dari setiap transaksi agar kewajiban pajak koperasi selalu tepat waktu dan mudah diperiksa.',
    humanStory:
      'Aturan pajak untuk koperasi—mulai dari PPh 21 staf, PPh final atas bunga/sewa, hingga PPN unit perdagangan—sering memakan waktu saat harus direkap manual. Semua bukti potong dan pajak transaksi kini terkumpul di satu tempat.',
    keyCapabilities: [
      'Perhitungan otomatis PPN Masukan dan PPN Keluaran langsung dari faktur beli dan jual',
      'Perekaman PPh 21 karyawan, PPh 23 jasa mitra, serta PPh Final 4(2) sewa atau simpanan',
      'Penyusunan kertas kerja rekonsiliasi fiskal untuk persiapan SPT Tahunan Badan Koperasi',
      'Kalender pengingat batas setor dan lapor pajak bulanan agar bebas sanksi keterlambatan',
    ],
    deliverables: [
      'Rekap PPN Masukan & Keluaran',
      'Daftar Pemotongan PPh Bulanan',
      'Kertas Kerja Persiapan SPT Tahunan',
    ],
  },
  {
    id: 'manufacturing',
    indexLabel: '11',
    name: 'Manajemen Manufaktur',
    shortSubtitle: 'Resep bahan, alur produksi, dan hitung HPP',
    category: 'aset_produksi',
    categoryLabel: 'Aset & Produksi',
    mockupImage: '/src/assets/images/foto_aset_produksi_1795770229176.jpg',
    mockupAlt: 'Ilustrasi area pengolahan dan pengemasan unit produksi koperasi yang bersih',
    mockupCaption: 'Ilustrasi perencanaan bahan baku, perintah kerja produksi, dan hitung HPP aktual',
    summary:
      'Dirancang untuk koperasi produsen atau unit pengolahan: atur komposisi bahan baku, pantau proses produksi per batch, dan dapatkan harga pokok produksi yang akurat.',
    humanStory:
      'Koperasi susu, kopi, kerajinan, atau pengemasan sering bingung menentukan harga jual yang sehat karena biaya bahan baku dan tenaga kerja tidak terukur per batch. Modul ini memastikan setiap produk jadi membawa nilai HPP yang nyata.',
    keyCapabilities: [
      'Penyusunan Bill of Materials (BOM) atau resep komposisi bahan baku standar',
      'Penerbitan Perintah Kerja Produksi (Work Order) dan pengambilan bahan dari gudang',
      'Pencatatan biaya tenaga kerja langsung dan overhead pabrik ke dalam batch produksi',
      'Laporan hasil produksi jadi, susut produksi (waste), serta HPP per unit barang',
    ],
    deliverables: [
      'Kartu Komposisi Bahan (BOM)',
      'Laporan Biaya Produksi per Batch',
      'Kalkulasi HPP Barang Jadi',
    ],
  },
  {
    id: 'budgeting',
    indexLabel: '12',
    name: 'Anggaran & Biaya',
    shortSubtitle: 'Rencana kerja anggaran (RAPBK) vs realisasi',
    category: 'keuangan',
    categoryLabel: 'Keuangan & Pajak',
    mockupImage: '/src/assets/images/mod_anggaran_1795770721204.jpg',
    mockupAlt: 'Balok kayu berjenjang di samping buku catatan dan penggaris kuningan untuk perencanaan anggaran',
    mockupCaption: 'Ilustrasi perbandingan target anggaran tahunan (RAPBK) terhadap realisasi biaya',
    summary:
      'Susun Rencana Anggaran Pendapatan dan Belanja Koperasi (RAPBK) per divisi lalu pantau realisasinya secara langsung sebelum pengeluaran membengkak.',
    humanStory:
      'Anggaran yang disahkan di RAT sering kali baru dievaluasi kembali pada akhir tahun berikutnya. Dengan pemantauan real-time, ketua dan bendahara bisa melihat pos mana yang sudah mendekati batas pagu setiap minggu.',
    keyCapabilities: [
      'Penyusunan anggaran tahunan dan rincian bulanan per unit usaha atau pos akun biaya',
      'Peringatan otomatis apabila pengajuan kas atau pembelian melebihi sisa pagu anggaran',
      'Grafik dan tabel perbandingan Anggaran vs Realisasi (Variance Report) dalam persen dan rupiah',
      'Dukungan revisi anggaran terdokumentasi jika disepakati dalam rapat pengurus',
    ],
    deliverables: [
      'Dokumen RAPBK Terstruktur',
      'Laporan Realisasi vs Anggaran',
      'Analisis Selisih Biaya per Divisi',
    ],
  },
  {
    id: 'investment',
    indexLabel: '13',
    name: 'Manajemen Investasi & Kerjasama',
    shortSubtitle: 'Modal penyertaan, proyek mitra, dan bagi hasil',
    category: 'tata_kelola',
    categoryLabel: 'SDM, Investasi & Audit',
    mockupImage: '/src/assets/images/mod_investasi_1795770728680.jpg',
    mockupAlt: 'Dua mitra usaha berjabat tangan di ruang rapat sebagai simbol kerjasama dan penyertaan modal',
    mockupCaption: 'Ilustrasi kemitraan usaha, penyertaan modal, dan kesepakatan bagi hasil koperasi',
    summary:
      'Catat dan pantau penyertaan modal koperasi pada pihak ketiga, proyek kerjasama bagi hasil, serta deposito secara terukur dan transparan.',
    humanStory:
      'Ketika koperasi menjalin kerjasama usaha bersama mitra atau menanamkan dana cadangan, pencatatan porsi modal, periode kontrak, dan realisasi bagi hasil harus jelas agar bisa dipertanggungjawabkan ke seluruh anggota.',
    keyCapabilities: [
      'Pencatatan portofolio kerjasama usaha, penyertaan modal, dan penempatan dana koperasi',
      'Pengaturan skema bagi hasil (nisbah/persentase) dan jadwal jatuh tempo pengembalian',
      'Pelacakan realisasi imbal hasil yang diterima vs proyeksi awal perjanjian',
      'Penyimpanan ringkasan dokumen perjanjian kerjasama dan pengingat masa berakhir kontrak',
    ],
    deliverables: [
      'Laporan Portofolio Investasi & Kerjasama',
      'Jadwal Penerimaan Bagi Hasil',
      'Evaluasi Kinerja Tiap Proyek Mitra',
    ],
  },
  {
    id: 'audit',
    indexLabel: '14',
    name: 'Audit & Jejak Aktivitas',
    shortSubtitle: 'Rekam jejak transaksi dan kontrol pengawas',
    category: 'tata_kelola',
    categoryLabel: 'SDM, Investasi & Audit',
    mockupImage: '/src/assets/images/mod_audit_1795770722398.jpg',
    mockupAlt: 'Kaca pembesar di atas buku catatan arsip terbuka dan kotak dokumen tersegel untuk audit',
    mockupCaption: 'Ilustrasi pemeriksaan jejak aktivitas dan kelengkapan arsip untuk badan pengawas',
    summary:
      'Rekam setiap aktivitas buat, ubah, setujui, atau hapus secara otomatis dengan rincian pelaku dan waktu kejadian untuk ketenangan pengurus dan pengawas.',
    humanStory:
      'Kepercayaan anggota adalah fondasi koperasi. Apabila suatu saat ada pemeriksaan dari badan pengawas internal maupun auditor eksternal, setiap perubahan angka transaksi memiliki jejak kronologis yang tidak bisa dimanipulasi.',
    keyCapabilities: [
      'Pencatatan otomatis setiap aktivitas masuk sistem, pembuatan, perubahan, dan pembatalan dokumen',
      'Perbandingan data sebelum dan sesudah diubah (before/after snapshot) per baris transaksi',
      'Pencarian jejak audit cepat berdasarkan nama pengguna, tanggal, modul, atau nomor bukti',
      'Ekspor laporan riwayat audit untuk keperluan pemeriksaan pengawas koperasi dan akuntan publik',
    ],
    deliverables: [
      'Log Jejak Aktivitas Kronologis',
      'Laporan Perubahan Transaksi Kritis',
      'Ekspor Kertas Kerja Pemeriksaan Pengawas',
    ],
  },
];
