import { FormEvent, useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CENTER_INFO,
  PARA_SPORTS,
} from '../data/paraSportsData';

function getAtyrauOpenStatus(): { isOpen: boolean; label: string } {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Aqtau',
      weekday: 'short',
      hour: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '0';
    const hour = parseInt(hourStr, 10);

    const isWeekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(weekday);
    const isWorkingHours = hour >= 9 && hour < 18;

    if (isWeekday && isWorkingHours) {
      return { isOpen: true, label: 'Открыто сейчас (до 18:00)' };
    }
    return {
      isOpen: false,
      label: 'Сейчас нерабочее время · Заявки в WhatsApp принимаются',
    };
  } catch {
    return { isOpen: true, label: 'Пн–Пт · 09:00 – 18:00' };
  }
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSport, setSelectedSport] = useState(PARA_SPORTS[0].name);
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const openStatus = useMemo(() => getAtyrauOpenStatus(), []);

  function handleCopyAddress() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CENTER_INFO.fullAddress).catch(() => {});
    }
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  }

  function handleCopyPhone() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(CENTER_INFO.phoneDisplay).catch(() => {});
    }
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setFormError('Пожалуйста, укажите ваше имя (минимум 2 символа).');
      return;
    }
    if (digitsOnly.length < 10) {
      setFormError('Укажите корректный номер телефона для обратной связи.');
      return;
    }

    setFormError('');
    const messageParts = [
      `Здравствуйте! Меня зовут ${cleanName}.`,
      `Интересует секция: ${selectedSport}.`,
      `Мой телефон: ${phone.trim()}.`,
    ];
    if (comment.trim()) {
      messageParts.push(`Комментарий: ${comment.trim()}`);
    }
    setSubmittedUrl(buildWhatsAppUrl(messageParts.join(' ')));
  }

  return (
    <section id="contacts" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Address, Schedule & Direct WhatsApp */}
          <div className="lg:col-span-6">
            <div className="text-xs sm:text-sm font-medium text-sky-800 mb-2">
              Контакты и график работы
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
              Ждём вас на Байжигитова, 61
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-xl">
              Приходите на консультацию в рабочие часы или нажмите кнопку ниже,
              чтобы сразу написать администратору центра в WhatsApp.
            </p>

            {/* Primary Big Quick-Jump WhatsApp Card */}
            <div className="mt-7 p-6 bg-emerald-50/70 border border-emerald-200 rounded-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#15803D]">
                    Быстрый переход в мессенджер
                  </div>
                  <div className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                    {CENTER_INFO.phoneDisplay}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Запись в любую из 17 секций, уточнение расписания и документов
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Открыть WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Address, Hours & Phone Table */}
            <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-sky-800 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      Адрес центра
                    </div>
                    <div className="text-base font-semibold text-slate-900 mt-0.5">
                      {CENTER_INFO.fullAddress}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 hover:text-sky-950"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Адрес скопирован</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Скопировать адрес</span>
                          </>
                        )}
                      </button>

                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>

                      <a
                        href="https://2gis.kz/atyrau/search/%D0%91%D0%B0%D0%B9%D0%B6%D0%B8%D0%B3%D0%B8%D1%82%D0%BE%D0%B2%D0%B0%2061"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-sky-800 hover:text-sky-950"
                      >
                        <span>Открыть в 2GIS</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="py-5 flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-sky-800 mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    Режим работы
                  </div>
                  <div className="text-base font-semibold text-slate-900 mt-0.5 tabular-nums">
                    {CENTER_INFO.scheduleDays}: {CENTER_INFO.scheduleHours}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    {CENTER_INFO.weekendNote}
                  </div>
                  <div
                    className={`mt-2 text-xs font-medium ${
                      openStatus.isOpen ? 'text-[#15803D]' : 'text-slate-600'
                    }`}
                  >
                    {openStatus.label}
                  </div>
                </div>
              </div>

              <div className="py-5 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-sky-800 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs font-medium text-slate-500">
                      Телефон и WhatsApp
                    </div>
                    <a
                      href={`tel:+${CENTER_INFO.whatsappDigits}`}
                      className="text-base font-semibold text-slate-900 hover:text-sky-800 mt-0.5 inline-block tabular-nums"
                    >
                      {CENTER_INFO.phoneDisplay}
                    </a>
                    <div className="mt-1.5">
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800 hover:text-sky-950"
                      >
                        {copiedPhone ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Номер скопирован</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Скопировать номер</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Application Builder */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="text-xs font-medium text-slate-500">
              Быстрая запись в секцию
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
              Сформировать заявку в WhatsApp
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Заполните поля, чтобы сразу открыть чат с готовым сообщением для
              администратора центра.
            </p>

            {submittedUrl ? (
              <div className="mt-6 p-6 bg-white border border-emerald-300 rounded-xl">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#15803D]">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>Заявка готова к отправке в WhatsApp</span>
                </div>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Нажмите кнопку ниже — откроется чат WhatsApp на номер{' '}
                  <strong className="text-slate-900 tabular-nums">
                    {CENTER_INFO.phoneDisplay}
                  </strong>{' '}
                  с выбранной секцией («{selectedSport}»).
                </p>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Перейти в WhatsApp сейчас</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl(null)}
                    className="px-4 py-3 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    Изменить данные
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="applicant-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Имя и фамилия
                  </label>
                  <input
                    id="applicant-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Например: Арман Касымов"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                  />
                </div>

                <div>
                  <label
                    htmlFor="applicant-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Ваш номер телефона
                  </label>
                  <input
                    id="applicant-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 701 000 00 00"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700 tabular-nums"
                  />
                </div>

                <div>
                  <label
                    htmlFor="applicant-sport"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Вид спорта (из 17 секций)
                  </label>
                  <select
                    id="applicant-sport"
                    value={selectedSport}
                    onChange={(e) => setSelectedSport(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                  >
                    {PARA_SPORTS.map((sport) => (
                      <option key={sport.id} value={sport.name}>
                        {sport.number}. {sport.name} ({sport.eligibility})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="applicant-comment"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Комментарий (необязательно)
                  </label>
                  <textarea
                    id="applicant-comment"
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Возраст спортсмена, удобное время с 09:00 до 18:00 или вопросы тренеру"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-700">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors min-h-[48px]"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Отправить заявку в WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
