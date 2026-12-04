import { useMemo, useState } from 'react';
import {
  ACHIEVEMENT_SPOTLIGHTS,
  AchievementTier,
  ATYRAU_ACHIEVEMENTS,
} from '../data/paraSportsData';
import { ResilientImage } from './ResilientImage';

const TIER_FILTERS: { id: AchievementTier; label: string }[] = [
  { id: 'all', label: 'Все достижения' },
  { id: 'world', label: 'Мировые и Паралимпиада' },
  { id: 'asian', label: 'Азиатские параигры' },
  { id: 'national', label: 'Чемпионаты РК' },
];

export function AchievementsSection() {
  const [tier, setTier] = useState<AchievementTier>('all');

  const filteredAchievements = useMemo(() => {
    if (tier === 'all') return ATYRAU_ACHIEVEMENTS;
    return ATYRAU_ACHIEVEMENTS.filter((item) => item.tier === tier);
  }, [tier]);

  const medalTotals = useMemo(() => {
    return filteredAchievements.reduce(
      (acc, cur) => ({
        gold: acc.gold + cur.gold,
        silver: acc.silver + cur.silver,
        bronze: acc.bronze + cur.bronze,
      }),
      { gold: 0, silver: 0, bronze: 0 }
    );
  }, [filteredAchievements]);

  return (
    <section id="achievements" className="py-16 lg:py-20 bg-slate-900 text-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-800">
          <div>
            <div className="text-xs sm:text-sm font-medium text-sky-400 mb-2">
              Гордость региона · Реестр побед
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Достижения спортсменов города Атырау
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-300 max-w-2xl">
              Воспитанники паралимпийских секций Атырау достойно представляют
              Казахстан на Паралимпийских играх, Азиатских параиграх, этапах
              Кубка мира и республиканских спартакиадах.
            </p>
          </div>

          {/* Summary Medal Tally */}
          <div className="flex items-center gap-6 sm:gap-8 pt-2 lg:pt-0 shrink-0">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-amber-400 tabular-nums">
                {medalTotals.gold}
              </div>
              <div className="text-xs text-slate-400">Золото</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-200 tabular-nums">
                {medalTotals.silver}
              </div>
              <div className="text-xs text-slate-400">Серебро</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-orange-300 tabular-nums">
                {medalTotals.bronze}
              </div>
              <div className="text-xs text-slate-400">Бронза</div>
            </div>
          </div>
        </div>

        {/* 3 Visual Editorial Spotlights */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {ACHIEVEMENT_SPOTLIGHTS.map((item) => (
            <article
              key={item.id}
              className="bg-slate-800/60 border border-slate-800 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full bg-slate-950 overflow-hidden">
                <ResilientImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.discipline}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/90 to-transparent" />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium text-sky-400">
                    {item.discipline}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {item.context}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-700/70 text-xs font-medium text-amber-300">
                  {item.highlight}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Filterable Honor Roll */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
              Ключевые результаты сборных и отделений Атырау
            </h3>

            <div
              role="tablist"
              aria-label="Фильтр достижений по уровню соревнований"
              className="flex items-center gap-1 p-1 bg-slate-800 rounded-lg overflow-x-auto"
            >
              {TIER_FILTERS.map((filter) => {
                const isActive = tier === filter.id;
                return (
                  <button
                    key={filter.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setTier(filter.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                      isActive
                        ? 'bg-slate-950 text-white'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-slate-800 border-y border-slate-800">
            {filteredAchievements.map((row) => (
              <div
                key={row.id}
                className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
              >
                <div className="lg:col-span-3">
                  <div className="text-xs text-slate-400 tabular-nums">
                    {row.year} · {row.tierLabel}
                  </div>
                  <div className="font-display text-lg font-semibold text-white mt-0.5">
                    {row.discipline}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="text-sm font-semibold text-sky-300">
                    {row.teamOrDivision}
                  </div>
                  <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                    {row.achievement}
                  </p>
                </div>

                <div className="lg:col-span-3 flex items-center lg:justify-end gap-5 text-xs tabular-nums">
                  <div>
                    <span className="text-amber-400 font-semibold text-base">
                      {row.gold}
                    </span>{' '}
                    <span className="text-slate-400">золото</span>
                  </div>
                  <div>
                    <span className="text-slate-200 font-semibold text-base">
                      {row.silver}
                    </span>{' '}
                    <span className="text-slate-400">серебро</span>
                  </div>
                  <div>
                    <span className="text-orange-300 font-semibold text-base">
                      {row.bronze}
                    </span>{' '}
                    <span className="text-slate-400">бронза</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
