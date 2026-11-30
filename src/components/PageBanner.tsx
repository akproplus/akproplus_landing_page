import { ChevronRight } from 'lucide-react';
import type { PageRoute } from '../utils/navigation';

interface PageBannerProps {
  currentPageLabel: string;
  kicker: string;
  title: string;
  description: string;
  onNavigate: (route: PageRoute) => void;
}

export function PageBanner({
  currentPageLabel,
  kicker,
  title,
  description,
  onNavigate,
}: PageBannerProps) {
  return (
    <section className="bg-slate-50/80 border-b border-slate-200 py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500 mb-4"
        >
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('beranda');
            }}
            className="hover:text-teal-700 transition-colors"
          >
            Beranda
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-medium text-slate-900">{currentPageLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <p className="text-sm font-medium text-teal-700 mb-2">{kicker}</p>
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 text-balance leading-tight mb-3">
            {title}
          </h1>
          <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
