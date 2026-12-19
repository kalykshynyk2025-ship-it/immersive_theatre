import React, { useState } from 'react';
import { Camera, ExternalLink, Eye, Sparkles } from 'lucide-react';
import { assetUrl } from '../lib/asset';

interface PhotoItem {
  url: string;
  category: string;
  categoryName: string;
  caption: string;
  albumUrl: string;
}

const GALLERY_PHOTOS: PhotoItem[] = [
  // 1. «День молодежи 2026» и народные игры (https://disk.yandex.ru/a/5Y3HHfxFLhmvUg)
  {
    url: '/photos/den_molodezhi/den_molodezhi_1.jpg',
    category: 'games',
    categoryName: 'День молодёжи 2026',
    caption: 'День молодёжи 2026: состязание по перетягиванию палки (мас-рестлинг) с упором ступней в деревянную доску',
    albumUrl: 'https://disk.yandex.ru/a/5Y3HHfxFLhmvUg',
  },
  {
    url: '/photos/den_molodezhi/den_molodezhi_2.jpg',
    category: 'games',
    categoryName: 'День молодёжи 2026',
    caption: 'День молодёжи 2026: народные состязания и судейство в традиционных костюмах',
    albumUrl: 'https://disk.yandex.ru/a/5Y3HHfxFLhmvUg',
  },
  {
    url: '/photos/den_molodezhi/den_molodezhi_3.jpg',
    category: 'games',
    categoryName: 'День молодёжи 2026',
    caption: 'День молодёжи 2026: командные состязания и интерактивная зона в городском парке',
    albumUrl: 'https://disk.yandex.ru/a/5Y3HHfxFLhmvUg',
  },
  {
    url: '/photos/den_molodezhi/den_molodezhi_4.jpg',
    category: 'crafts',
    categoryName: 'День молодёжи 2026',
    caption: 'День молодёжи 2026: открытый мастер-класс по традиционной вышивке на станке и пяльцах',
    albumUrl: 'https://disk.yandex.ru/a/5Y3HHfxFLhmvUg',
  },
  {
    url: '/photos/den_molodezhi/den_molodezhi_5.jpg',
    category: 'crafts',
    categoryName: 'День молодёжи 2026',
    caption: 'День молодёжи 2026: интерактивное знакомство участников с традиционными ремёслами',
    albumUrl: 'https://disk.yandex.ru/a/5Y3HHfxFLhmvUg',
  },
  {
    url: '/photos/den_molodezhi/den_molodezhi_6.jpg',
    category: 'games',
    categoryName: 'День молодёжи 2026',
    caption: 'День молодёжи 2026: активные народные игры и турниры среди молодёжи',
    albumUrl: 'https://disk.yandex.ru/a/5Y3HHfxFLhmvUg',
  },

  // 2. Кулинарные блюда (4 альбома)
  {
    url: '/photos/kravec/kravec_1.jpg',
    category: 'culinary',
    categoryName: 'Марийское блюдо кравец',
    caption: 'Марийское блюдо кравец: запечённый праздничный пирог с мясом и крупой в тесте',
    albumUrl: 'https://disk.yandex.ru/a/cLJGvzMbAi0xFA',
  },
  {
    url: '/photos/kravec/kravec_2.jpg',
    category: 'culinary',
    categoryName: 'Марийское блюдо кравец',
    caption: 'Марийское блюдо кравец: горячая подача из печи с румяной корочкой',
    albumUrl: 'https://disk.yandex.ru/a/cLJGvzMbAi0xFA',
  },
  {
    url: '/photos/uyacha/uyacha_1.jpg',
    category: 'culinary',
    categoryName: 'Марийское блюдо Ӱяча',
    caption: 'Марийское блюдо Ӱяча: медовые обрядовые сдобные колобки',
    albumUrl: 'https://disk.yandex.ru/a/XeKev9IGR_PHAA',
  },
  {
    url: '/photos/uyacha/uyacha_2.jpg',
    category: 'culinary',
    categoryName: 'Марийское блюдо Ӱяча',
    caption: 'Марийское блюдо Ӱяча: свадебное и праздничное угощение на чайном столе',
    albumUrl: 'https://disk.yandex.ru/a/XeKev9IGR_PHAA',
  },
  {
    url: '/photos/koman_melna/koman_melna_1.jpg',
    category: 'culinary',
    categoryName: 'Марийское блюдо Коман мелна',
    caption: 'Марийское блюдо Коман мелна: трёхслойные блины из печи',
    albumUrl: 'https://disk.yandex.ru/a/ML3r4Ft02FveRg',
  },
  {
    url: '/photos/koman_melna/koman_melna_2.jpg',
    category: 'culinary',
    categoryName: 'Марийское блюдо Коман мелна',
    caption: 'Марийское блюдо Коман мелна: традиционная подача на глиняной посуде',
    albumUrl: 'https://disk.yandex.ru/a/ML3r4Ft02FveRg',
  },
  {
    url: '/photos/salmamuno/salmamuno_1.jpg',
    category: 'culinary',
    categoryName: 'Марийское блюдо салмамуно',
    caption: 'Марийское блюдо салмамуно: традиционная запеканка на сковороде',
    albumUrl: 'https://disk.yandex.ru/a/THnTLo5HCOgpZg',
  },
  {
    url: '/photos/salmamuno/salmamuno_2.jpg',
    category: 'culinary',
    categoryName: 'Марийское блюдо салмамуно',
    caption: 'Марийское блюдо салмамуно: приготовление на открытом огне',
    albumUrl: 'https://disk.yandex.ru/a/THnTLo5HCOgpZg',
  },

  // 3. Спектакль «Ялысе кече (День в деревне)» (https://disk.yandex.ru/a/TB3mr629THJ11Q)
  {
    url: '/photos/yalise_keche/yalise_keche_1.jpg',
    category: 'performance',
    categoryName: 'Спектакль Ялысе кече',
    caption: 'Спектакль «Ялысе кече (День в деревне)»: сцена праздника и обрядов',
    albumUrl: 'https://disk.yandex.ru/a/TB3mr629THJ11Q',
  },
  {
    url: '/photos/yalise_keche/yalise_keche_2.jpg',
    category: 'performance',
    categoryName: 'Спектакль Ялысе кече',
    caption: 'Спектакль «Ялысе кече»: традиционные марийские музыкальные инструменты',
    albumUrl: 'https://disk.yandex.ru/a/TB3mr629THJ11Q',
  },
  {
    url: '/photos/yalise_keche/yalise_keche_3.jpg',
    category: 'performance',
    categoryName: 'Спектакль Ялысе кече',
    caption: 'Спектакль «Ялысе кече»: интерактив и хороводы с участием зрителей',
    albumUrl: 'https://disk.yandex.ru/a/TB3mr629THJ11Q',
  },

  // 4. Мастер-классы и ремёсла (https://disk.yandex.ru/a/GsQe81qZQTsIRw и https://disk.yandex.ru/a/IfGq16oyJmnfWQ)
  {
    url: '/photos/vishivka/vishivka_1.jpg',
    category: 'crafts',
    categoryName: 'Марийская вышивка',
    caption: 'Марийская вышивка: геометрический орнамент и сакральные знаки',
    albumUrl: 'https://disk.yandex.ru/a/GsQe81qZQTsIRw',
  },
  {
    url: '/photos/vishivka/vishivka_2.jpg',
    category: 'crafts',
    categoryName: 'МК Изонить',
    caption: 'Мастер-класс «Изонить: орнаменты на бумаге»: графическая нитяная графика',
    albumUrl: 'https://disk.yandex.ru/a/GsQe81qZQTsIRw',
  },
  {
    url: '/photos/kukly/kukly_1.jpg',
    category: 'crafts',
    categoryName: 'Куклы без иголки',
    caption: 'Мастер-класс «Марийские куклы без иголки»: традиционная кукла-мотанка',
    albumUrl: 'https://disk.yandex.ru/a/IfGq16oyJmnfWQ',
  },
  {
    url: '/photos/kukly/kukly_2.jpg',
    category: 'crafts',
    categoryName: 'Куклы без иголки',
    caption: 'Мастер-класс «Марийские куклы без иголки»: создание обереговой куклы участниками',
    albumUrl: 'https://disk.yandex.ru/a/IfGq16oyJmnfWQ',
  },

  // 5. Крупные мероприятия (https://disk.yandex.ru/a/nd7bWJB9YUoX7w)
  {
    url: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_1.jpg',
    category: 'events',
    categoryName: 'Лужники и ВДНХ',
    caption: 'Крупные мероприятия театра: фестивальная площадка в Лужниках',
    albumUrl: 'https://disk.yandex.ru/a/nd7bWJB9YUoX7w',
  },
  {
    url: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_2.jpg',
    category: 'events',
    categoryName: 'Лужники и ВДНХ',
    caption: 'Крупные мероприятия театра: интерактивная культурная площадка на ВДНХ',
    albumUrl: 'https://disk.yandex.ru/a/nd7bWJB9YUoX7w',
  },
  {
    url: '/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_3.jpg',
    category: 'events',
    categoryName: 'Лужники и ВДНХ',
    caption: 'Крупные мероприятия театра: турниры по традиционным играм в парке',
    albumUrl: 'https://disk.yandex.ru/a/nd7bWJB9YUoX7w',
  },

  // 6. Для газеты фото иммерсивный театр (https://disk.yandex.ru/a/gaQ9GIVWdlLb9w)
  {
    url: '/photos/gazeta_theatre/gazeta_theatre_1.jpg',
    category: 'theatre',
    categoryName: 'Театр и костюмы',
    caption: 'Фото для прессы: труппа театра «Калык шынык» в подлинных национальных костюмах',
    albumUrl: 'https://disk.yandex.ru/a/gaQ9GIVWdlLb9w',
  },
  {
    url: '/photos/gazeta_theatre/gazeta_theatre_2.jpg',
    category: 'theatre',
    categoryName: 'Театр и костюмы',
    caption: 'Фото для прессы: традиционные головные уборы и старинные нагрудные украшения',
    albumUrl: 'https://disk.yandex.ru/a/gaQ9GIVWdlLb9w',
  },
];

interface PhotoShowcaseProps {
  onOpenPhotoModal: (url: string, title: string) => void;
}

export const PhotoShowcase: React.FC<PhotoShowcaseProps> = ({ onOpenPhotoModal }) => {
  const [filter, setFilter] = useState<string>('all');

  const filteredPhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#18191E] text-white relative overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#8B1E24]/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#C59438]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-amber-200 text-xs font-semibold tracking-wider uppercase mb-3">
              <Camera className="w-3.5 h-3.5 text-[#C59438]" />
              <span>Живые материалы и архивы</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Фотогалерея мероприятий <br />
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E8D9C0] to-[#C59438]">
                и подлинная атмосфера театра
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#9CA3AF] max-w-md">
            Реальные кадры с наших спектаклей, кулинарных сессий, мастер-классов и масштабных фестивалей в Лужниках и на ВДНХ.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2">
          {[
            { id: 'all', label: 'Все материалы' },
            { id: 'games', label: '«День молодёжи 2026» и игры' },
            { id: 'culinary', label: 'Кулинария (Кравец, Ӱяча, Коман мелна, Салмамуно)' },
            { id: 'performance', label: 'Спектакль «Ялысе кече»' },
            { id: 'crafts', label: 'Вышивка, Изонить и куклы' },
            { id: 'events', label: 'Лужники, ВДНХ, Москвич' },
            { id: 'theatre', label: 'Театр и костюмы' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                filter === tab.id
                  ? 'bg-[#8B1E24] text-white shadow-lg shadow-red-950/50'
                  : 'bg-white/5 text-[#D1D5DB] hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredPhotos.map((item, idx) => (
            <div
              key={idx}
              className="group relative rounded-xl overflow-hidden bg-[#24252D] border border-white/10 aspect-[4/3] flex flex-col justify-end shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={assetUrl(item.url)}
                alt={item.caption}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="relative p-4 text-left space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C59438] bg-black/60 px-2 py-0.5 rounded-full inline-block backdrop-blur-sm">
                  {item.categoryName}
                </span>
                <p className="text-xs sm:text-sm font-medium text-white line-clamp-2 leading-snug">
                  {item.caption}
                </p>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenPhotoModal(item.url, item.caption)}
                    className="text-[11px] text-amber-200 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <Eye className="w-3 h-3" />
                    <span>Посмотреть</span>
                  </button>

                  <a
                    href={item.albumUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-[#9CA3AF] hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>Альбом</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
