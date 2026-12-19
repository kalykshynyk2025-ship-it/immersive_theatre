import React, { useState, useRef } from 'react';
import { WORKSHOPS, WORKSHOP_PRICING } from '../data';
import { Workshop } from '../types';
import { assetUrl } from '../lib/asset';
import { Clock, Users, ChevronLeft, ChevronRight, CheckSquare, Sparkles, SlidersHorizontal, Eye } from 'lucide-react';

interface CraftWorkshopsProps {
  onOpenConsultation: (subject?: string) => void;
  onOpenPhotoModal?: (photoUrl: string, title: string) => void;
}

export const CraftWorkshops: React.FC<CraftWorkshopsProps> = ({ onOpenConsultation, onOpenPhotoModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const categories = ['Все', 'Традиционная кукла', 'Текстиль и графика', 'Керамика', 'Металл', 'Природные материалы', 'Дерево', 'Шерсть', 'Украшения'];

  const filteredWorkshops = selectedCategory === 'Все'
    ? WORKSHOPS
    : WORKSHOPS.filter(w => w.category.includes(selectedCategory));

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 380;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="workshops" className="py-20 md:py-28 bg-[#FAF7F2] relative border-b border-[#E3DDD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Navigation controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6 text-left">
          <div>
            <div className="text-xs uppercase font-bold tracking-widest text-[#8B1E24] mb-3 flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#8B1E24]" />
              <span>Каталог мастер-классов</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#18191E] tracking-tight">
              Традиции, которые можно <br />
              <span className="italic font-normal text-[#8B1E24]">
                попробовать своими руками
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#5C6170] mt-3 max-w-2xl">
              Включая популярные корпоративные форматы: марийские куклы-мотанки без иголки и графический мастер-класс «Изонить — священные орнаменты на бумаге».
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="text-xs text-[#6B7280] font-medium hidden sm:inline">
              Листайте карточки:
            </span>
            <button
              type="button"
              onClick={() => handleScroll('left')}
              className="w-11 h-11 rounded-full bg-white border border-[#D5CFC3] flex items-center justify-center text-[#18191E] hover:bg-[#8B1E24] hover:text-white hover:border-[#8B1E24] transition-colors shadow-sm"
              aria-label="Назад"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleScroll('right')}
              className="w-11 h-11 rounded-full bg-white border border-[#D5CFC3] flex items-center justify-center text-[#18191E] hover:bg-[#8B1E24] hover:text-white hover:border-[#8B1E24] transition-colors shadow-sm"
              aria-label="Вперед"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar text-left">
          <div className="flex items-center gap-1.5 text-xs text-[#5C6170] pr-2 shrink-0 font-medium">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#8B1E24]" />
            <span>Категория:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all shrink-0 border ${
                selectedCategory === cat
                  ? 'bg-[#8B1E24] text-white border-[#8B1E24] shadow-sm'
                  : 'bg-white text-[#4B5162] border-[#DED7CA] hover:border-[#8B1E24]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Horizontal Interactive Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 scroll-smooth no-scrollbar snap-x snap-mandatory text-left"
        >
          {filteredWorkshops.map((workshop: Workshop, index: number) => (
            <div
              key={workshop.id}
              className="w-[310px] sm:w-[350px] shrink-0 bg-white rounded-xl border border-[#DDD6C8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden snap-start group"
            >
              <div>
                {/* Photo */}
                <div className="relative h-48 overflow-hidden bg-neutral-200">
                  <img
                    src={assetUrl(workshop.image)}
                    alt={workshop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    onClick={() => onOpenPhotoModal?.(workshop.image, workshop.name)}
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#18191E]/80 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                    {index + 1}. {workshop.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-[#FAF8F5]/90 text-[#8B1E24] text-[10px] font-bold px-2 py-0.5 rounded border border-[#8B1E24]/20">
                    {workshop.tag}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenPhotoModal?.(workshop.image, workshop.name)}
                    className="absolute bottom-2 right-2 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Увеличить фото"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold font-serif text-[#18191E] mb-2 group-hover:text-[#8B1E24] transition-colors">
                    {workshop.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#555B6D] leading-relaxed mb-5 min-h-[58px]">
                    {workshop.description}
                  </p>

                  <div className="space-y-2 py-3 border-t border-b border-[#F0EBE1] text-xs text-[#374151]">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[#6B7280]">
                        <Users className="w-3.5 h-3.5 text-[#8B1E24]" />
                        <span>Участники:</span>
                      </span>
                      <span className="font-semibold text-[#18191E]">{workshop.participants}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-[#6B7280]">
                        <Clock className="w-3.5 h-3.5 text-[#8B1E24]" />
                        <span>Длительность:</span>
                      </span>
                      <span className="font-semibold text-[#18191E]">{workshop.duration}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => onOpenConsultation(`Мастер-класс: ${workshop.name}`)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#FAF8F5] hover:bg-[#8B1E24] text-[#18191E] hover:text-white border border-[#DED7CA] hover:border-[#8B1E24] text-xs font-semibold tracking-wide transition-all shadow-sm"
                >
                  Запросить программу
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing and Technical Rider Block */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch text-left">
          
          {/* Pricing Box */}
          <div className="lg:col-span-8 bg-[#18191E] text-white rounded-2xl p-6 sm:p-8 border border-white/10 shadow-lg flex flex-col justify-between relative overflow-hidden">
            <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 w-60 h-60 bg-[#8B1E24]/20 rounded-full blur-3xl pointer-events-none" />
            
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#C59438] font-bold mb-3">
                <Sparkles className="w-4 h-4" />
                <span>Прозрачное ценообразование</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-6">
                Стоимость выездных мастер-классов
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-xs text-[#9CA3AF] mb-1">Базовый мастер-класс</div>
                  <div className="text-2xl sm:text-3xl font-bold text-white font-serif text-amber-200">
                    {WORKSHOP_PRICING.generalRate}
                  </div>
                  <div className="text-xs text-[#D1D5DB] mt-1">
                    {WORKSHOP_PRICING.generalScope}
                  </div>
                  <div className="text-[11px] text-[#9CA3AF] mt-1">
                    Продолжительность: {WORKSHOP_PRICING.duration}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-xs text-[#9CA3AF] mb-1">Гончарная студия</div>
                  <div className="text-2xl sm:text-3xl font-bold text-white font-serif text-amber-200">
                    {WORKSHOP_PRICING.potteryRate}
                  </div>
                  <div className="text-xs text-[#D1D5DB] mt-1">
                    {WORKSHOP_PRICING.potteryScope}
                  </div>
                  <div className="text-[11px] text-[#9CA3AF] mt-1">
                    Продолжительность: {WORKSHOP_PRICING.duration}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-[#9CA3AF]">
                Все расходные материалы, инструменты, фартуки и упаковка изделий включены в стоимость
              </span>
              <button
                type="button"
                onClick={() => onOpenConsultation('Расчет стоимости мастер-классов')}
                className="bg-[#8B1E24] hover:bg-[#A3242B] text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors shrink-0"
              >
                Рассчитать для компании
              </button>
            </div>
          </div>

          {/* Technical Rider Requirements */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-6 sm:p-8 border border-[#DDD6C8] shadow-sm flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase font-bold tracking-wider text-[#8B1E24] mb-2">
                Условия площадки
              </div>
              <h4 className="text-xl font-serif font-bold text-[#18191E] mb-4">
                Минимальный райдер
              </h4>
              <p className="text-xs text-[#555B6D] mb-6 leading-relaxed">
                Мы привозим весь профильный реквизит, материалы, скатерти и инструменты. От площадки требуется только базовая мебель:
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-[#EBE4D8]">
                  <CheckSquare className="w-5 h-5 text-[#8B1E24] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#18191E]">Столы для работы</div>
                    <div className="text-xs text-[#6B7280]">{WORKSHOP_PRICING.techRider.tables}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF8F5] border border-[#EBE4D8]">
                  <CheckSquare className="w-5 h-5 text-[#8B1E24] shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-[#18191E]">Места для участников</div>
                    <div className="text-xs text-[#6B7280]">{WORKSHOP_PRICING.techRider.chairs}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F0EBE1] text-xs text-[#6B7280]">
              Возможен выезд на открытые площадки, парки, шатры и загородные отели.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
