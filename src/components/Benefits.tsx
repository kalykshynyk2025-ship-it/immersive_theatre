import React from 'react';
import { CORPORATE_BENEFITS } from '../data';
import { Sparkles } from 'lucide-react';

export const Benefits: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#FAF8F5] relative border-b border-[#E8E4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#8B2626] mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#8B2626]" />
            <span>Преимущества для бизнеса</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#18191E] tracking-tight leading-[1.15] mb-4">
            Почему компаниям <br />
            <span className="italic font-normal text-[#8B2626]">
              это действительно интересно
            </span>
          </h2>

          <p className="text-base text-[#555B6D] leading-relaxed">
            Прагматичный и содержательный ответ на запрос HR, маркетинга и руководства о качественном наполнении корпоративных событий.
          </p>
        </div>

        {/* 8 Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {CORPORATE_BENEFITS.map((item) => (
            <div
              key={item.number}
              className="bg-white p-6 sm:p-7 rounded-lg border border-[#DDD6C8] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-bold text-[#8B2626] font-mono tracking-wider mb-3">
                  {item.number}
                </div>

                <h3 className="text-lg font-bold font-serif text-[#18191E] mb-2 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#5C6170] leading-relaxed">
                  {item.text}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F2ECE3] flex items-center gap-1.5 text-[11px] font-semibold text-[#8B2626]">
                <span>✓ Подтверждённая ценность</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
