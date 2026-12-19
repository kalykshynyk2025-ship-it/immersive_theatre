import React from 'react';
import { FORMATS } from '../data';
import { assetUrl } from '../lib/asset';
import { ArrowRight } from 'lucide-react';

interface FormatsProps {
  onOpenConsultation: (subject?: string) => void;
}

export const Formats: React.FC<FormatsProps> = ({ onOpenConsultation }) => {
  const handleCardAction = (format: typeof FORMATS[0]) => {
    if (format.targetAnchor.startsWith('#')) {
      const el = document.querySelector(format.targetAnchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onOpenConsultation(`Формат сотрудничества: ${format.title}`);
  };

  return (
    <section id="formats" className="py-20 md:py-28 bg-[#16171C] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-left">
          <div>
            <div className="text-xs uppercase font-bold tracking-widest text-[#C5A059] mb-3 flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#C5A059]" />
              <span>Форматы сотрудничества</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Шесть направлений для ваших <br />
              <span className="italic font-normal text-amber-200/90">
                корпоративных задач
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#9CA3AF] max-w-md">
            Каждый формат может быть реализован как отдельное яркое событие или интегрирован в масштабную программу конференции, фестиваля или корпоратива.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FORMATS.map((item) => (
            <div
              key={item.id}
              className="bg-[#1F2027] rounded-lg overflow-hidden border border-white/10 hover:border-[#C5A059]/40 shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col group text-left"
            >
              {/* Image Container with tag */}
              <div className="relative h-56 overflow-hidden bg-neutral-900">
                <img
                  src={assetUrl(item.image)}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2027] via-transparent to-black/30" />
                
                {item.subtitle && (
                  <span className="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded bg-[#121316]/80 backdrop-blur-sm text-amber-200 border border-white/10">
                    {item.subtitle}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-serif text-white mb-3 group-hover:text-amber-200 transition-colors uppercase tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#D1D5DB] leading-relaxed mb-6 font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => handleCardAction(item)}
                    className="w-full py-3 px-4 rounded bg-white/5 hover:bg-[#8B2626] border border-white/10 hover:border-red-500/30 text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>{item.actionText}</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A059] group-hover/btn:text-white transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
