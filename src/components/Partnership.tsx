import React from 'react';
import { PARTNERSHIP_OPTIONS } from '../data';
import { PartnershipOption } from '../types';
import { ArrowRight, Handshake } from 'lucide-react';

interface PartnershipProps {
  onOpenConsultation: (subject?: string) => void;
}

export const Partnership: React.FC<PartnershipProps> = ({ onOpenConsultation }) => {
  return (
    <section id="partnership" className="py-20 md:py-28 bg-[#18191E] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#C5A059] mb-3 flex items-center gap-2">
            <Handshake className="w-4 h-4" />
            <span>Стратегическое партнёрство</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15] mb-4">
            Как мы можем <br />
            <span className="italic font-normal text-amber-200">
              сотрудничать
            </span>
          </h2>

          <p className="text-base text-[#9CA3AF] leading-relaxed">
            Гибкие модели взаимодействия под любой бюджет, формат и масштаб корпоративных задач.
          </p>
        </div>

        {/* 6 Variants Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {PARTNERSHIP_OPTIONS.map((item: PartnershipOption) => (
            <div
              key={item.id}
              className="bg-[#21232B] rounded-lg p-7 border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-white/10 text-amber-300">
                    Вариант {item.number}
                  </span>
                  <span className="text-[11px] text-[#9CA3AF] font-mono">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold font-serif text-white mb-3 group-hover:text-amber-200 transition-colors uppercase tracking-wide leading-snug">
                  {item.title}
                </h3>

                <p className="text-sm text-[#D1D5DB] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => onOpenConsultation(`Сотрудничество: ${item.title}`)}
                  className="w-full py-2.5 px-4 rounded bg-white/5 hover:bg-[#8B2626] border border-white/10 hover:border-red-500/30 text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>Выбрать этот вариант</span>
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
