import { useMemo, useState } from 'react';
import { ChevronRight, MessageCircle, Search, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CENTER_INFO,
  PARA_SPORTS,
  ParaSportItem,
  SPORT_CATEGORIES,
  SportCategoryId,
} from '../data/paraSportsData';

export function SportsCatalog() {
  const [activeCategory, setActiveCategory] = useState<SportCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSport, setSelectedSport] = useState<ParaSportItem | null>(null);

  const filteredSports = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PARA_SPORTS.filter((sport) => {
      const matchesCategory =
        activeCategory === 'all' || sport.category === activeCategory;
      const matchesSearch =
        query === '' ||
        sport.name.toLowerCase().includes(query) ||
        sport.categoryLabel.toLowerCase().includes(query) ||
        sport.eligibility.toLowerCase().includes(query) ||
        sport.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="sports" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <div className="text-xs sm:text-sm font-medium text-sky-800 mb-2">
              Спортивные секции центра · г. Атырау
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              17 видов адаптивного и паралимпийского спорта
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl">
              Выберите направление, чтобы посмотреть формат занятий и сразу
              записаться на пробную тренировку через WhatsApp.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80 shrink-0">
            <label htmlFor="sport-search" className="sr-only">
              Поиск вида спорта
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="sport-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по 17 видам спорта..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Очистить поиск"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Фильтр по категориям спорта"
          className="mt-6 flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl overflow-x-auto"
        >
          {SPORT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* 17 Sports Grid or Empty State */}
        {filteredSports.length === 0 ? (
          <div className="mt-10 py-12 px-6 text-center bg-slate-50 border border-slate-200 rounded-xl">
            <p className="text-base font-semibold text-slate-900">
              По запросу «{searchQuery}» секции не найдены
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Сбросьте фильтр или напишите нам в WhatsApp — мы поможем подобрать
              подходящий вид спорта.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-4 inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Показать все 17 видов спорта
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSports.map((sport) => (
              <article
                key={sport.id}
                className="group bg-slate-50/70 hover:bg-white border border-slate-200 hover:border-sky-700/40 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150"
              >
                <div>
                  {/* Unboxed quiet metadata line */}
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-sky-800 tabular-nums">
                      {sport.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{sport.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{sport.eligibility}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-slate-900 tracking-tight">
                    {sport.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {sport.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedSport(sport)}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-800 hover:text-sky-800 transition-colors whitespace-nowrap shrink-0 py-1.5"
                  >
                    <span>Подробнее</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Здравствуйте! Хочу записаться на секцию «${sport.name}» в г. Атырау (ул. Байжигитова, 61).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#15803D] hover:text-white bg-emerald-50 hover:bg-[#15803D] border border-emerald-200 hover:border-[#15803D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Записаться</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Sport Detail Modal */}
      {selectedSport && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-sport-title"
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedSport(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-sky-800 tabular-nums">
                    {selectedSport.number} / 17
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedSport.categoryLabel}</span>
                </div>
                <h3
                  id="modal-sport-title"
                  className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900"
                >
                  {selectedSport.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSport(null)}
                aria-label="Закрыть окно"
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {selectedSport.description}
            </p>

            <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-slate-500">Допуск по категориям</span>
                <span className="font-medium text-slate-900">
                  {selectedSport.eligibility}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-slate-500">Формат занятий</span>
                <span className="font-medium text-slate-900 sm:text-right sm:max-w-xs">
                  {selectedSport.trainingFormat}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-slate-500">Время тренировок</span>
                <span className="font-medium text-slate-900 tabular-nums">
                  {selectedSport.scheduleSlot}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-slate-500">Адрес базы</span>
                <span className="font-medium text-slate-900">
                  {CENTER_INFO.fullAddress}
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Здравствуйте! Хочу записаться на секцию «${selectedSport.name}» по адресу ул. Байжигитова, 61.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Записаться в WhatsApp · {CENTER_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedSport(null)}
                className="px-4 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
