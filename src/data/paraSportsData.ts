export const CENTER_INFO = {
  brandName: 'Атырау Параспорт',
  fullName: 'Центр развития параспорта города Атырау',
  city: 'г. Атырау',
  address: 'ул. Байжигитова, 61',
  fullAddress: 'г. Атырау, ул. Байжигитова, 61',
  scheduleDays: 'Понедельник – Пятница',
  scheduleDaysShort: 'Пн–Пт',
  scheduleHours: '09:00 – 18:00',
  weekendNote: 'Сб–Вс: выходной (выездные сборы и соревнования по графику)',
  phoneDisplay: '8 775 374 88 02',
  whatsappDigits: '77753748802',
};

export function buildWhatsAppUrl(customText?: string): string {
  const defaultText =
    'Здравствуйте! Хочу узнать подробнее о секциях параспорта в Атырау (ул. Байжигитова, 61) и записаться на тренировку.';
  const text = encodeURIComponent(customText || defaultText);
  return `https://wa.me/${CENTER_INFO.whatsappDigits}?text=${text}`;
}

export type SportCategoryId =
  | 'all'
  | 'team'
  | 'combat_strength'
  | 'aquatic_track'
  | 'precision_mind';

export interface ParaSportItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<SportCategoryId, 'all'>;
  categoryLabel: string;
  eligibility: string;
  description: string;
  trainingFormat: string;
  scheduleSlot: string;
}

export const SPORT_CATEGORIES: { id: SportCategoryId; label: string }[] = [
  { id: 'all', label: 'Все 17 видов' },
  { id: 'team', label: 'Игровые и командные' },
  { id: 'combat_strength', label: 'Единоборства и сила' },
  { id: 'aquatic_track', label: 'Водные и циклические' },
  { id: 'precision_mind', label: 'Стрельба и интеллектуальные' },
];

export const PARA_SPORTS: ParaSportItem[] = [
  {
    id: 'sitting-volleyball',
    number: '01',
    name: 'Волейбол сидя',
    category: 'team',
    categoryLabel: 'Игровой спорт',
    eligibility: 'ПОДА',
    description:
      'Динамичная командная игра по паралимпийским стандартам на специализированной площадке с низкой сеткой.',
    trainingFormat: 'Командные тренировки, тактика приёма и блока, игровая практика.',
    scheduleSlot: 'Пн–Пт · 09:30–12:00 / 15:00–17:30',
  },
  {
    id: 'para-table-tennis',
    number: '02',
    name: 'Настольный теннис',
    category: 'team',
    categoryLabel: 'Игровой спорт',
    eligibility: 'ПОДА, слух',
    description:
      'Скоростная техника, реакция и координация для спортсменов на колясках и стоячих классов.',
    trainingFormat: 'Индивидуальная постановка ударов, спарринги и работа с роботом-податчиком.',
    scheduleSlot: 'Пн–Пт · 10:00–13:00 / 14:30–17:30',
  },
  {
    id: 'boccia',
    number: '03',
    name: 'Бочча',
    category: 'team',
    categoryLabel: 'Точность и стратегия',
    eligibility: 'ПОДА (тяжёлые формы)',
    description:
      'Паралимпийская игра с мячами на точность, развивающая концентрацию, тактику и мелкую моторику.',
    trainingFormat: 'Индивидуальные и парные занятия с ассистентами и рампами.',
    scheduleSlot: 'Пн–Пт · 09:30–12:30 / 14:00–16:30',
  },
  {
    id: 'goalball',
    number: '04',
    name: 'Голбол',
    category: 'team',
    categoryLabel: 'Игровой спорт',
    eligibility: 'Нарушение зрения',
    description:
      'Командная паралимпийская игра со звенящим мячом, развивающая слуховую ориентацию и скорость реакции.',
    trainingFormat: 'Отработка защиты ворот, прицельных бросков и командного взаимодействия.',
    scheduleSlot: 'Пн, Ср, Пт · 10:00–12:30 / 15:00–17:30',
  },
  {
    id: 'wheelchair-basketball',
    number: '05',
    name: 'Баскетбол на колясках',
    category: 'team',
    categoryLabel: 'Игровой спорт',
    eligibility: 'ПОДА',
    description:
      'Интенсивная командная дисциплина на спортивных маневренных колясках в просторном игровом зале.',
    trainingFormat: 'Техника ведения мяча, управление спортивной коляской, броски и защита.',
    scheduleSlot: 'Вт, Чт, Пт · 14:00–17:30',
  },
  {
    id: 'para-judo',
    number: '06',
    name: 'Пара дзюдо',
    category: 'combat_strength',
    categoryLabel: 'Единоборство',
    eligibility: 'Нарушение зрения',
    description:
      'Один из ведущих клубов региона: борьба на татами по правилам IBSA с захватом с начала схватки.',
    trainingFormat: 'Борцовская техника, физическая подготовка, отработка захватов и бросков.',
    scheduleSlot: 'Пн–Пт · 09:30–12:00 / 15:30–18:00',
  },
  {
    id: 'para-taekwondo',
    number: '07',
    name: 'Пара таэквондо',
    category: 'combat_strength',
    categoryLabel: 'Единоборство',
    eligibility: 'ПОДА',
    description:
      'Официальная паралимпийская дисциплина по ударной технике ногами, скорости и защитным комбинациям.',
    trainingFormat: 'Работа на лапах и электронных жилетах, спарринги, растяжка.',
    scheduleSlot: 'Пн–Пт · 10:00–12:30 / 15:00–17:30',
  },
  {
    id: 'para-powerlifting',
    number: '08',
    name: 'Пара пауэрлифтинг',
    category: 'combat_strength',
    categoryLabel: 'Силовой спорт',
    eligibility: 'ПОДА',
    description:
      'Соревновательный жим штанги лёжа на специализированных скамьях с калиброванным инвентарём.',
    trainingFormat: 'Силовые циклы, постановка техники жима по правилам IPC, восстановление.',
    scheduleSlot: 'Пн–Пт · 09:00–13:00 / 14:00–18:00',
  },
  {
    id: 'para-armwrestling',
    number: '09',
    name: 'Адаптивный армрестлинг',
    category: 'combat_strength',
    categoryLabel: 'Силовой спорт',
    eligibility: 'ПОДА, зрение, слух',
    description:
      'Силовое единоборство за профессиональными столами, доступное для выступлений сидя и стоя.',
    trainingFormat: 'Укрепление связок и кистей, техника старта и удержания угла.',
    scheduleSlot: 'Пн, Ср, Пт · 14:00–17:30',
  },
  {
    id: 'para-swimming',
    number: '10',
    name: 'Пара плавание',
    category: 'aquatic_track',
    categoryLabel: 'Водный спорт',
    eligibility: 'ПОДА, зрение, слух',
    description:
      'Обучение плаванию и спортивная подготовка в бассейне с адаптацией стартов и поворотов.',
    trainingFormat: 'Аквареабилитация, техника 4 стилей плавания, скоростная выносливость.',
    scheduleSlot: 'Пн–Пт · 09:00–12:00 / 14:30–17:30',
  },
  {
    id: 'para-athletics',
    number: '11',
    name: 'Пара лёгкая атлетика',
    category: 'aquatic_track',
    categoryLabel: 'Циклический спорт',
    eligibility: 'ПОДА, зрение, слух',
    description:
      'Беговые дистанции, гонки на колясках, прыжки в длину и толкание ядра со специализированного станка.',
    trainingFormat: 'Легкоатлетическая ОФП, техника старта, метания и выносливость.',
    scheduleSlot: 'Пн–Пт · 09:30–12:00 / 15:00–17:30',
  },
  {
    id: 'para-canoe',
    number: '12',
    name: 'Пара каноэ и гребля',
    category: 'aquatic_track',
    categoryLabel: 'Водный спорт',
    eligibility: 'ПОДА',
    description:
      'Гребля на адаптивных байдарках и каноэ с тренажёрной подготовкой в зале и выходом на воду Урала.',
    trainingFormat: 'Гребные эргометры в зале, баланс корпуса, сезонная работа на воде.',
    scheduleSlot: 'Пн–Пт · 09:30–12:30 / 15:00–17:30',
  },
  {
    id: 'para-cycling',
    number: '13',
    name: 'Пара велоспорт',
    category: 'aquatic_track',
    categoryLabel: 'Циклический спорт',
    eligibility: 'ПОДА, зрение (тандем)',
    description:
      'Шоссейные и трековые дисциплины на хендбайках, трициклах и велотандемах с пилотом.',
    trainingFormat: 'Функциональные велотренажёры, выезды, интервальная выносливость.',
    scheduleSlot: 'Вт, Чт, Пт · 09:30–12:30',
  },
  {
    id: 'para-archery',
    number: '14',
    name: 'Пара стрельба из лука',
    category: 'precision_mind',
    categoryLabel: 'Стрелковый спорт',
    eligibility: 'ПОДА',
    description:
      'Классический и блочный лук для спортсменов сидя и стоя, развитие устойчивости и концентрации.',
    trainingFormat: 'Пристрелка дистанций, постановка дыхания, работа с адаптивным релизом.',
    scheduleSlot: 'Пн–Пт · 10:00–13:00 / 14:30–17:00',
  },
  {
    id: 'para-shooting',
    number: '15',
    name: 'Пулевая стрельба',
    category: 'precision_mind',
    categoryLabel: 'Стрелковый спорт',
    eligibility: 'ПОДА, зрение (акустика)',
    description:
      'Стрельба из пневматической винтовки и пистолета в тире, включая электронные тренажёры и стенды.',
    trainingFormat: 'Техника удержания, контроль пульса и точность выстрела на 10 м.',
    scheduleSlot: 'Пн–Пт · 10:00–13:00 / 14:00–17:30',
  },
  {
    id: 'para-chess',
    number: '16',
    name: 'Адаптивные шахматы',
    category: 'precision_mind',
    categoryLabel: 'Интеллектуальный спорт',
    eligibility: 'Зрение, слух, ПОДА',
    description:
      'Занятия на тактильных досках Брайля и классических досках с подготовкой к республиканским турнирам.',
    trainingFormat: 'Дебютная подготовка, эндшпили, разбор партий и рейтинговые турниры.',
    scheduleSlot: 'Пн–Пт · 10:00–13:00 / 14:30–17:30',
  },
  {
    id: 'togyzkumalak-checkers',
    number: '17',
    name: 'Тогызкумалак и шашки',
    category: 'precision_mind',
    categoryLabel: 'Интеллектуальный спорт',
    eligibility: 'ПОДА, зрение, слух',
    description:
      'Национальная интеллектуальная игра тогызкумалак и русские/стоклеточные шашки на специализированных досках.',
    trainingFormat: 'Комбинаторика, счёт вариантов, подготовка к Спартакиаде РК.',
    scheduleSlot: 'Пн–Пт · 10:00–13:00 / 14:30–17:00',
  },
];

export interface AchievementSpotlight {
  id: string;
  discipline: string;
  title: string;
  highlight: string;
  context: string;
  imageSrc: string;
  imageAlt: string;
}

export const ACHIEVEMENT_SPOTLIGHTS: AchievementSpotlight[] = [
  {
    id: 'spotlight-judo',
    discipline: 'Пара дзюдо · Атырау',
    title: 'Призёры Паралимпийских игр и Азиатских параигр',
    highlight: 'Медали мировой серии IBSA и Азиатских параигр в Ханчжоу',
    context:
      'Атырауский клуб пара дзюдо — один из сильнейших в Казахстане. Воспитанники города регулярно поднимаются на пьедестал мировых Гран-при, чемпионатов Азии и Паралимпиады.',
    imageSrc: '/src/assets/images/athlete_para_judo_1796378089825.jpg',
    imageAlt: 'Спортсмены по пара дзюдо в схватке на татами',
  },
  {
    id: 'spotlight-swimming',
    discipline: 'Пара плавание · Атырау',
    title: 'Рекордсмены и чемпионы Республики Казахстан',
    highlight: '18+ наград на Параспартакиаде и Кубках Казахстана',
    context:
      'Пловцы Атырау успешно выступают в комплексном плавании, брассе и вольном стиле, выполняя нормативы мастеров спорта международного класса.',
    imageSrc: '/src/assets/images/athlete_para_swimming_1796378090933.jpg',
    imageAlt: 'Пара пловец преодолевает дистанцию в бассейне',
  },
  {
    id: 'spotlight-powerlifting',
    discipline: 'Пара пауэрлифтинг · Атырау',
    title: 'Силовые рекорды на республиканских помостах',
    highlight: 'Победители национальных первенств и этапов Кубка мира',
    context:
      'Атырауские атлеты по жиму лёжа уверенно конкурируют в лёгких и тяжёлых весовых категориях, обновляя областные и национальные рекорды.',
    imageSrc: '/src/assets/images/athlete_para_powerlifting_1796378091984.jpg',
    imageAlt: 'Атлет пара пауэрлифтинга выполняет жим штанги лёжа',
  },
];

export type AchievementTier = 'all' | 'world' | 'asian' | 'national';

export interface AtyrauAchievementRecord {
  id: string;
  tier: Exclude<AchievementTier, 'all'>;
  tierLabel: string;
  year: string;
  discipline: string;
  teamOrDivision: string;
  achievement: string;
  gold: number;
  silver: number;
  bronze: number;
}

export const ATYRAU_ACHIEVEMENTS: AtyrauAchievementRecord[] = [
  {
    id: 'ach-1',
    tier: 'world',
    tierLabel: 'Мировой уровень',
    year: '2021–2024',
    discipline: 'Пара дзюдо',
    teamOrDivision: 'Отделение пара дзюдо г. Атырау (сборная РК)',
    achievement:
      'Призёры Паралимпийских игр, чемпионатов мира и этапов Мирового Гран-при IBSA среди спортсменов с нарушением зрения.',
    gold: 4,
    silver: 5,
    bronze: 6,
  },
  {
    id: 'ach-2',
    tier: 'asian',
    tierLabel: 'Азиатские параигры',
    year: '2023–2025',
    discipline: 'Волейбол сидя',
    teamOrDivision: 'Сборная Атырауской области по волейболу сидя',
    achievement:
      'Лидеры национальной лиги Казахстана, призёры Азиатских параигр в Ханчжоу и многократные чемпионы Республики Казахстан.',
    gold: 7,
    silver: 2,
    bronze: 1,
  },
  {
    id: 'ach-3',
    tier: 'asian',
    tierLabel: 'Азиатские параигры и Азия',
    year: '2023–2025',
    discipline: 'Пара таэквондо',
    teamOrDivision: 'Секция пара таэквондо г. Атырау',
    achievement:
      'Победители и призёры Чемпионатов Азии, этапов Кубка Президента WT и отборочных турниров к Паралимпийским играм.',
    gold: 5,
    silver: 4,
    bronze: 4,
  },
  {
    id: 'ach-4',
    tier: 'national',
    tierLabel: 'Чемпионаты РК',
    year: '2024–2026',
    discipline: 'Пара плавание',
    teamOrDivision: 'Сборная г. Атырау по пара плаванию',
    achievement:
      'Золотые и серебряные медали VI Параспартакиады РК и Кубка Казахстана на дистанциях 50 м, 100 м и в эстафетах.',
    gold: 9,
    silver: 6,
    bronze: 3,
  },
  {
    id: 'ach-5',
    tier: 'national',
    tierLabel: 'Чемпионаты РК и Кубки',
    year: '2024–2026',
    discipline: 'Пара пауэрлифтинг и армрестлинг',
    teamOrDivision: 'Силовое отделение ул. Байжигитова, 61',
    achievement:
      'Чемпионы Республики Казахстан по пара пауэрлифтингу и призёры мировых первенств по адаптивному армрестлингу.',
    gold: 6,
    silver: 5,
    bronze: 4,
  },
  {
    id: 'ach-6',
    tier: 'national',
    tierLabel: 'Первенства РК',
    year: '2024–2026',
    discipline: 'Бочча, настольный теннис и тогызкумалак',
    teamOrDivision: 'Клубы игровых и интеллектуальных дисциплин Атырау',
    achievement:
      'Призовые места на республиканских чемпионатах по настольному теннису, бочча, пулевой стрельбе и тогызкумалаку.',
    gold: 4,
    silver: 7,
    bronze: 5,
  },
];
