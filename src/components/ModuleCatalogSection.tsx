import { useState } from 'react';
import { Eye, Search } from 'lucide-react';
import {
  CATEGORY_TABS,
  OPERATIONAL_MODULES,
  SHOWCASE_MOCKUPS,
  type ModuleCategory,
  type OperationalModule,
} from '../data/modules';
import { filterOperationalModules } from '../utils/catalog';
import { ResilientImage } from './ResilientImage';
import { ModuleDetailModal } from './ModuleDetailModal';

interface ModuleCatalogSectionProps {
  onGoToContact?: () => void;
}

export function ModuleCatalogSection({
  onGoToContact,
}: ModuleCatalogSectionProps) {
  const [activeShowcaseId, setActiveShowcaseId] = useState<string>(
    SHOWCASE_MOCKUPS[0].id
  );
  const [activeCategory, setActiveCategory] = useState<ModuleCategory>('semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectedModule, setInspectedModule] =
    useState<OperationalModule | null>(null);

  const activeShowcase =
    SHOWCASE_MOCKUPS.find((item) => item.id === activeShowcaseId) ||
    SHOWCASE_MOCKUPS[0];

  const filteredModules = filterOperationalModules(
    OPERATIONAL_MODULES,
    activeCategory,
    searchQuery
  );

  return (
    <section
      id="katalog"
      className="scroll-mt-16 bg-slate-50/70 py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-teal-700 mb-2">
            Katalog Operasional AKPRO+
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 text-balance mb-3">
            Gambaran Aktivitas &amp; 14 Modul Operasional Koperasi
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Lihat ilustrasi kegiatan tiap bidang usaha koperasi, lalu telusuri rincian setiap modul operasional yang dapat diaktifkan sesuai kebutuhan unit usaha Anda.
          </p>
        </div>

        {/* PART 1: Operational Photo Showcase First */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 lg:p-8 mb-14">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="max-w-md">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Galeri Operasional Unit Usaha Koperasi
              </h3>
              <p className="text-sm text-slate-500">
                Pilih bidang kerja untuk melihat gambaran aktivitas operasional serta contoh ringkasan laporannya.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Pilih bidang operasional koperasi"
              className="flex flex-wrap lg:flex-nowrap gap-1 p-1 bg-slate-100 rounded-lg shrink-0"
            >
              {SHOWCASE_MOCKUPS.map((showcase) => {
                const isActive = showcase.id === activeShowcase.id;
                return (
                  <button
                    key={showcase.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveShowcaseId(showcase.id)}
                    className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-teal-800 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {showcase.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-stretch">
            {/* Large Mockup Visual */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <ResilientImage
                  src={activeShowcase.image}
                  alt={activeShowcase.imageAlt}
                  fallbackLabel={activeShowcase.title}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full min-h-[260px] lg:min-h-[380px] object-cover"
                />
              </div>
            </div>

            {/* Clean Structural Details & Sample Preview */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium text-sky-700">
                  {activeShowcase.includedModules.join(' · ')}
                </p>
                <h4 className="font-display text-xl font-bold text-slate-900 leading-snug">
                  {activeShowcase.title}
                </h4>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeShowcase.description}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold text-slate-900 mb-3">
                  {activeShowcase.samplePreviewTitle}
                </p>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl bg-slate-50/70 px-4">
                  {activeShowcase.sampleRows.map((row) => (
                    <div
                      key={row.label}
                      className="py-3 flex items-baseline justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {row.label}
                        </p>
                        <p className="text-xs text-slate-500">{row.note}</p>
                      </div>
                      <span className="font-mono text-sm font-semibold text-teal-800 tabular-nums whitespace-nowrap">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: Filter Bar + 14 Operational Modules Grid */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg">
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  aria-pressed={isSelected}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-teal-700 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="relative w-full sm:w-64">
              <label htmlFor="module-search" className="sr-only">
                Cari modul operasional
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="module-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Cari modul, mis. Kasir, Pajak..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-600/15"
              />
            </div>
            <p className="text-xs sm:text-sm text-slate-500 whitespace-nowrap tabular-nums shrink-0">
              {filteredModules.length} dari {OPERATIONAL_MODULES.length} modul
            </p>
          </div>
        </div>

        {/* Modules Grid */}
        {filteredModules.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
            <p className="font-display text-lg font-semibold text-slate-900 mb-2">
              Modul tidak ditemukan untuk &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-sm text-slate-600 mb-5">
              Coba kata kunci lain seperti Akuntansi, Kasir, Stok, Pajak, atau Audit.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('semua');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors"
            >
              Tampilkan Semua 14 Modul
            </button>
          </div>
        ) : (
          <div
            data-testid="module-catalog-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredModules.map((mod) => (
              <article
                key={mod.id}
                data-module-id={mod.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between transition-colors hover:border-teal-300"
              >
                <div>
                  {/* Photo Thumbnail at the top of each module card */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                    <ResilientImage
                      src={mod.mockupImage}
                      alt={mod.mockupAlt}
                      fallbackLabel={mod.name}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 pb-4">
                    {/* Unboxed Metadata Line (Zero Pill Discipline) */}
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-mono font-medium text-teal-700 tabular-nums">
                        {mod.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.categoryLabel}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                      {mod.name}
                    </h3>
                    <p className="text-xs font-medium text-sky-700 mt-0.5 mb-3">
                      {mod.shortSubtitle}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                {/* Card Action Bar */}
                <div className="px-6 py-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setInspectedModule(mod)}
                    aria-label={`Lihat detail ${mod.name}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-teal-800 bg-teal-50/70 hover:bg-teal-100/80 border border-teal-200/80 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>Lihat Detail Modul</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Detail Modal */}
      <ModuleDetailModal
        module={inspectedModule}
        onGoToContact={onGoToContact}
        onClose={() => setInspectedModule(null)}
      />
    </section>
  );
}
