import React from 'react';
import { AWARDS } from '../data';
import { Award, Medal, Landmark, Sparkles } from 'lucide-react';

export const Awards: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-[#F7F4EC] relative border-b border-[#E3DDCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#8B2626] mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#8B2626]" />
            <span>Признание</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#18191E] tracking-tight leading-[1.15] mb-4">
            Профессиональные премии <br />
            <span className="italic font-normal text-[#8B2626]">
              и официальный статус
            </span>
          </h2>

          <p className="text-base text-[#5C6170] leading-relaxed">
            Подтверждённые победы в федеральных премиях в сферах бизнеса, социального лидерства и сохранения культурного наследия.
          </p>
        </div>

        {/* Awards Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {AWARDS.map((award) => (
            <div
              key={award.id}
              className="bg-white p-6 sm:p-7 rounded-lg border border-[#DDD5C5] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded bg-[#FAF6EE] border border-[#E9E0D0] flex items-center justify-center text-[#8B2626]">
                    {award.type === 'award' ? (
                      <Medal className="w-5 h-5 text-[#8B2626]" />
                    ) : (
                      <Landmark className="w-5 h-5 text-[#C5A059]" />
                    )}
                  </div>
                  
                  {award.place && (
                    <span className="text-xs font-bold px-3 py-1 rounded bg-[#18191E] text-amber-200">
                      {award.place}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold font-serif text-[#18191E] mb-2 leading-snug">
                  {award.title}
                </h3>

                {award.nomination && (
                  <div className="text-xs text-[#8B2626] font-semibold mb-1">
                    {award.nomination}
                  </div>
                )}

                {award.category && (
                  <div className="text-xs text-[#6B7280]">
                    {award.category}
                  </div>
                )}
              </div>

              {award.year && (
                <div className="mt-4 pt-3 border-t border-[#F2ECE0] flex items-center justify-between text-[11px] text-[#9CA3AF]">
                  <span>Статус подтвержден</span>
                  <span className="font-semibold text-[#18191E]">{award.year}</span>
                </div>
              )}
            </div>
          ))}

          {/* Trust callout card */}
          <div className="bg-gradient-to-br from-[#18191E] to-[#252833] text-white p-6 sm:p-7 rounded-lg border border-white/10 shadow-sm flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-wider text-amber-300 font-bold mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Гарантия стандартов</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-white mb-2">
                Федеральный уровень организации
              </h3>
              <p className="text-xs text-[#D1D5DB] leading-relaxed">
                Опыт выступлений на главных форумах страны и фестивалях с аудиторией в десятки тысяч человек.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 text-[11px] text-amber-200/80">
              Комплект договоров, безналичный расчет, официальная отчетность
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
