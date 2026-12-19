import React, { useState } from 'react';
import { CULINARY_DISHES, CulinaryDish } from '../data';
import { assetUrl } from '../lib/asset';
import { Utensils, Check, ExternalLink, Sparkles, ChefHat, Clock, Users, ChevronRight, Eye } from 'lucide-react';

interface MariCuisineProps {
  onOpenConsultation: (subject?: string) => void;
  onOpenPhotoModal?: (photoUrl: string, title: string) => void;
}

export const MariCuisine: React.FC<MariCuisineProps> = ({ onOpenConsultation, onOpenPhotoModal }) => {
  const [activeDishId, setActiveDishId] = useState<string>(CULINARY_DISHES[0].id);
  const [activePhotoIdx, setActivePhotoIdx] = useState<number>(0);

  const activeDish: CulinaryDish =
    CULINARY_DISHES.find((d) => d.id === activeDishId) || CULINARY_DISHES[0];

  const handleSelectDish = (id: string) => {
    setActiveDishId(id);
    setActivePhotoIdx(0);
  };

  return (
    <section id="culinary" className="py-20 md:py-28 bg-[#FAF7F2] text-[#18191E] relative overflow-hidden">
      {/* Background ornamentation */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C59438]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8B1E24]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B1E24]/10 border border-[#8B1E24]/20 text-[#8B1E24] text-xs font-semibold tracking-wider uppercase mb-3">
            <Utensils className="w-3.5 h-3.5" />
            <span>Аутентичные вкусы народов России</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#18191E] tracking-tight leading-[1.18]">
            Традиционная марийская кухня <br />
            <span className="italic font-normal text-[#8B1E24]">
              и кулинарные мастер-классы для компаний
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#555865] leading-relaxed">
            Живое знакомство с культурой через рецепты, проверенные веками. Участники своими руками замешивают тесто,
            формируют традиционные начинки и пробуют свежеиспечённые блюда из глиняной и деревянной посуды.
          </p>
        </div>

        {/* Dish Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
          {CULINARY_DISHES.map((dish) => {
            const isSelected = dish.id === activeDish.id;
            return (
              <button
                key={dish.id}
                type="button"
                onClick={() => handleSelectDish(dish.id)}
                className={`relative p-4 sm:p-5 rounded-xl text-left transition-all duration-300 border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white shadow-xl shadow-[#8B1E24]/10 border-[#8B1E24] ring-2 ring-[#8B1E24]/10 -translate-y-1'
                    : 'bg-white/80 hover:bg-white border-[#E5DFD5] hover:border-[#8B1E24]/40 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isSelected
                          ? 'bg-[#8B1E24] text-white'
                          : 'bg-[#FAF7F2] text-[#8B1E24] border border-[#8B1E24]/20'
                      }`}
                    >
                      {dish.nativeName}
                    </span>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#8B1E24] animate-pulse" />
                    )}
                  </div>
                  <h3 className="font-serif font-bold text-base sm:text-lg text-[#18191E] leading-snug">
                    {dish.name}
                  </h3>
                </div>

                <p className="text-xs text-[#6B7280] mt-3 line-clamp-2">
                  {dish.tag}
                </p>

                {/* Micro thumbnail preview */}
                <div className="mt-3 w-full h-16 rounded-lg overflow-hidden border border-[#E5DFD5]">
                  <img
                    src={assetUrl(dish.photos[0])}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Dish Detail Card */}
        <div className="bg-white rounded-2xl border border-[#E5DFD5] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Photo Gallery Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 bg-[#18191E] text-white flex flex-col justify-between">
            <div>
              {/* Main Photo View */}
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-black/40 border border-white/10 group">
                <img
                  src={assetUrl(activeDish.photos[activePhotoIdx])}
                  alt={`${activeDish.name} - фото ${activePhotoIdx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                  onClick={() =>
                    onOpenPhotoModal?.(
                      activeDish.photos[activePhotoIdx],
                      `${activeDish.name} (фото из архива театра)`
                    )
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                  <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#C59438]" />
                    <span>Фото {activePhotoIdx + 1} из {activeDish.photos.length}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenPhotoModal?.(
                        activeDish.photos[activePhotoIdx],
                        `${activeDish.name}`
                      )
                    }
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-3 py-1.5 rounded-full text-white flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Увеличить</span>
                  </button>
                </div>
              </div>

              {/* Thumbnails row */}
              <div className="grid grid-cols-6 gap-2 sm:gap-3 mt-4">
                {activeDish.photos.map((photo, idx) => {
                  const isThumbActive = idx === activePhotoIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        isThumbActive
                          ? 'border-[#C59438] ring-2 ring-[#C59438]/40 scale-105'
                          : 'border-white/20 hover:border-white/60 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={assetUrl(photo)}
                        alt={`Миниатюра ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Album Link */}
            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-[#9CA3AF]">
              <span>Оригинальные фотоматериалы из архива театра</span>
              <a
                href={activeDish.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C59438] hover:text-amber-200 inline-flex items-center gap-1 underline underline-offset-4"
              >
                <span>Открыть альбом на Яндекс Диске</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Details & Corporate Program Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white text-left">
            <div className="space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#8B1E24]/10 text-[#8B1E24] mb-2">
                  {activeDish.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#18191E] leading-tight">
                  {activeDish.name}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                {activeDish.fullDesc}
              </p>

              {/* Composition */}
              <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DFD5]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8B1E24] mb-3 flex items-center gap-2">
                  <ChefHat className="w-4 h-4" />
                  <span>Основные ингредиенты и рецептура</span>
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#374151]">
                  {activeDish.composition.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#8B1E24] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* B2B Masterclass format */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#18191E] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C59438]" />
                  <span>Формат для корпоративного мероприятия</span>
                </h4>
                <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  {activeDish.formatDetails}
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#6B7280]">
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#8B1E24]" />
                    <span>Группы от 15 до 80+ чел.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#8B1E24]" />
                    <span>Длительность: 1.5 – 2 часа</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-6 mt-6 border-t border-[#E5DFD5]">
              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    `Кулинарный мастер-класс: ${activeDish.name}`
                  )
                }
                className="w-full bg-[#8B1E24] hover:bg-[#A3242B] text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-[#8B1E24]/20 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 group"
              >
                <span>Заказать мастер-класс по «{activeDish.nativeName}»</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
