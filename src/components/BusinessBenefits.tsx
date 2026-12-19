import React from 'react';
import { BUSINESS_BENEFITS } from '../data';
import { Sparkles, Users2, Compass, HeartHandshake } from 'lucide-react';

export const BusinessBenefits: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Sparkles: <Sparkles className="w-6 h-6 text-[#C85A32]" />,
    Users2: <Users2 className="w-6 h-6 text-[#8B2626]" />,
    Compass: <Compass className="w-6 h-6 text-[#2D5A43]" />,
    HeartHandshake: <HeartHandshake className="w-6 h-6 text-[#C5A059]" />,
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-[#FAF8F5] relative border-b border-[#E8E4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#8B2626] mb-3 flex items-center gap-2">
            <span className="w-6 h-[2px] bg-[#8B2626]" />
            <span>Что мы создаём для бизнеса</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#18191E] tracking-tight leading-[1.15] mb-5">
            Не просто мероприятие. <br />
            <span className="text-[#8B2626] italic font-normal">
              Опыт, который объединяет людей.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#4B5162] leading-relaxed">
            Мы превращаем культурные традиции народов России в современные интерактивные форматы, в которых участники не просто смотрят, а действуют сами.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BUSINESS_BENEFITS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-md p-7 border border-[#E6E1D8] shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-left flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded bg-[#FAF6F0] flex items-center justify-center border border-[#EFE9DF] group-hover:scale-105 transition-transform">
                    {iconMap[item.icon] || <Sparkles className="w-6 h-6 text-[#8B2626]" />}
                  </div>
                  <span className="text-2xl font-serif text-[#C5A059]/70 font-semibold tracking-wider">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#18191E] mb-3 font-sans">
                  {item.title}
                </h3>

                <p className="text-sm text-[#5C6170] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#F2EDE5] text-xs font-semibold text-[#8B2626] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Ценность для команды</span>
                <span>→</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
