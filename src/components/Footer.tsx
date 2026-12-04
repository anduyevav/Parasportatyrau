import { buildWhatsAppUrl, CENTER_INFO } from '../data/paraSportsData';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
          <div>
            <div className="font-display text-xl font-bold text-white">
              {CENTER_INFO.brandName}
            </div>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {CENTER_INFO.fullAddress} · {CENTER_INFO.scheduleDays}:{' '}
              {CENTER_INFO.scheduleHours}
            </p>
          </div>

          <nav
            aria-label="Навигация в подвале"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300"
          >
            <a href="#sports" className="hover:text-white transition-colors">
              17 видов спорта
            </a>
            <a href="#achievements" className="hover:text-white transition-colors">
              Достижения Атырау
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              О центре
            </a>
            <a href="#contacts" className="hover:text-white transition-colors">
              Контакты
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors tabular-nums"
            >
              WhatsApp: {CENTER_INFO.phoneDisplay}
            </a>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {CENTER_INFO.fullName}</p>
          <p className="tabular-nums">
            {CENTER_INFO.fullAddress} · Пн–Пт 09:00–18:00
          </p>
        </div>
      </div>
    </footer>
  );
}
