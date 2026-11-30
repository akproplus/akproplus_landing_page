export type PlanId = 'trial' | 'basic' | 'pro' | 'ultimate';
export type BillingCycle = 'monthly' | 'quarterly' | 'annual';

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  tagline: string;
  monthlyPromoPrice: number;
  strikethroughMonthlyPrice: number;
  recommended?: boolean;
  userLimitLabel: string;
  branchLimitLabel: string;
  highlights: string[];
  includedModuleGroups: string;
}

export interface PaymentChannel {
  id: string;
  label: string;
  bankName: string;
  category: 'Virtual Account';
  accountLabel: string;
  accountHolder: string;
}

export interface SubscriptionQuote {
  planId: PlanId;
  billingCycle: BillingCycle;
  cycleLabel: string;
  months: number;
  discountRate: number;
  monthlyUnitPrice: number;
  baseTotalBeforeDiscount: number;
  discountAmount: number;
  finalPayableAmount: number;
  effectiveMonthlyPrice: number;
  strikethroughTotal: number;
}

export interface SubscriptionWhatsAppRequest {
  planId: PlanId;
  billingCycle: BillingCycle;
  customerName: string;
  customerEmail: string;
}

export const PORTAL_AUTH_URL = 'https://koperasi.akproplus.com';
export const ADMIN_WHATSAPP_E164 = '6285195522551';
export const ADMIN_WHATSAPP_DISPLAY = '085195522551';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'trial',
    name: 'Uji Coba Gratis',
    tagline: 'Untuk pengurus yang ingin mencoba alur kerja nyata selama 1 bulan penuh.',
    monthlyPromoPrice: 0,
    strikethroughMonthlyPrice: 149000,
    userLimitLabel: 'Hingga 3 pengguna aktif',
    branchLimitLabel: '1 gerai / unit usaha',
    includedModuleGroups: 'Akses modul inti operasional & pembukuan',
    highlights: [
      'Gratis 30 hari penuh tanpa kewajiban perpanjangan',
      'Akuntansi, Accounting Engine, Kas & Bank, dan PoS / Kasir',
      'Simulasi data awal dan laporan keuangan siap RAT',
      'Dukungan panduan awal melalui WhatsApp resmi',
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Pas untuk koperasi ritel, waserda, atau unit perdagangan tunggal.',
    monthlyPromoPrice: 149000,
    strikethroughMonthlyPrice: 199000,
    userLimitLabel: 'Hingga 5 pengguna aktif',
    branchLimitLabel: '1 gerai & 1 gudang',
    includedModuleGroups: 'Akuntansi, Kas & Bank, Penjualan, Pembelian, Kasir, Stok',
    highlights: [
      'Pembukuan otomatis melalui Accounting Engine',
      'Kasir gerai (PoS) lengkap dengan pemindai barcode & QRIS',
      'Kartu stok gudang dan pencatatan hutang-piutang mitra',
      'Laporan Neraca, PHU, dan arus kas harian siap ekspor',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Pilihan utama koperasi serba usaha dengan beberapa unit dan aset tetap.',
    monthlyPromoPrice: 349000,
    strikethroughMonthlyPrice: 449000,
    recommended: true,
    userLimitLabel: 'Hingga 15 pengguna aktif',
    branchLimitLabel: 'Hingga 5 cabang / unit usaha',
    includedModuleGroups: 'Seluruh fitur Basic + Aset Tetap, Perlengkapan, Pajak, SDM & Anggaran',
    highlights: [
      'Penyusutan aset berwujud & tidak berwujud secara otomatis',
      'Manajemen perlengkapan kantor dan pemantauan pagu RAPBK',
      'Penggajian staf (SDM) serta perekaman PPN dan PPh',
      'Rekonsiliasi multi-rekening bank antar unit usaha',
    ],
  },
  {
    id: 'ultimate',
    name: 'Ultimate',
    tagline: 'Untuk koperasi produsen, skala besar, dan tata kelola pengawasan lengkap.',
    monthlyPromoPrice: 599000,
    strikethroughMonthlyPrice: 749000,
    userLimitLabel: 'Pengguna tidak terbatas',
    branchLimitLabel: 'Multi-cabang tanpa batas',
    includedModuleGroups: 'Seluruh 14 modul termasuk Manufaktur, Investasi & Audit Trail',
    highlights: [
      'Seluruh 14 modul operasional aktif dalam satu sistem',
      'Manajemen manufaktur: komposisi bahan (BOM) dan HPP per batch',
      'Portofolio investasi & kerjasama bagi hasil dengan mitra',
      'Audit & Jejak Aktivitas kronologis lengkap untuk badan pengawas',
    ],
  },
];

export const OFFICIAL_PAYMENT_CHANNEL: PaymentChannel = {
  id: 'va_bnc',
  label: 'Bank Neo Commerce Virtual Account',
  bankName: 'Bank Neo Commerce',
  category: 'Virtual Account',
  accountLabel: '9010008431717703109',
  accountHolder: 'PT Aksa Karya Profesional',
};

export const PAYMENT_CHANNELS: PaymentChannel[] = [OFFICIAL_PAYMENT_CHANNEL];

const CYCLE_CONFIG: Record<
  BillingCycle,
  { months: number; discountRate: number; label: string }
> = {
  monthly: { months: 1, discountRate: 0, label: 'Bulanan (1 Bulan)' },
  quarterly: { months: 3, discountRate: 0.05, label: 'Triwulan (3 Bulan · Hemat 5%)' },
  annual: { months: 12, discountRate: 0.1, label: 'Tahunan (12 Bulan · Hemat 10%)' },
};

export function calculateSubscriptionQuote(
  planId: PlanId,
  billingCycle: BillingCycle
): SubscriptionQuote {
  const plan =
    SUBSCRIPTION_PLANS.find((item) => item.id === planId) ?? SUBSCRIPTION_PLANS[0];

  if (plan.id === 'trial') {
    return {
      planId: 'trial',
      billingCycle: 'monthly',
      cycleLabel: CYCLE_CONFIG.monthly.label,
      months: 1,
      discountRate: 0,
      monthlyUnitPrice: 0,
      baseTotalBeforeDiscount: 0,
      discountAmount: 0,
      finalPayableAmount: 0,
      effectiveMonthlyPrice: 0,
      strikethroughTotal: plan.strikethroughMonthlyPrice,
    };
  }

  const cycle = CYCLE_CONFIG[billingCycle];
  const monthlyUnitPrice = plan.monthlyPromoPrice;
  const baseTotalBeforeDiscount = monthlyUnitPrice * cycle.months;
  const discountAmount = Math.round(baseTotalBeforeDiscount * cycle.discountRate);
  const finalPayableAmount = baseTotalBeforeDiscount - discountAmount;
  const effectiveMonthlyPrice = Math.round(finalPayableAmount / cycle.months);
  const strikethroughTotal = plan.strikethroughMonthlyPrice * cycle.months;

  return {
    planId: plan.id,
    billingCycle,
    cycleLabel: cycle.label,
    months: cycle.months,
    discountRate: cycle.discountRate,
    monthlyUnitPrice,
    baseTotalBeforeDiscount,
    discountAmount,
    finalPayableAmount,
    effectiveMonthlyPrice,
    strikethroughTotal,
  };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildSubscriptionWhatsAppUrl(
  request: SubscriptionWhatsAppRequest
): string {
  const plan =
    SUBSCRIPTION_PLANS.find((item) => item.id === request.planId) ??
    SUBSCRIPTION_PLANS[0];
  const quote = calculateSubscriptionQuote(request.planId, request.billingCycle);

  const lines = [
    'Halo Admin AKPRO+, saya ingin mengajukan aktivasi paket langganan AKPRO+ dan memohon pengiriman link pembayaran resmi.',
    '',
    `Nama Koperasi: ${request.customerName.trim() || '-'}`,
    `Email Akun: ${request.customerEmail.trim() || '-'}`,
    `Paket Dipilih: ${plan.name}`,
    `Siklus Tagihan: ${quote.cycleLabel}`,
    `Estimasi Total: ${formatRupiah(quote.finalPayableAmount)}`,
    '',
    `Rekening Pembayaran: ${OFFICIAL_PAYMENT_CHANNEL.bankName} — Virtual Account ${OFFICIAL_PAYMENT_CHANNEL.accountLabel} a.n. ${OFFICIAL_PAYMENT_CHANNEL.accountHolder}`,
  ];

  return `https://wa.me/${ADMIN_WHATSAPP_E164}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}
