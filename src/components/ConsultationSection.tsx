import { ExternalLink, Mail, MessageCircle } from 'lucide-react';
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
} from '../utils/catalog';
import { PORTAL_AUTH_URL } from '../utils/subscriptionPlans';

const SUPPORT_TOPICS = [
  {
    number: '01',
    title: 'Pemetaan Modul & Unit Usaha Koperasi',
    detail:
      'Menyesuaikan modul aktif untuk gerai waserda, unit perdagangan, unit produksi, maupun kerjasama mitra.',
  },
  {
    number: '02',
    title: 'Pendampingan Migrasi Saldo Awal & Bagan Akun',
    detail:
      'Membantu penataan neraca pembuka, kartu stok barang, daftar aset tetap, serta struktur akun sesuai standar koperasi.',
  },
  {
    number: '03',
    title: 'Pelatihan Kasir, Gudang, dan Bagian Keuangan',
    detail:
      'Sesi panduan penggunaan harian hingga persiapan tutup buku bulanan dan laporan Rapat Anggota Tahunan (RAT).',
  },
];

export function ConsultationSection() {
  const waConsultationHref = `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(
    'Halo tim AKPRO+, kami ingin berkonsultasi mengenai sistem operasional untuk koperasi kami.'
  )}`;

  return (
    <section id="konsultasi" className="scroll-mt-16 bg-slate-50/70 py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Human Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-teal-700 mb-2">
                Konsultasi &amp; Dukungan Resmi
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance leading-snug mb-3">
                Diskusikan kebutuhan unit usaha koperasi Anda bersama tim kami
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Hubungi kami langsung melalui WhatsApp atau email resmi untuk menjadwalkan sesi perkenalan sistem maupun menanyakan migrasi pembukuan koperasi Anda.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={waConsultationHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-teal-400 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      WhatsApp Resmi AKPRO+
                    </p>
                    <p className="font-mono text-base font-semibold text-slate-900 tabular-nums group-hover:text-teal-700">
                      {WHATSAPP_NUMBER_DISPLAY}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-teal-700 whitespace-nowrap">
                  Chat Langsung
                </span>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                  'Konsultasi Penerapan AKPRO+ untuk Koperasi'
                )}`}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-white border border-slate-200 hover:border-sky-400 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Email Resmi
                    </p>
                    <p className="text-base font-semibold text-slate-900 group-hover:text-sky-700">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-sky-700 whitespace-nowrap">
                  Kirim Email
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Official Portal Access & Implementation Guidance */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="pb-5 border-b border-slate-200">
              <p className="text-xs font-medium text-sky-700 mb-1.5">
                Pendaftaran &amp; Akses Aplikasi
              </p>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Pendaftaran akun dan uji coba tersedia langsung di portal koperasi.akproplus.com
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mt-2">
                Pengurus dapat langsung mendaftarkan koperasi baru, mencoba uji coba gratis selama 1 bulan penuh, atau masuk ke ruang kerja koperasi melalui portal resmi kami.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={PORTAL_AUTH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Buka Portal koperasi.akproplus.com</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href={waConsultationHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 hover:border-teal-400 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-slate-900 mb-3">
                Ruang Lingkup Pendampingan Tim AKPRO+
              </h4>
              <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {SUPPORT_TOPICS.map((item) => (
                  <div
                    key={item.number}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start"
                  >
                    <span className="sm:col-span-1 font-mono text-xs font-semibold text-teal-700 tabular-nums pt-0.5">
                      {item.number}.
                    </span>
                    <div className="sm:col-span-11">
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm">
              <div>
                <p className="text-slate-500">Jam Layanan Pendampingan</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  Senin – Sabtu, 08.30 – 17.00 WIB
                </p>
              </div>
              <div>
                <p className="text-slate-500">Pengelola Resmi</p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  PT Aksa Karya Profesional
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
