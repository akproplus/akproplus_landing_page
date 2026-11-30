import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Landmark,
  MessageCircle,
} from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import type { PageRoute } from '../utils/navigation';
import {
  ADMIN_WHATSAPP_DISPLAY,
  OFFICIAL_PAYMENT_CHANNEL,
  PORTAL_AUTH_URL,
  SUBSCRIPTION_PLANS,
  buildSubscriptionWhatsAppUrl,
  calculateSubscriptionQuote,
  formatRupiah,
  type BillingCycle,
  type PlanId,
} from '../utils/subscriptionPlans';

interface PricingPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CYCLE_OPTIONS: Array<{
  id: BillingCycle;
  label: string;
}> = [
  { id: 'monthly', label: 'Bulanan (1 Bln)' },
  { id: 'quarterly', label: 'Triwulan (3 Bln · -5%)' },
  { id: 'annual', label: 'Tahunan (12 Bln · -10%)' },
];

const FEATURE_COMPARISON = [
  {
    feature: 'Akuntansi, Accounting Engine & Laporan RAT',
    trial: 'Termasuk',
    basic: 'Termasuk',
    pro: 'Termasuk',
    ultimate: 'Termasuk',
  },
  {
    feature: 'Kas & Bank serta Rekonsiliasi Mutasi',
    trial: 'Termasuk',
    basic: 'Termasuk',
    pro: 'Termasuk',
    ultimate: 'Termasuk',
  },
  {
    feature: 'Penjualan, Pembelian, PoS / Kasir & Persediaan',
    trial: 'Termasuk',
    basic: 'Termasuk',
    pro: 'Termasuk',
    ultimate: 'Termasuk',
  },
  {
    feature: 'Aset Tetap (Berwujud & Tidak Berwujud) & Perlengkapan',
    trial: 'Terbatas',
    basic: '—',
    pro: 'Termasuk',
    ultimate: 'Termasuk',
  },
  {
    feature: 'Manajemen SDM, Pajak & Anggaran RAPBK',
    trial: 'Terbatas',
    basic: '—',
    pro: 'Termasuk',
    ultimate: 'Termasuk',
  },
  {
    feature: 'Manajemen Manufaktur (BOM & HPP Batch)',
    trial: '—',
    basic: '—',
    pro: '—',
    ultimate: 'Termasuk',
  },
  {
    feature: 'Manajemen Investasi & Kerjasama Mitra',
    trial: '—',
    basic: '—',
    pro: '—',
    ultimate: 'Termasuk',
  },
  {
    feature: 'Audit & Jejak Aktivitas (Audit Trail)',
    trial: 'Dasar',
    basic: 'Dasar',
    pro: 'Lengkap',
    ultimate: 'Lengkap + Ekspor',
  },
  {
    feature: 'Batas Pengguna & Cabang Gerai',
    trial: '3 pengguna · 1 gerai',
    basic: '5 pengguna · 1 gerai',
    pro: '15 pengguna · 5 cabang',
    ultimate: 'Tanpa batas',
  },
];

const PRICING_FAQS = [
  {
    q: 'Bagaimana alur pembayaran setelah saya memilih paket di sini?',
    a: 'Setelah memilih paket dan mengisi data koperasi, klik Ajukan via WhatsApp (085195522551). Pesan rincian paket akan terisi otomatis, lalu admin kami akan memeriksa dan mengirimkan tautan pembayaran resmi menuju Virtual Account Bank Neo Commerce (9010008431717703109) a.n. PT Aksa Karya Profesional.',
  },
  {
    q: 'Apa yang terjadi setelah masa Uji Coba Gratis 1 bulan berakhir?',
    a: 'Seluruh data pembukuan, stok barang, dan daftar akun koperasi Anda tetap tersimpan aman. Anda cukup memilih paket Basic, Pro, atau Ultimate dan mengonfirmasi ke admin WhatsApp atau melalui portal koperasi.akproplus.com.',
  },
  {
    q: 'Apakah koperasi bisa naik paket sewaktu-waktu jika unit usaha bertambah?',
    a: 'Bisa. Kapan pun unit usaha koperasi berkembang—misalnya membuka cabang waserda baru atau unit pengolahan—pengurus dapat beralih ke paket lebih tinggi tanpa memindahkan ulang data lama.',
  },
];

interface SimulatorErrors {
  coopName?: string;
  email?: string;
}

export function PricingPage({ onNavigate }: PricingPageProps) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [simPlanId, setSimPlanId] = useState<PlanId>('pro');
  const [simCoopName, setSimCoopName] = useState<string>('');
  const [simEmail, setSimEmail] = useState<string>('');
  const [simErrors, setSimErrors] = useState<SimulatorErrors>({});
  const [requestPrepared, setRequestPrepared] = useState(false);
  const [copiedVa, setCopiedVa] = useState(false);

  const selectedPlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === simPlanId) ?? SUBSCRIPTION_PLANS[0];
  const simQuote = calculateSubscriptionQuote(simPlanId, billingCycle);

  const handleSelectPlanForRequest = (planId: PlanId) => {
    setSimPlanId(planId);
    setRequestPrepared(false);
    const el = document.getElementById('pengajuan-paket');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyVirtualAccount = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_PAYMENT_CHANNEL.accountLabel);
      setCopiedVa(true);
      setTimeout(() => setCopiedVa(false), 2000);
    } catch {
      setCopiedVa(false);
    }
  };

  const handlePrepareWhatsAppRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: SimulatorErrors = {};

    if (!simCoopName.trim() || simCoopName.trim().length < 3) {
      nextErrors.coopName = 'Mohon isi nama koperasi Anda (minimal 3 karakter).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!simEmail.trim() || !emailRegex.test(simEmail.trim())) {
      nextErrors.email = 'Masukkan alamat email aktif pengurus atau admin koperasi.';
    }

    setSimErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setRequestPrepared(false);
      return;
    }

    setRequestPrepared(true);
  };

  const whatsappCheckoutUrl = buildSubscriptionWhatsAppUrl({
    planId: simPlanId,
    billingCycle,
    customerName: simCoopName.trim(),
    customerEmail: simEmail.trim(),
  });

  return (
    <>
      <PageBanner
        currentPageLabel="Harga"
        kicker="Paket & Harga Langganan"
        title="Biaya Langganan Transparan dengan Uji Coba Gratis 1 Bulan Penuh"
        description="Mulai dari Rp 0 untuk mencoba langsung operasional koperasi Anda, atau pilih paket Triwulan (hemat 5%) dan Tahunan (hemat 10%) dengan aktivasi terpandu bersama admin resmi kami."
        onNavigate={onNavigate}
      />

      {/* Main Pricing Cards + Cycle Switcher */}
      <section className="bg-white py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Pilih Siklus Pembayaran
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Harga langsung menyesuaikan potongan siklus Triwulan (5%) atau Tahunan (10%).
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="Pilih siklus pembayaran"
              className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg shrink-0"
            >
              {CYCLE_OPTIONS.map((opt) => {
                const isActive = billingCycle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => {
                      setBillingCycle(opt.id);
                      setRequestPrepared(false);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Plan Cards */}
          <div
            data-testid="pricing-cards-grid"
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch"
          >
            {SUBSCRIPTION_PLANS.map((plan) => {
              const quote = calculateSubscriptionQuote(plan.id, billingCycle);
              const isTrial = plan.id === 'trial';

              return (
                <article
                  key={plan.id}
                  data-plan-id={plan.id}
                  className={`rounded-2xl border p-6 flex flex-col justify-between ${
                    plan.recommended
                      ? 'border-teal-600 bg-teal-50/25'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {plan.name}
                      </h3>
                      {plan.recommended && (
                        <span className="text-xs font-semibold text-teal-700">
                          Paling Populer
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-500 mb-4">
                      {plan.userLimitLabel} · {plan.branchLimitLabel}
                    </p>

                    <div className="pb-5 mb-5 border-b border-slate-200">
                      <p className="text-xs text-slate-400 line-through tabular-nums">
                        {isTrial
                          ? `${formatRupiah(quote.strikethroughTotal)} / bln`
                          : billingCycle === 'monthly'
                          ? `${formatRupiah(plan.strikethroughMonthlyPrice)} / bln`
                          : `${formatRupiah(quote.baseTotalBeforeDiscount)} / ${quote.months} bln`}
                      </p>

                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                          {isTrial
                            ? 'Rp 0'
                            : formatRupiah(quote.effectiveMonthlyPrice)}
                        </span>
                        <span className="text-xs text-slate-500">
                          {isTrial ? '/ bulan pertama' : '/ bulan'}
                        </span>
                      </div>

                      <p className="text-xs font-medium text-teal-800 mt-1.5 tabular-nums">
                        {isTrial
                          ? 'Gratis penuh 30 hari pertama'
                          : billingCycle === 'monthly'
                          ? `Tagihan per bulan: ${formatRupiah(quote.finalPayableAmount)}`
                          : `Total ${quote.months} bulan: ${formatRupiah(
                              quote.finalPayableAmount
                            )} (hemat ${formatRupiah(quote.discountAmount)})`}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                      {plan.tagline}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {plan.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-teal-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectPlanForRequest(plan.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        plan.recommended
                          ? 'bg-teal-700 text-white hover:bg-teal-800'
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      <span>
                        {isTrial ? 'Ajukan Uji Coba Gratis' : `Pilih Paket ${plan.name}`}
                      </span>
                    </button>

                    <a
                      href={PORTAL_AUTH_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-600 hover:text-teal-800 hover:bg-slate-50 rounded-lg border border-slate-200 transition-colors"
                    >
                      <span>Sudah Punya Akun? Masuk Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Guided Plan Activation & Official Bank Neo Commerce VA Section */}
      <section
        id="pengajuan-paket"
        className="scroll-mt-16 bg-slate-50/70 py-14 lg:py-20 border-b border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-medium text-sky-700 mb-2">
              Pengajuan Paket &amp; Informasi Pembayaran Resmi
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
              Ajukan paket pilihan Anda untuk mendapatkan tautan pembayaran dari admin resmi
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Request Form + 3-Step Flow */}
            <form
              onSubmit={handlePrepareWhatsAppRequest}
              noValidate
              className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Data Pengajuan Aktivasi Koperasi
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Setelah mengisi data di bawah, rincian permintaan akan otomatis disiapkan ke WhatsApp resmi kami ({ADMIN_WHATSAPP_DISPLAY}).
                </p>
              </div>

              <div>
                <label
                  htmlFor="sim-plan"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Paket Langganan
                </label>
                <select
                  id="sim-plan"
                  value={simPlanId}
                  onChange={(e) => {
                    setSimPlanId(e.target.value as PlanId);
                    setRequestPrepared(false);
                  }}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                >
                  {SUBSCRIPTION_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.id}>
                      {plan.name} —{' '}
                      {plan.monthlyPromoPrice === 0
                        ? 'Rp 0 (Gratis 1 Bulan)'
                        : `${formatRupiah(plan.monthlyPromoPrice)}/bulan`}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-800 mb-1.5">
                  Siklus Tagihan
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {CYCLE_OPTIONS.map((opt) => {
                    const active = billingCycle === opt.id;
                    const disabled = simPlanId === 'trial' && opt.id !== 'monthly';
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setBillingCycle(opt.id);
                          setRequestPrepared(false);
                        }}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors text-center ${
                          disabled
                            ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
                            : active
                            ? 'bg-teal-700 text-white border-teal-700'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
                        }`}
                      >
                        {opt.id === 'monthly'
                          ? 'Bulanan'
                          : opt.id === 'quarterly'
                          ? 'Triwulan (-5%)'
                          : 'Tahunan (-10%)'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sim-coop"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Nama Koperasi
                </label>
                <input
                  id="sim-coop"
                  type="text"
                  value={simCoopName}
                  onChange={(e) => {
                    setSimCoopName(e.target.value);
                    setRequestPrepared(false);
                  }}
                  placeholder="Contoh: Koperasi Sejahtera"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
                {simErrors.coopName && (
                  <p className="mt-1.5 text-xs text-rose-700" role="alert">
                    {simErrors.coopName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="sim-email"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Email Aktif Pengurus / Admin
                </label>
                <input
                  id="sim-email"
                  type="email"
                  value={simEmail}
                  onChange={(e) => {
                    setSimEmail(e.target.value);
                    setRequestPrepared(false);
                  }}
                  placeholder="admin@koperasi.id"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
                />
                {simErrors.email && (
                  <p className="mt-1.5 text-xs text-rose-700" role="alert">
                    {simErrors.email}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Siapkan Permintaan ke WhatsApp ({ADMIN_WHATSAPP_DISPLAY})</span>
              </button>

              {requestPrepared && (
                <div
                  data-testid="pricing-wa-ready"
                  className="rounded-xl bg-teal-50/70 border border-teal-200 p-4 space-y-3"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    Permintaan siap dikirim ke Admin WhatsApp AKPRO+
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Klik tombol di bawah untuk membuka WhatsApp{' '}
                    <span className="font-mono font-semibold text-slate-900">
                      {ADMIN_WHATSAPP_DISPLAY}
                    </span>{' '}
                    dengan rincian paket{' '}
                    <span className="font-semibold text-slate-900">
                      {selectedPlan.name}
                    </span>{' '}
                    sebesar{' '}
                    <span className="font-mono font-semibold text-teal-800 tabular-nums">
                      {formatRupiah(simQuote.finalPayableAmount)}
                    </span>
                    . Admin kami akan segera membalas dengan tautan pembayaran resmi.
                  </p>
                  <a
                    href={whatsappCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Buka WhatsApp Admin Sekarang</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>

            {/* Right Column: Quote Summary + Official Single BNC VA Account + Step Guide */}
            <div
              data-testid="pricing-quote-summary"
              className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Simulasi Estimasi Tagihan
                  </p>
                  <p className="font-display text-sm font-semibold text-teal-800 mt-0.5">
                    Ilustrasi Paket {selectedPlan.name}
                  </p>
                </div>
                <p className="text-xs text-slate-500 tabular-nums">
                  Durasi:{' '}
                  <span className="font-semibold text-slate-800">
                    {simQuote.months} bulan
                  </span>
                </p>
              </div>

              <div className="divide-y divide-slate-100 text-sm">
                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-600">Paket &amp; Durasi</span>
                  <span className="font-medium text-slate-900 tabular-nums">
                    {selectedPlan.name} ({simQuote.months} bulan)
                  </span>
                </div>

                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-600">Harga Dasar Sebelum Diskon</span>
                  <span className="font-mono text-slate-900 tabular-nums">
                    {formatRupiah(simQuote.baseTotalBeforeDiscount)}
                  </span>
                </div>

                <div className="py-2.5 flex justify-between gap-4">
                  <span className="text-slate-600">
                    Potongan Siklus ({Math.round(simQuote.discountRate * 100)}%)
                  </span>
                  <span className="font-mono text-teal-700 tabular-nums">
                    - {formatRupiah(simQuote.discountAmount)}
                  </span>
                </div>

                <div className="pt-4 pb-1 flex items-baseline justify-between gap-4">
                  <span className="font-display text-base font-bold text-slate-900">
                    Estimasi Total Pembayaran
                  </span>
                  <span
                    data-testid="quote-gross-amount"
                    className="font-display text-2xl font-bold text-teal-800 tabular-nums"
                  >
                    {formatRupiah(simQuote.finalPayableAmount)}
                  </span>
                </div>
              </div>

              {/* Single Official Payment Account Card */}
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-teal-700 flex items-center justify-center shrink-0">
                    <Landmark className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Rekening Pembayaran Resmi (Satu Pintu)
                    </p>
                    <p className="font-display text-sm font-bold text-slate-900">
                      {OFFICIAL_PAYMENT_CHANNEL.bankName}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/80 space-y-2 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-slate-600">Atas Nama</span>
                    <span className="font-semibold text-slate-900">
                      {OFFICIAL_PAYMENT_CHANNEL.accountHolder}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-slate-600">Virtual Account</span>
                    <div className="flex items-center gap-2">
                      <span
                        data-testid="official-va-number"
                        className="font-mono text-sm sm:text-base font-bold text-teal-800 tabular-nums"
                      >
                        {OFFICIAL_PAYMENT_CHANNEL.accountLabel}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyVirtualAccount}
                        aria-label="Salin nomor Virtual Account Bank Neo Commerce"
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-teal-500 rounded-md transition-colors"
                      >
                        {copiedVa ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Salin VA</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-step Activation Workflow */}
              <div className="border-t border-slate-200 pt-5 space-y-2.5">
                <p className="font-display text-sm font-bold text-slate-900">
                  Alur Aktivasi &amp; Pembayaran
                </p>
                <ol className="space-y-2 text-xs sm:text-sm text-slate-600">
                  <li>
                    <span className="font-mono font-semibold text-teal-700 mr-1.5">
                      01.
                    </span>
                    Pilih paket dan siklus tagihan, lalu lengkapi nama koperasi serta email Anda.
                  </li>
                  <li>
                    <span className="font-mono font-semibold text-teal-700 mr-1.5">
                      02.
                    </span>
                    Kirim permintaan melalui WhatsApp resmi{' '}
                    <span className="font-mono text-slate-800">
                      {ADMIN_WHATSAPP_DISPLAY}
                    </span>{' '}
                    dengan format pesan yang sudah terisi otomatis.
                  </li>
                  <li>
                    <span className="font-mono font-semibold text-teal-700 mr-1.5">
                      03.
                    </span>
                    Admin AKPRO+ mengirimkan tautan pembayaran resmi ke rekening{' '}
                    <span className="font-medium text-slate-800">
                      Bank Neo Commerce (VA 9010008431717703109 a.n. PT Aksa Karya Profesional)
                    </span>{' '}
                    dan mengaktifkan akun koperasi Anda di{' '}
                    <a
                      href={PORTAL_AUTH_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 hover:underline font-medium"
                    >
                      koperasi.akproplus.com
                    </a>
                    .
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section className="bg-white py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Perbandingan Cakupan Modul Tiap Paket
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    <th className="py-4 px-5">Cakupan Modul &amp; Kapasitas</th>
                    <th className="py-4 px-5">Uji Coba Gratis</th>
                    <th className="py-4 px-5">Basic</th>
                    <th className="py-4 px-5 text-teal-800">Pro</th>
                    <th className="py-4 px-5">Ultimate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {FEATURE_COMPARISON.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-3.5 px-5 font-medium text-slate-900">
                        {row.feature}
                      </td>
                      <td className="py-3.5 px-5 text-slate-600">{row.trial}</td>
                      <td className="py-3.5 px-5 text-slate-600">{row.basic}</td>
                      <td className="py-3.5 px-5 font-medium text-teal-800 bg-teal-50/20">
                        {row.pro}
                      </td>
                      <td className="py-3.5 px-5 text-slate-800">{row.ultimate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-slate-50/70 py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Pertanyaan yang Sering Diajukan Pengurus Koperasi
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 bg-white rounded-2xl border px-6">
            {PRICING_FAQS.map((item) => (
              <div key={item.q} className="py-5 space-y-2">
                <h3 className="font-display text-base font-bold text-slate-900">
                  {item.q}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
