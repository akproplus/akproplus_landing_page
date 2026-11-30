import { useEffect } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import type { OperationalModule } from '../data/modules';
import { WHATSAPP_NUMBER_E164 } from '../utils/catalog';
import { ResilientImage } from './ResilientImage';

interface ModuleDetailModalProps {
  module: OperationalModule | null;
  onGoToContact?: () => void;
  onClose: () => void;
}

export function ModuleDetailModal({
  module,
  onGoToContact,
  onClose,
}: ModuleDetailModalProps) {
  useEffect(() => {
    if (!module) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [module, onClose]);

  if (!module) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-module-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-slate-500 flex items-center gap-2">
            <span className="font-mono text-teal-700 tabular-nums">
              Modul {module.indexLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{module.categoryLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Tutup detail modul ${module.name}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Mockup Preview Image */}
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <ResilientImage
              src={module.mockupImage}
              alt={module.mockupAlt}
              fallbackLabel={module.name}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="px-6 py-2.5 text-xs text-slate-500 border-t border-slate-200/70">
            {module.mockupCaption}
          </p>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="modal-module-title"
              className="font-display text-2xl font-bold text-slate-900 tracking-tight"
            >
              {module.name}
            </h3>
            <p className="text-sm font-medium text-teal-700 mt-1">
              {module.shortSubtitle}
            </p>
            <p className="text-base text-slate-600 leading-relaxed mt-4">
              {module.humanStory}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-slate-200">
            <div className="md:col-span-7 space-y-3">
              <h4 className="font-display text-sm font-semibold text-slate-900">
                Kemampuan Utama di Lapangan
              </h4>
              <ul className="space-y-2.5">
                {module.keyCapabilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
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

            <div className="md:col-span-5 space-y-3">
              <h4 className="font-display text-sm font-semibold text-slate-900">
                Dokumen &amp; Laporan yang Dihasilkan
              </h4>
              <ul className="divide-y divide-slate-200 border-t border-b border-slate-200">
                {module.deliverables.map((doc) => (
                  <li key={doc} className="py-2.5 text-sm text-slate-700">
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(
                `Halo tim AKPRO+, kami ingin menanyakan modul ${module.name} untuk koperasi kami.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-teal-700 text-white hover:bg-teal-800 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Tanyakan Modul via WhatsApp</span>
            </a>

            <div className="flex items-center gap-4">
              <a
                href="/kontak"
                onClick={(event) => {
                  if (onGoToContact) {
                    event.preventDefault();
                    onClose();
                    onGoToContact();
                  } else {
                    onClose();
                  }
                }}
                className="text-sm font-medium text-slate-700 hover:text-teal-700 underline underline-offset-4 px-2 py-2"
              >
                Buka Halaman Kontak
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
