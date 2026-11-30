import {
  OPERATIONAL_MODULES,
  type ModuleCategory,
  type OperationalModule,
} from '../data/modules';

export interface InquiryFormValues {
  cooperativeName: string;
  picName: string;
  whatsapp: string;
  email: string;
  cooperativeType: string;
  selectedModuleIds: string[];
  notes: string;
}

export interface InquiryFormErrors {
  cooperativeName?: string;
  picName?: string;
  whatsapp?: string;
  email?: string;
  selectedModuleIds?: string;
}

export const WHATSAPP_NUMBER_DISPLAY = '085195522551';
export const WHATSAPP_NUMBER_E164 = '6285195522551';
export const CONTACT_EMAIL = 'tanya@akproplus.com';

export function filterOperationalModules(
  modules: OperationalModule[],
  category: ModuleCategory,
  searchQuery: string
): OperationalModule[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return modules.filter((mod) => {
    const matchesCategory = category === 'semua' || mod.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      mod.name,
      mod.shortSubtitle,
      mod.summary,
      mod.id,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function toggleModuleSelection(
  currentIds: string[],
  moduleId: string
): string[] {
  if (currentIds.includes(moduleId)) {
    return currentIds.filter((id) => id !== moduleId);
  }
  return [...currentIds, moduleId];
}

export function normalizeIndonesianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return '62' + digits.slice(1);
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  if (digits.startsWith('8')) {
    return '62' + digits;
  }
  return digits;
}

export function validateInquiryForm(values: InquiryFormValues): InquiryFormErrors {
  const errors: InquiryFormErrors = {};

  if (!values.cooperativeName.trim() || values.cooperativeName.trim().length < 3) {
    errors.cooperativeName = 'Mohon isi nama koperasi Anda (minimal 3 karakter).';
  }

  if (!values.picName.trim() || values.picName.trim().length < 2) {
    errors.picName = 'Mohon isi nama pengurus atau penanggung jawab.';
  }

  const digits = values.whatsapp.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) {
    errors.whatsapp = 'Masukkan nomor WhatsApp aktif yang valid (9–15 digit).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Masukkan alamat email aktif yang valid (mis. pengurus@koperasi.id).';
  }

  if (values.selectedModuleIds.length === 0) {
    errors.selectedModuleIds = 'Pilih minimal 1 modul operasional yang ingin didiskusikan.';
  }

  return errors;
}

export function buildWhatsAppInquiryUrl(values: InquiryFormValues): string {
  const selectedNames = OPERATIONAL_MODULES.filter((mod) =>
    values.selectedModuleIds.includes(mod.id)
  ).map((mod) => mod.name);

  const lines = [
    'Halo tim AKPRO+, saya ingin menjadwalkan demo dan konsultasi untuk koperasi kami.',
    '',
    `Nama Koperasi: ${values.cooperativeName.trim()}`,
    `Jenis Koperasi: ${values.cooperativeType}`,
    `Nama PIC: ${values.picName.trim()}`,
    `No. WhatsApp: ${values.whatsapp.trim()}`,
    `Email: ${values.email.trim()}`,
    `Modul Pilihan (${selectedNames.length}): ${selectedNames.join(', ')}`,
  ];

  if (values.notes.trim()) {
    lines.push(`Catatan: ${values.notes.trim()}`);
  }

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodedText}`;
}
