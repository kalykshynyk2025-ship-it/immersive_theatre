import React from 'react';
import { TARGET_AUDIENCES } from '../data';
import {
  Building2,
  HeartHandshake,
  Briefcase,
  MapPin,
  Landmark,
  Palette,
  Trees,
  GraduationCap,
  ShoppingBag,
  Hotel,
  UtensilsCrossed,
  LayoutGrid,
} from 'lucide-react';

export const Audience: React.FC = () => {
  const iconMap: Record<string, React.ReactNode> = {
    Building2: <Building2 className="w-5 h-5 text-[#8B2626]" />,
    HeartHandshake: <HeartHandshake className="w-5 h-5 text-[#C85A32]" />,
    Briefcase: <Briefcase className="w-5 h-5 text-[#C5A059]" />,
    MapPin: <MapPin className="w-5 h-5 text-[#8B2626]" />,
    Landmark: <Landmark className="w-5 h-5 text-[#2D5A43]" />,
    Palette: <Palette className="w-5 h-5 text-[#C85A32]" />,
    Trees: <Trees className="w-5 h-5 text-[#2D5A43]" />,
    GraduationCap: <GraduationCap className="w-5 h-5 text-[#8B2626]" />,
    ShoppingBag: <ShoppingBag className="w-5 h-5 text-[#C5A059]" />,
    Hotel: <Hotel className="w-5 h-5 text-[#C85A32]" />,
    UtensilsCrossed: <UtensilsCrossed className="w-5 h-5 text-[#8B2626]" />,
    LayoutGrid: <LayoutGrid className="w-5 h-5 text-[#2D5A43]" />,
  };

  return (
    <section className="py-20 md:py-28 bg-[#FAF8F5] relative border-b border-[#E8E4DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#8B2626] mb-3 flex items-center gap-2">
            <span className="w-6 h-[2px] bg-[#8B2626]" />
            <span>Сегменты и площадки</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#18191E] tracking-tight leading-[1.15] mb-4">
            Мы работаем там, где людям <br />
            <span className="italic font-normal text-[#8B2626]">
              нужен новый опыт
            </span>
          </h2>

          <p className="text-base text-[#555B6D] leading-relaxed">
            Мобильная инфраструктура театра легко адаптируется под любые корпоративные и публичные пространства.
          </p>
        </div>

        {/* 12 Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 text-left">
          {TARGET_AUDIENCES.map((audience, index) => (
            <div
              key={index}
              className="p-5 rounded-lg bg-white border border-[#DDD6C8] hover:border-[#8B2626]/60 shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded bg-[#FAF6F0] border border-[#ECE5D8] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                {iconMap[audience.icon] || <Building2 className="w-5 h-5 text-[#8B2626]" />}
              </div>

              <span className="text-sm font-bold text-[#18191E] font-sans group-hover:text-[#8B2626] transition-colors leading-snug">
                {audience.title}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
