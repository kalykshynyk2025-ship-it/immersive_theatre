import React from 'react';
import { COMMUNITY_CLUBS } from '../data';
import { assetUrl } from '../lib/asset';
import { Network, Sparkles, ArrowRight } from 'lucide-react';

interface CommunityClubsProps {
  onOpenConsultation: (subject?: string) => void;
}

export const CommunityClubs: React.FC<CommunityClubsProps> = ({ onOpenConsultation }) => {
  return (
    <section id="clubs" className="py-20 md:py-28 bg-[#FAF8F5] relative border-b border-[#E8E4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#8B2626] mb-3 flex items-center gap-2">
            <Network className="w-4 h-4" />
            <span>Клубы-комьюнити</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#18191E] tracking-tight leading-[1.15] mb-4">
            Создайте сообщество <br />
            <span className="italic font-normal text-[#8B2626]">
              внутри компании
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#555B6D] leading-relaxed">
            Не разовое мероприятие, а регулярный живой формат, который сотрудники будут ждать снова.
          </p>
        </div>

        {/* 3 Directions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {COMMUNITY_CLUBS.map((club) => (
            <div
              key={club.id}
              className="bg-white rounded-lg overflow-hidden border border-[#DDD6C8] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left group"
            >
              <div>
                {/* Visual */}
                <div className="relative h-56 overflow-hidden bg-neutral-900">
                  <img
                    src={assetUrl(club.image)}
                    alt={club.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  
                  <div className="absolute top-3 left-3 bg-[#8B2626] text-white text-[11px] font-bold px-2.5 py-1 rounded shadow-sm">
                    {club.tag}
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 sm:p-7">
                  <div className="text-xs font-semibold text-[#8B2626] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>{club.format}</span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-[#18191E] mb-3 group-hover:text-[#8B2626] transition-colors leading-snug">
                    {club.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5C6170] leading-relaxed">
                    {club.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 sm:p-7 pt-0">
                <button
                  type="button"
                  onClick={() => onOpenConsultation(`Клуб-комьюнити: ${club.title}`)}
                  className="w-full py-3 px-4 rounded bg-[#18191E] hover:bg-[#8B2626] text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 group/btn shadow-sm"
                >
                  <span>Обсудить запуск</span>
                  <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover/btn:text-white transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
