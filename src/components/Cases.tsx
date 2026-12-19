import React, { useState } from 'react';
import { CASES_STATS, CASES } from '../data';
import { assetUrl } from '../lib/asset';
import { Building2, ArrowRight, Sparkles, MapPin, Eye, ExternalLink } from 'lucide-react';

interface CasesProps {
  onOpenConsultation: (subject?: string) => void;
  onOpenPhotoModal?: (photoUrl: string, title: string) => void;
}

export const Cases: React.FC<CasesProps> = ({ onOpenConsultation, onOpenPhotoModal }) => {
  const [activeCaseId, setActiveCaseId] = useState<string>(CASES[0].id);

  const activeCase = CASES.find((c) => c.id === activeCaseId) || CASES[0];

  return (
    <section id="cases" className="py-20 md:py-28 bg-[#18191E] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#C59438] mb-3 flex items-center gap-2">
            <span className="w-6 h-[2px] bg-[#C59438]" />
            <span>Успешный опыт и масштаб</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15] mb-4">
            Проект уже работает
          </h2>

          <p className="text-base text-[#9CA3AF] leading-relaxed">
            Реальные площадки, масштабная аудитория и проверенный опыт проведения программ — от закрытых корпоративных клубов до многотысячных городских фестивалей.
          </p>
        </div>

        {/* Stats Grid - 6 verified metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16 text-left">
          <div className="p-5 rounded-xl bg-[#22242D] border border-white/10 hover:border-[#C59438]/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 mb-1">
              &gt;250 семей
            </div>
            <div className="text-xs text-[#9CA3AF]">
              {CASES_STATS.familiesDesc}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#22242D] border border-white/10 hover:border-[#C59438]/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 mb-1">
              76
            </div>
            <div className="text-xs text-[#9CA3AF]">
              {CASES_STATS.mariMeetingsDesc}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#22242D] border border-white/10 hover:border-[#C59438]/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 mb-1">
              10
            </div>
            <div className="text-xs text-[#9CA3AF]">
              {CASES_STATS.musicEveningsDesc}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#22242D] border border-white/10 hover:border-[#C59438]/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 mb-1">
              21
            </div>
            <div className="text-xs text-[#9CA3AF]">
              {CASES_STATS.performancesDesc}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#22242D] border border-white/10 hover:border-[#C59438]/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 mb-1">
              &gt;350
            </div>
            <div className="text-xs text-[#9CA3AF]">
              {CASES_STATS.videosDesc}
            </div>
          </div>

          <div className="p-5 rounded-xl bg-[#22242D] border border-white/10 hover:border-[#C59438]/40 transition-colors">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-200 mb-1">
              &gt;30
            </div>
            <div className="text-xs text-[#9CA3AF]">
              {CASES_STATS.workshopsCountDesc}
            </div>
          </div>
        </div>

        {/* Case Selection Tabs */}
        <div className="flex flex-wrap gap-3 mb-8 text-left">
          {CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveCaseId(c.id)}
              className={`px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
                activeCaseId === c.id
                  ? 'bg-[#8B1E24] text-white border-[#8B1E24] shadow-lg shadow-red-950/40'
                  : 'bg-white/5 text-[#D1D5DB] border-white/10 hover:bg-white/10 hover:text-white'
              }`}
            >
              {c.badge}: {c.partner}
            </button>
          ))}
        </div>

        {/* Featured Case Card */}
        <div className="bg-[#1C1D24] border border-white/15 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch text-left">
          <div className="lg:col-span-5 relative h-72 lg:h-auto min-h-[300px] bg-neutral-900 group">
            <img
              src={assetUrl(activeCase.image)}
              alt={activeCase.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 cursor-pointer"
              onClick={() => onOpenPhotoModal?.(activeCase.image, activeCase.title)}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#1C1D24] via-transparent to-transparent" />
            
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-[#C59438] border border-[#C59438]/30">
              {activeCase.badge}
            </div>

            <button
              type="button"
              onClick={() => onOpenPhotoModal?.(activeCase.image, activeCase.title)}
              className="absolute bottom-4 left-4 bg-black/70 hover:bg-black/90 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm flex items-center gap-1.5 transition-colors"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Посмотреть фото</span>
            </button>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#C59438] font-semibold tracking-wider uppercase">
                <Building2 className="w-4 h-4" />
                <span>{activeCase.partner}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                {activeCase.title}
              </h3>

              <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                {activeCase.description}
              </p>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#C59438] shrink-0" />
                  <div className="text-xs sm:text-sm text-white">
                    <span className="text-[#9CA3AF] block text-xs">Формат реализации:</span>
                    <span className="font-semibold">{activeCase.stats}</span>
                  </div>
                </div>
                {activeCase.projectUrl && (
                  <a
                    href={activeCase.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#8B1E24] hover:bg-[#A3252C] text-white text-xs font-semibold transition-colors shrink-0 shadow-sm"
                  >
                    <span>Открыть 3D-сайт проекта</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-[#9CA3AF]">
                Готовы разработать индивидуальную концепцию под задачи вашего бренда
              </span>
              <button
                type="button"
                onClick={() => onOpenConsultation(`Кейс: ${activeCase.title}`)}
                className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#C59438] hover:text-amber-200 transition-colors uppercase tracking-wider group"
              >
                <span>Обсудить похожий формат</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
