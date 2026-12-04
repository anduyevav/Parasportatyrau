import { Check } from 'lucide-react';
import { CENTER_INFO } from '../data/paraSportsData';

const CENTER_PILLARS = [
  {
    number: '01.',
    title: 'Доступная инфраструктура на ул. Байжигитова, 61',
    description:
      'Спортивные залы, раздевалки и входные группы оборудованы пандусами, тактильными указателями и широкими проходами для комфортного передвижения на колясках.',
  },
  {
    number: '02.',
    title: 'Тренерский штаб и медицинское сопровождение',
    description:
      'Занятия проводят сертифицированные тренеры по адаптивной физической культуре с учётом нозологии и индивидуальных возможностей каждого спортсмена.',
  },
  {
    number: '03.',
    title: 'Путь от оздоровления до сборной Казахстана',
    description:
      'В центре работают как группы начальной подготовки, так и команды мастеров, выезжающие на чемпионаты РК, Азиатские параигры и мировые турниры.',
  },
];

const ADMISSION_STEPS = [
  'Напишите в WhatsApp на номер 8 775 374 88 02 или приходите в рабочие часы (Пн–Пт, 09:00–18:00).',
  'Пройдите первичную консультацию с методистом и выберите дисциплину из 17 видов спорта.',
  'Принесите справку об инвалидности (МСЭ) и медицинский допуск к занятиям спортом.',
  'Начните регулярные тренировки в удобной группе по расписанию центра.',
];

export function AboutCenterSection() {
  return (
    <section id="about" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: 3 Numbered Editorial Pillars */}
          <div className="lg:col-span-7">
            <div className="text-xs sm:text-sm font-medium text-sky-800 mb-2">
              Условия подготовки · {CENTER_INFO.city}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Как устроены тренировки в центре параспорта
            </h2>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {CENTER_PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-6 flex gap-4 sm:gap-6">
                  <span className="font-display text-xl sm:text-2xl font-bold text-sky-800 tabular-nums shrink-0">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Simple Enrollment Checklist */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="text-xs font-medium text-slate-500">
              Порядок приёма · 4 шага
            </div>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900">
              Как записаться в секцию
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Приём спортсменов ведётся круглый год. Мы помогаем подобрать
              секцию детям, молодёжи и взрослым с любым уровнем подготовки.
            </p>

            <ul className="mt-6 space-y-4">
              {ADMISSION_STEPS.map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-sky-50 border border-sky-200 text-sky-800 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-slate-700 leading-relaxed">
                    {step}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
