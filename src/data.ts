import {
  Workshop,
  Game,
  FormatItem,
  PartnershipOption,
  CaseItem,
  AwardItem,
  BusinessBenefit,
  WorkStep,
} from './types';

export interface CulinaryDish {
  id: string;
  name: string;
  nativeName?: string;
  tag: string;
  shortDesc: string;
  fullDesc: string;
  composition: string[];
  formatDetails: string;
  photos: string[];
  albumUrl: string;
}

export interface PerformanceDetails {
  id: string;
  title: string;
  nativeTitle: string;
  subtitle: string;
  tagline: string;
  description: string;
  features: string[];
  photos: string[];
  albumUrl: string;
}

export const BUSINESS_BENEFITS: BusinessBenefit[] = [
  {
    id: 'engagement',
    number: '01',
    title: 'Вовлечение',
    description: 'Участники становятся частью происходящего, а не пассивными зрителями.',
    icon: 'Sparkles',
  },
  {
    id: 'teamwork',
    number: '02',
    title: 'Командное взаимодействие',
    description: 'Совместная деятельность помогает людям общаться вне привычных рабочих ролей.',
    icon: 'Users2',
  },
  {
    id: 'cultural-experience',
    number: '03',
    title: 'Культурный опыт',
    description: 'Традиции становятся понятными и близкими через действие, вкус и живой звук.',
    icon: 'Compass',
  },
  {
    id: 'emotion-memory',
    number: '04',
    title: 'Эмоция и память',
    description: 'Участник создаёт, играет и забирает с собой яркое впечатление и собственное изделие.',
    icon: 'HeartHandshake',
  },
];

export const FORMATS: FormatItem[] = [
  {
    id: 'immersive-theatre',
    title: 'Иммерсивные спектакли',
    subtitle: 'Живой контакт со зрителем',
    description: 'Спектакль «Ялысе кече (День в деревне)» и другие постановки, где зрители участвуют в действии вместе с героями.',
    actionText: 'Посмотреть спектакль',
    targetAnchor: '#performance',
    iconName: 'Drama',
    image: '/photos/yalise_keche/yalise_keche_1.jpg',
  },
  {
    id: 'culinary',
    title: 'Кулинарные мастер-классы',
    subtitle: 'Вкусы и гостеприимство',
    description: 'Приготовление национальных блюд: пирог кравец, трёхслойные блины коман мелна, медовая ӱяча, салмамуно.',
    actionText: 'Выбрать блюдо',
    targetAnchor: '#culinary',
    iconName: 'Utensils',
    image: '/photos/kravec/kravec_1.jpg',
  },
  {
    id: 'craft-workshops',
    title: 'Мастер-классы по ремёслам',
    subtitle: 'Тактильное созидание',
    description: 'Марийская вышивка и изонить, марийские куклы без иголки, гончарный круг, чеканка, береста, роспись.',
    actionText: 'Выбрать мастер-класс',
    targetAnchor: '#workshops',
    iconName: 'Hammer',
    image: '/photos/kukly/kukly_1.jpg',
  },
  {
    id: 'folk-games',
    title: 'Народные игры',
    subtitle: 'Азарт и динамика',
    description: '13 традиционных активных и интеллектуальных игр народов России для корпоративов, фестивалей и тимбилдингов.',
    actionText: 'Посмотреть игры',
    targetAnchor: '#games',
    iconName: 'Trophy',
    image: '/photos/den_molodezhi/den_molodezhi_1.jpg',
  },
  {
    id: 'community-clubs',
    title: 'Клубы-комьюнити',
    subtitle: 'Долгосрочная корпоративная связь',
    description: 'Регулярные культурные активности, ремесленные гильдии и IT-театр для формирования устойчивых внутренних сообществ.',
    actionText: 'Создать клуб',
    targetAnchor: '#clubs',
    iconName: 'Network',
    image: '/photos/gazeta_theatre/gazeta_theatre_2.jpg',
  },
  {
    id: 'labor-lessons',
    title: '«Уроки труда с народами России»',
    subtitle: 'Осознанность и экология',
    description: 'Медитативная работа руками: изонить с геометрическими орнаментами на бумаге, плетение, традиционный текстиль.',
    actionText: 'Узнать подробнее',
    targetAnchor: '#lead-form',
    iconName: 'Scissors',
    image: '/photos/vishivka/vishivka_2.jpg',
  },
];

// Четыре марийских национальных блюда с реальными фото из альбомов
export const CULINARY_DISHES: CulinaryDish[] = [
  {
    id: 'kravec',
    name: 'Марийское блюдо кравец',
    nativeName: 'Кравец',
    tag: 'Сытный праздничный пирог',
    shortDesc: 'Легендарный марийский круглый пирог с сочным мясным филе и крупой в хрустящем запечённом тесте.',
    fullDesc: 'Кравец — главное праздничное блюдо марийского стола, символ изобилия и радушия. Готовится из особого пресного теста с обильной начинкой из отборного мяса, лука и пшённой или ячневой крупы. Запекается в жаропрочной форме до аппетитной золотистой корочки.',
    composition: ['Отборное мясо (свинина / говядина / птица)', 'Пшённая или ячневая крупа', 'Традиционное пресное тесто', 'Лук, специи, сливочное масло'],
    formatDetails: 'Мастер-класс включает совместную лепку, секреты замеса теста, формовку традиционного защипа и совместную дегустацию горячего пирога.',
    photos: [
      '/photos/kravec/kravec_1.jpg',
      '/photos/kravec/kravec_2.jpg',
      '/photos/kravec/kravec_3.jpg',
      '/photos/kravec/kravec_4.jpg',
      '/photos/kravec/kravec_5.jpg',
      '/photos/kravec/kravec_6.jpg',
    ],
    albumUrl: 'https://disk.yandex.ru/a/cLJGvzMbAi0xFA',
  },
  {
    id: 'uyacha',
    name: 'Марийское блюдо Ӱяча',
    nativeName: 'Ӱяча',
    tag: 'Медовые праздничные колобки',
    shortDesc: 'Традиционное свадебное и праздничное угощение: золотистые колобки из сдобного теста с натуральным мёдом.',
    fullDesc: 'Ӱяча (масляные колобки) — обрядовое марийское лакомство, которое веками готовили к свадьбам, рождению детей и главным праздникам. Маленькие шарики из нежного сдобного теста обжариваются в горячем масле и заливаются душистым цветочным мёдом.',
    composition: ['Пшеничная мука высшего сорта', 'Свежие деревенские яйца', 'Натуральный цветочный мёд', 'Топленое масло'],
    formatDetails: 'Увлекательный интерактивный процесс: раскатка и нарезка теста, обжаривание и медовая глазировка с традиционным чайным столом.',
    photos: [
      '/photos/uyacha/uyacha_1.jpg',
      '/photos/uyacha/uyacha_2.jpg',
      '/photos/uyacha/uyacha_3.jpg',
      '/photos/uyacha/uyacha_4.jpg',
      '/photos/uyacha/uyacha_5.jpg',
      '/photos/uyacha/uyacha_6.jpg',
    ],
    albumUrl: 'https://disk.yandex.ru/a/XeKev9IGR_PHAA',
  },
  {
    id: 'koman_melna',
    name: 'Марийское блюдо Коман мелна',
    nativeName: 'Коман мелна',
    tag: 'Знаменитые трёхслойные блины',
    shortDesc: 'Шедевр финно-угорской кулинарии: слоёные блины из печи с хрустящей основой, нежной серединой и сметанной корочкой.',
    fullDesc: 'Коман мелна — визитная карточка марийской кухни, включённая в список кулинарного наследия России. Каждый блин состоит из трёх последовательно запекаемых слоёв: тонкого ржаного теста, овсяно-кефирного слоя и верхнего сметанно-манного соуса с румяной корочкой.',
    composition: ['1-й слой: ржаная мука и яйца', '2-й слой: овсяная мука, простокваша', '3-й слой: густая сметана, манка / овсяная крупа', 'Деревенское сливочное масло'],
    formatDetails: 'Пошаговый мастер-класс послойного нанесения и выпекания в печи или жарочных поверхностях с подачей с пылу с жару.',
    photos: [
      '/photos/koman_melna/koman_melna_1.jpg',
      '/photos/koman_melna/koman_melna_2.jpg',
      '/photos/koman_melna/koman_melna_3.jpg',
      '/photos/koman_melna/koman_melna_4.jpg',
      '/photos/koman_melna/koman_melna_5.jpg',
      '/photos/koman_melna/koman_melna_6.jpg',
    ],
    albumUrl: 'https://disk.yandex.ru/a/ML3r4Ft02FveRg',
  },
  {
    id: 'salmamuno',
    name: 'Марийское блюдо салмамуно',
    nativeName: 'Салмамуно',
    tag: 'Сковородная нежная запеканка',
    shortDesc: 'Аутентичная яично-молочная запеканка на сковороде с добавлением лука, домашней зелени и топлёного масла.',
    fullDesc: 'Салмамуно (буквально «яйца на сковороде») — традиционное питательное марийское блюдо, соединяющее пышность суфле и насыщенный вкус домашней запеканки. Выпекается в чугунных порционных сковородах до румяного воздушного состояния.',
    composition: ['Отборные фермерские яйца', 'Цельное деревенское молоко', 'Свежий зелёный лук и укроп', 'Топлёное сливочное масло'],
    formatDetails: 'Быстрое и очень душевное приготовление в чугунной посуде, идеальное для утренних или обеденных форматов корпоративного тимбилдинга.',
    photos: [
      '/photos/salmamuno/salmamuno_1.jpg',
      '/photos/salmamuno/salmamuno_2.jpg',
      '/photos/salmamuno/salmamuno_3.jpg',
      '/photos/salmamuno/salmamuno_4.jpg',
      '/photos/salmamuno/salmamuno_5.jpg',
    ],
    albumUrl: 'https://disk.yandex.ru/a/THnTLo5HCOgpZg',
  },
];

// Спектакль «Ялысе кече (День в деревне)»
export const PERFORMANCE_YALISE_KECHE: PerformanceDetails = {
  id: 'yalise_keche',
  title: 'Спектакль «Ялысе кече» (День в деревне)',
  nativeTitle: 'Ялысе кече',
  subtitle: 'Иммерсивное театральное погружение в жизнь и обычаи народа мари',
  tagline: 'Зрители не сидят в креслах — они становятся гостями и полноправными участниками деревенского праздника',
  description: 'Полномасштабный иммерсивный спектакль с живой музыкой, народными инструментами (марийская гармонь, барабан тӱмыр, волынка шӱвыр), аутентичными песнями, обрядовыми играми и хороводами. Актёры в старинных праздничных костюмах воссоздают тёплую атмосферу традиционной деревни.',
  features: [
    'Живое звучание старинных народных инструментов',
    'Аутентичные марийские костюмы с серебряными украшениями',
    'Интерактивное вовлечение участников в хороводы и обряды',
    'Мобильная сценическая адаптация под любую площадку (зал, атриум, шатёр, парк)',
  ],
  photos: [
    '/photos/yalise_keche/yalise_keche_1.jpg',
    '/photos/yalise_keche/yalise_keche_2.jpg',
    '/photos/yalise_keche/yalise_keche_3.jpg',
    '/photos/yalise_keche/yalise_keche_4.jpg',
    '/photos/yalise_keche/yalise_keche_5.jpg',
    '/photos/yalise_keche/yalise_keche_6.jpg',
  ],
  albumUrl: 'https://disk.yandex.ru/a/TB3mr629THJ11Q',
};

export const WORKSHOPS: Workshop[] = [
  {
    id: 'mari-embroidery',
    name: 'Марийская вышивка & Изонить',
    category: 'Текстиль и графика',
    description: 'Геометрический счётный шов, символика священных знаков. Доступен упрощённый экспресс-формат МК: «Изонить — марийские орнаменты на бумаге».',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Священные знаки',
    image: '/photos/vishivka/vishivka_1.jpg',
  },
  {
    id: 'mari-dolls-no-needle',
    name: 'Марийские куклы без иголки',
    category: 'Традиционная кукла',
    description: 'Создание традиционной обереговой куклы-мотанки из натуральных лоскутов, нитей и тесьмы. Полная безопасность и тактильный восторг.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Безопасный формат',
    image: '/photos/kukly/kukly_1.jpg',
  },
  {
    id: 'chasing',
    name: 'Чеканка',
    category: 'Металл',
    description: 'Создание рельефных медных и латунных панно, обережных знаков и авторских плакеток специальными чеканами.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Работа с металлом',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_3.jpg',
  },
  {
    id: 'pottery',
    name: 'Гончарное дело',
    category: 'Керамика',
    description: 'Работа на настоящих гончарных кругах с живой глиной. Создание персональной посуды и керамических форм.',
    participants: '10 кругов (посменно до 50 чел.)',
    duration: '2 часа',
    tag: '10 гончарных кругов',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_4.jpg',
  },
  {
    id: 'birch-bark',
    name: 'Берестяной промысел',
    category: 'Природные материалы',
    description: 'Традиционная заготовка, тиснение и плетение из натуральной бересты: туески, закладки, солонки и сувениры.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Тиснение и плетение',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_5.jpg',
  },
  {
    id: 'bead-embroidery',
    name: 'Вышивка бисером',
    category: 'Текстиль',
    description: 'Техники декоративно-прикладного бисерного шитья народов России, старинные схемы и украшения.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Тонкая моторика',
    image: '/photos/vishivka/vishivka_3.jpg',
  },
  {
    id: 'kargopol-toy',
    name: 'Каргопольская игрушка',
    category: 'Глина и роспись',
    description: 'Лепка северных глиняных фигурок (Полкан, птицы-радости, берегини) и роспись натуральными пигментами.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Северный промысел',
    image: '/photos/kukly/kukly_3.jpg',
  },
  {
    id: 'komi-knitting',
    name: 'Узорчатое вязание коми',
    category: 'Шерсть',
    description: 'Традиционные графические орнаменты коми («пассы»), солярные знаки и работа с натуральной северной шерстью.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Символы севера',
    image: '/photos/vishivka/vishivka_5.jpg',
  },
  {
    id: 'altai-hair-ornaments',
    name: 'Алтайские накосные украшения',
    category: 'Украшения',
    description: 'Создание накосников «шанкы» из раковин каури, бисера, замши и медных пластин с обереговой семантикой.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Алтайская культура',
    image: '/photos/gazeta_theatre/gazeta_theatre_3.jpg',
  },
  {
    id: 'felt-making',
    name: 'Войлочное производство',
    category: 'Войлок',
    description: 'Мокрое и сухое валяние из натуральной овечьей шерсти: чехлы, арт-объекты, фактурные панно и аксессуары.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Натуральная шерсть',
    image: '/photos/kukly/kukly_4.jpg',
  },
  {
    id: 'wood-painting',
    name: 'Роспись деревянных игрушек',
    category: 'Дерево',
    description: 'Работа с заготовками из липы и березы: мезенская, северодвинская, городецкая и марийская техники росписи.',
    participants: 'до 50 человек',
    duration: '2 часа',
    tag: 'Живое дерево',
    image: '/photos/kukly/kukly_5.jpg',
  },
];

export const WORKSHOP_PRICING = {
  generalRate: 'от 100 000 ₽',
  generalScope: 'Мастер-класс на 50 участников',
  potteryRate: '150 000 ₽',
  potteryScope: 'Гончарное мастерство, 10 кругов',
  duration: '2 часа',
  techRider: {
    tables: '10 столов',
    chairs: '50 стульев',
  },
};

export const ALL_GAMES: Game[] = [
  {
    id: 'altai-shatra',
    name: 'Алтай Шатра',
    region: 'Алтай',
    type: 'Интеллектуально-стратегическая',
    description: 'Уникальные алтайские шашечно-шахматные состязания с крепостями и королями, требующие тактического расчета.',
    image: '/photos/den_molodezhi/den_molodezhi_2.jpg',
  },
  {
    id: 'khazykh',
    name: 'Хазых',
    region: 'Хакасия / Сибирь',
    type: 'Ловкость и глазомер',
    description: 'Старинная азартная игра кочевых народов в бабки (кости). Развивает мгновенную реакцию и координацию рук.',
    image: '/photos/den_molodezhi/den_molodezhi_3.jpg',
  },
  {
    id: 'narty-jump',
    name: 'Прыжки через нарты',
    region: 'Северные народы',
    type: 'Командная активность и выносливость',
    description: 'Традиционное состязание оленеводов Севера на прыгучесть, ритм, силу духа и синхронность команды.',
    image: '/photos/den_molodezhi/den_molodezhi_4.jpg',
  },
  {
    id: 'mas-tardhyhyy',
    name: 'Мас тардыhыы',
    region: 'Якутия',
    type: 'Сила и баланс',
    description: 'Легендарный якутский мас-рестлинг — бескомпромиссное перетягивание палки с упором ступней в доску.',
    image: '/photos/den_molodezhi/den_molodezhi_5.jpg',
  },
  {
    id: 'kevyunt',
    name: 'Кевъюнт',
    region: 'Чукотка / Камчатка',
    type: 'Быстрота и реакция',
    description: 'Динамичное традиционное состязание коренных народов на внимательность и ловкость передачи игровых предметов.',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_1.jpg',
  },
  {
    id: 'yyldar-pazar',
    name: 'Йылдар пазар',
    region: 'Тюркские народы',
    type: 'Командный круг и сплочение',
    description: 'Обрядово-игровая традиция взаимодействия участников в кругу, объединяющая людей разных возрастов.',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_2.jpg',
  },
  {
    id: 'kamchy-sogory',
    name: 'Камчы согоры',
    region: 'Алтай / Тува',
    type: 'Меткость и точность',
    description: 'Состязание с традиционной плетью (камчой) на сбивание мишеней без касания опорной поверхности.',
    image: '/photos/den_molodezhi/den_molodezhi_6.jpg',
  },
  {
    id: 'yuzh-meche',
    name: 'Юж мече',
    region: 'Марий Эл',
    type: 'Подвижная командная игра',
    description: 'Марийская традиционная игра с легким мячом, прародительница современной вышибалы с особыми правилами.',
    image: '/photos/yalise_keche/yalise_keche_3.jpg',
  },
  {
    id: 'shiy-menge',
    name: 'Ший меҥге',
    region: 'Марий Эл',
    type: 'Ловкость и соревнование',
    description: '«Серебряный столб» — традиционное соревнование на координацию, цепкость и командную поддержку.',
    image: '/photos/yalise_keche/yalise_keche_4.jpg',
  },
  {
    id: 'tartys',
    name: 'Тартыс',
    region: 'Поволжье / Урал',
    type: 'Баланс и устойчивость',
    description: 'Традиционное единоборство на удержание равновесия на бревне или канате без агрессивных захватов.',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_6.jpg',
  },
  {
    id: 'kyuyukya',
    name: 'Кююккя',
    region: 'Карелия',
    type: 'Стратегическая городковая игра',
    description: 'Карельские городки — выбивание деревянных чурок битами с расчетом траектории и командной стратегией.',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_3.jpg',
  },
  {
    id: 'tavreli',
    name: 'Таврели',
    region: 'Древняя Русь',
    type: 'Интеллектуальная игра',
    description: 'Исконные русские шахматы с башнями и трёхмерным движением фигур, расширяющие комбинаторное мышление.',
    image: '/photos/gazeta_theatre/gazeta_theatre_4.jpg',
  },
  {
    id: 'kameshki',
    name: 'Камешки',
    region: 'Народы России',
    type: 'Предельная координация',
    description: 'Старинная игра на манипуляцию пятью полированными голышами в воздухе. Абсолютная концентрация внимания.',
    image: '/photos/gazeta_theatre/gazeta_theatre_5.jpg',
  },
];

export const GAMES_PRICING = {
  rate: '150 000 ₽',
  scope: 'Соревнование по одной игре',
  duration: '4 часа',
};

export const COMMUNITY_CLUBS = [
  {
    id: 'it-theatre',
    title: 'IT-театр «Перекодировка реальности»',
    format: 'Синтез технологий и перформанса',
    description: 'Формат на стыке цифровой среды, корпоративного кода и живого сценического действия. Позволяет инженерам и менеджерам взглянуть на свои рабочие задачи через язык драматургии.',
    image: '/photos/gazeta_theatre/gazeta_theatre_1.jpg',
    tag: 'Tech & Performance',
  },
  {
    id: 'digital-trash',
    title: 'Арт-выставка «Цифровой мусор»',
    format: 'ESG и концептуальное искусство',
    description: 'Интерактивная инсталляция и творческая лаборатория, исследующая цифровой след, информационную перегрузку и экологию коммуникаций современной корпорации.',
    image: '/photos/gazeta_theatre/gazeta_theatre_6.jpg',
    tag: 'ESG & Art-lab',
  },
  {
    id: 'craft-workshops-club',
    title: 'Мастерские традиционных ремёсел народов России',
    format: 'Регулярный закрытый клуб для сотрудников',
    description: 'Серия цикличных практических встреч по керамике, дереву, металлу и текстилю. Перезагрузка после экрана монитора через тактильное творчество.',
    image: '/photos/kukly/kukly_2.jpg',
    tag: 'Tactile Wellness',
  },
];

export const WORK_STEPS: WorkStep[] = [
  {
    step: '01',
    title: 'Формируем задачу компании',
    description: 'Анализируем контекст, цели HR/маркетинга, состав аудитории и формат события.',
  },
  {
    step: '02',
    title: 'Подбираем подходящий формат',
    description: 'Предлагаем спектакль, мастер-классы, народные игры или их гармоничную комбинацию.',
  },
  {
    step: '03',
    title: 'Разрабатываем программу',
    description: 'Адаптируем сценарий, тайминг, драматургию и брендинг под ценности компании.',
  },
  {
    step: '04',
    title: 'Привозим команду и реквизит',
    description: 'Мастера, актеры, аутентичные инструменты, материалы и оборудование прибывают на площадку.',
  },
  {
    step: '05',
    title: 'Проводим мероприятие',
    description: 'Полное погружение участников, бережное ведение и бесшовный менеджмент процесса.',
  },
  {
    step: '06',
    title: 'При желании создаём регулярное сообщество',
    description: 'Запускаем постоянные тематические клубы и внутренние корпоративные гильдии.',
  },
];

export const CORPORATE_BENEFITS = [
  { number: '01', title: 'Вовлечение сотрудников', text: 'Каждый гость — участник процесса, а не пассивный зритель в зале.' },
  { number: '02', title: 'Новые форматы корпоративной культуры', text: 'Уход от банальных банкетов к содержательному культурному событию.' },
  { number: '03', title: 'Командное взаимодействие', text: 'Совместное созидание и традиционные игры стирают иерархические барьеры.' },
  { number: '04', title: 'Культурное развитие', text: 'Глубокое, аутентичное прикосновение к богатейшему наследию народов России.' },
  { number: '05', title: 'Социальная ответственность', text: 'Поддержка традиционных промыслов и вклад в ESG-повестку многообразия.' },
  { number: '06', title: 'Необычный контент для внутренних и внешних коммуникаций', text: 'Яркие фото, видео и артефакты, создающие гордость за бренд работодателя.' },
  { number: '07', title: 'Мобильный формат', text: 'Выезд на любую площадку: офис, отель, выставочный комплекс, парк или загородный кластер.' },
  { number: '08', title: 'Возможность регулярных мероприятий', text: 'Формирование устойчивых корпоративных клубов и непрерывного комьюнити.' },
];

export const CASES_STATS = {
  families: 'Более 250 семей',
  familiesDesc: 'приняли участие в проекте',
  mariMeetings: '76 встреч',
  mariMeetingsDesc: 'марийских культурных встреч',
  musicEvenings: '10 вечеров',
  musicEveningsDesc: 'музыкальных марийских вечеров',
  performances: '21 спектакль',
  performancesDesc: 'иммерсионных спектаклей',
  videos: 'Более 350',
  videosDesc: 'видеороликов и анимационных роликов',
  workshopsCount: 'Более 30',
  workshopsCountDesc: 'мастер-классов по куклам, танцам, орнаменту, вышивке и сказкам',
};

export const CASES: CaseItem[] = [
  {
    id: 'altyn-dag-tyva',
    title: '«Алтын Даг — Золотая степь 3D» (Тыва)',
    partner: 'Интерактивная 3D-платформа культурного наследия Республики Тыва',
    badge: 'Новый 3D-проект',
    description: 'Виртуальное погружение в культуру кочевников: трёхмерная юрта, предметы быта, традиционные обряды, национальная музыка и эпос Тувы в браузере в режиме реального времени.',
    stats: 'Интерактивный 3D-веб • altyn-dag-tyva.vercel.app',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_4.jpg',
    projectUrl: 'https://altyn-dag-tyva.vercel.app/',
  },
  {
    id: 'sber-school21',
    title: 'Театральный клуб в «Школе 21» от Сбера',
    partner: '«Школа 21» от Сбера',
    badge: 'Корпоративный кейс',
    description: 'Интеграция регулярного театрального клуба для студентов и IT-специалистов. Развитие гибких навыков, спонтанности, сценической речи и командного доверия в интенсивной инженерной среде.',
    stats: 'Регулярная программа комьюнити',
    image: '/photos/gazeta_theatre/gazeta_theatre_1.jpg',
  },
  {
    id: 'luzhniki-vdnh',
    title: 'Крупные городские и корпоративные события (Лужники, ВДНХ, Москвич)',
    partner: 'Городские и корпоративные площадки Москвы',
    badge: 'Масштаб 10 000+ гостей',
    description: 'Организация масштабных интерактивных пространств, открытых турниров по народным играм, мастер-классов по ремёслам и сценических показов для десятков тысяч участников.',
    stats: 'Лужники, ВДНХ, Парк технических видов спорта',
    image: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_1.jpg',
  },
  {
    id: 'den-molodezhi',
    title: 'День молодёжи 2026: интеграция традиций в современный ритм',
    partner: 'Молодёжные форумы и корпоративные фестивали',
    badge: 'Фестивальный формат',
    description: 'Живое вовлечение молодой аудитории в динамичные традиционные игры (перетягивание палки, командные состязания), открытые мастер-классы и ремесленные зоны.',
    stats: 'Более 15 игровых точек одновременно',
    image: '/photos/den_molodezhi/den_molodezhi_1.jpg',
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'we-are-together',
    title: 'Международная премия «Мы вместе»',
    place: 'II место',
    nomination: 'Номинация «Лидер социальных изменений»',
    category: 'Категория «Бизнес»',
    type: 'award',
  },
  {
    id: 'gromche-pr',
    title: 'PR-премия «Громче!»',
    place: 'I место',
    nomination: 'Номинация «Наследие 2023»',
    year: '2023',
    type: 'award',
  },
  {
    id: 'spief',
    title: 'Петербургский международный экономический форум',
    place: 'Участник',
    nomination: 'Культурная программа форума',
    year: '2022',
    category: 'ПМЭФ 2022',
    type: 'forum',
  },
  {
    id: 'russkoe-pole',
    title: 'Межрегиональный фестиваль славянского искусства «Русское поле»',
    place: 'Официальный партнёр',
    nomination: 'Интерактивная этно-программа',
    type: 'festival',
  },
  {
    id: 'samovarfest',
    title: 'Фестиваль гостеприимства «Самоварфест»',
    place: 'Участник',
    nomination: 'Традиционные ремёсла и интерактив',
    year: '2022',
    type: 'festival',
  },
];

export const TARGET_AUDIENCES = [
  { title: 'Крупные компании', icon: 'Building2' },
  { title: 'HR и корпоративная культура', icon: 'HeartHandshake' },
  { title: 'Бизнес-выставки', icon: 'Briefcase' },
  { title: 'Городские мероприятия', icon: 'MapPin' },
  { title: 'Музеи', icon: 'Landmark' },
  { title: 'Выставочные пространства', icon: 'Palette' },
  { title: 'Городские парки', icon: 'Trees' },
  { title: 'Образовательные учреждения', icon: 'GraduationCap' },
  { title: 'Торговые центры', icon: 'ShoppingBag' },
  { title: 'Гостиницы', icon: 'Hotel' },
  { title: 'Рестораны', icon: 'UtensilsCrossed' },
  { title: 'Корпоративные пространства', icon: 'LayoutGrid' },
];

export const PARTNERSHIP_OPTIONS: PartnershipOption[] = [
  {
    id: 'custom-order',
    number: '01',
    title: 'Заказ для вашей аудитории',
    description: 'Иммерсивный спектакль, мастер-класс, перформанс или игровая программа под ключ для сотрудников или клиентов.',
    tag: 'Turnkey event',
  },
  {
    id: 'collaboration',
    number: '02',
    title: 'Коллаборация',
    description: 'Совместное мероприятие под важную дату, знаковое событие компании, отраслевой форум или праздник города.',
    tag: 'Joint project',
  },
  {
    id: 'venue-program',
    number: '03',
    title: 'Площадка + программа',
    description: 'Вы предоставляете площадку (офис, атриум, парк, отель, зал) — мы проводим полноценное культурное мероприятие со своим реквизитом.',
    tag: 'Venue synergy',
  },
  {
    id: 'joint-pr',
    number: '04',
    title: 'Совместные коммуникации',
    description: 'Создание совместного контента, PR-проектов, ярких культурных мероприятий и медиаповодов в федеральных СМИ и соцсетях.',
    tag: 'PR & Media',
  },
  {
    id: 'corp-club',
    number: '05',
    title: 'Корпоративный клуб',
    description: 'Регулярная программа для сотрудников и внутреннего сообщества компании с циклом мастерских и событий.',
    tag: 'Continuous Community',
  },
  {
    id: 'custom-format',
    number: '06',
    title: 'Ваш формат',
    description: 'Предложите свою нестандартную задачу — мы разработаем и обсудим уникальный формат культурного сотрудничества.',
    tag: 'Custom solution',
  },
];

export const WEB_STUDIO = {
  name: 'Веб-студия «Калык шынык»',
  shortName: 'Калык шынык Web Studio',
  url: 'https://kalyk-shynyk-web-studio.vercel.app/',
  tagline: 'Разработка современных сайтов, лендингов, интерактивных 3D-миров, игр и квестов',
};

export const CONTACTS = {
  theatreName: 'Иммерсивный театр народов России «Калык шынык» (Народный опыт)',
  director: 'Рыбаков Алексей Васильевич',
  directorRole: 'Руководитель и режиссёр',
  city: 'Москва',
  phone: '+7 (903) 119-37-73',
  phoneClean: '+79031193773',
  email: 'immersive.theatr@yandex.ru',
  tagline: 'Мобильная культурная платформа корпоративных событий',
  projects: [
    { title: '«Алтын Даг» — Золотая степь 3D', url: 'https://altyn-dag-tyva.vercel.app/' },
    { title: 'Проект «Эш»', url: 'https://esh-beta.vercel.app/' },
    { title: 'Проект «Взрослые»', url: 'https://vzroslye.vercel.app/' },
    { title: 'Театр «Калык шынык»', url: 'https://immersive-theatre-kalyk-shynyk.vercel.app/' },
    { title: 'Игры народов России', url: 'https://igry-narodov-russia.vercel.app/' },
    { title: 'IT-театр', url: 'https://mensclubrefactoring-wq.github.io/IT_theatr/' },
  ],
  webStudio: WEB_STUDIO,
};
