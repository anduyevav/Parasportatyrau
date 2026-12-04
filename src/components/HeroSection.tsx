import { ArrowDownRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, CENTER_INFO } from '../data/paraSportsData';
import { ResilientImage } from './ResilientImage';

const HERO_METRICS = [
  {
    value: '17',
    label: 'Видов параспорта',
    detail: 'Игровые, силовые, водные и интеллектуальные секции',
  },
  {
    value: 'Пн–Пт',
    label: '09:00 – 18:00',
    detail: 'Тренировки и приём заявок в рабочие дни',
  },
  {
    value: 'ул. Байжигитова, 61',
    label: 'г. Атырау',
    detail: 'Доступная безбарьерная спортивная база',
  },
  {
    value: '8 775 374 88 02',
    label: 'Быстрый WhatsApp',
    detail: 'Моментальная консультация и запись в секцию',
  },
];

export function HeroSection() {
  return (
    <section id="top" className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-600 mb-5">
              <span>{CENTER_INFO.city}</span>
              <span aria-hidden="true">·</span>
              <span>{CENTER_INFO.address}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {CENTER_INFO.scheduleDaysShort} {CENTER_INFO.scheduleHours}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 leading-[1.08] text-balance">
              17 видов параспорта и клуб чемпионов в Атырау
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {CENTER_INFO.fullName} объединяет спортсменов с нарушением
              опорно-двигательного аппарата, зрения и слуха. Профессиональные
              наставники, специализированные залы по адресу{' '}
              <strong className="font-semibold text-slate-900">
                ул. Байжигитова, 61
              </strong>{' '}
              и подготовка к республиканским и международным стартам.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D] min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Написать в WhatsApp</span>
              </a>

              <a
                href="#sports"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-700 min-h-[48px]"
              >
                <span>Смотреть 17 видов спорта</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-900">
              <ResilientImage
                src="/assets/aistudio/IMG_9922_b3f7cf40.jpeg"
                alt="Спортсмены и тренеры спортивного клуба параспорта города Атырау с медалями"
                fallbackTitle="Клуб параспорта г. Атырау"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 sm:p-5">
                <p className="text-sm sm:text-base font-semibold text-white">
                  Сборная клуба параспорта г. Атырау · ул. Байжигитова, 61
                </p>
                <p className="text-xs sm:text-sm text-slate-200 mt-0.5 tabular-nums">
                  График работы: Понедельник – Пятница, с 09:00 до 18:00
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip below hero split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HERO_METRICS.map((item) => (
            <div
              key={item.value}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="font-display text-2xl sm:text-[1.75rem] font-bold text-slate-900 tracking-tight tabular-nums">
                  {item.value}
                </div>
                <div className="text-sm font-semibold text-sky-800 mt-1">
                  {item.label}
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
