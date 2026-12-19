import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, ShieldCheck, Users, Utensils, Drama, Hammer } from 'lucide-react';
import { assetUrl } from '../lib/asset';

interface HeroProps {
  onOpenConsultation: (subject?: string) => void;
  onOpenPhotoModal?: (photoUrl: string, title: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConsultation, onOpenPhotoModal }) => {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 bg-[#131418] text-white overflow-hidden"
    >
      {/* Subtle atmospheric ambient glow and graphic ethnic pattern grid */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-[#8B1E24]/30 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-[#C59438]/15 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: B2B Value Proposition */}
          <div className="lg:col-span-7 space-y-7 text-left">
            {/* Visual Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#C59438]/30 text-amber-200 text-xs sm:text-sm font-medium tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#C59438] animate-pulse" />
              <span>Москва • мобильные форматы • корпоративные мероприятия</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white tracking-tight leading-[1.12]">
              Живой культурный опыт <br />
              <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FAF7F2] via-[#E8D9C0] to-[#C59438]">
                для вашей компании
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#D1D5DB] leading-relaxed max-w-2xl font-sans font-normal">
              Иммерсивный театр народов России “Калык шынык” создаёт интерактивные события для сотрудников, клиентов и гостей:
              спектакли, национальная кухня (кравец, коман мелна, ӱяча), ремёсла (вышивка, куклы без иголки) и традиционные игры.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-primary-cta"
                type="button"
                onClick={() => onOpenConsultation('Главный экран: Обсудить сотрудничество')}
                className="bg-[#8B1E24] hover:bg-[#A3242B] text-white text-base font-semibold px-8 py-4 rounded-xl shadow-xl shadow-red-950/40 border border-red-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 group"
              >
                <span>Обсудить сотрудничество</span>
                <ArrowRight className="w-5 h-5 text-amber-200 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                id="hero-secondary-cta"
                href="#formats"
                className="bg-white/10 hover:bg-white/15 text-white hover:text-amber-200 text-base font-medium px-7 py-4 rounded-xl border border-white/15 transition-all text-center flex items-center justify-center gap-2"
              >
                <span>Посмотреть форматы</span>
              </a>
            </div>

            {/* Micro B2B credibility indicators */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#9CA3AF]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C59438] shrink-0" />
                <span>Выезд со всем реквизитом</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#C59438] shrink-0" />
                <span>От 20 до 500+ участников</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#C59438] shrink-0" />
                <span>Победители премий B2B & ESG</span>
              </div>
            </div>
          </div>

          {/* Right Column: Authentic photography from theater archives */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative accent border frame */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#8B1E24]/50 via-[#C59438]/30 to-transparent blur-sm" />
              
              <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#1A1B20]">
                <img
                  src={assetUrl('/photos/gazeta_theatre/gazeta_theatre_1.jpg')}
                  alt="Труппа иммерсивного театра Калык шынык в подлинных национальных костюмах"
                  className="w-full h-[420px] sm:h-[480px] object-cover hover:scale-105 transition-transform duration-700 cursor-pointer"
                  onClick={() =>
                    onOpenPhotoModal?.(
                      '/photos/gazeta_theatre/gazeta_theatre_1.jpg',
                      'Труппа иммерсивного театра «Калык шынык»'
                    )
                  }
                  loading="eager"
                />
                
                {/* Gradient vignette on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-black/20 pointer-events-none" />

                {/* Floating caption card */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#121316]/90 backdrop-blur-md border border-white/10 text-left">
                  <div className="flex items-center justify-between text-xs text-[#C59438] mb-1 font-semibold uppercase tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Живой архив
                    </span>
                    <span className="text-white/80">Калык шынык</span>
                  </div>
                  <p className="text-xs text-[#E5E7EB] font-medium leading-snug">
                    Подлинные традиционные костюмы, серебряные обереги, старинные инструменты и живая энергия соучастия.
                  </p>
                </div>
              </div>

              {/* Floating Quick Badges */}
              <div className="hidden sm:block absolute -top-4 -left-6 bg-[#21232B]/95 backdrop-blur-md border border-[#C59438]/40 p-3 rounded-xl shadow-xl text-left">
                <div className="text-[11px] text-[#D1D5DB] uppercase tracking-wider font-semibold">
                  Театр • Кухня • Ремёсла
                </div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span className="text-amber-400">★</span> 21+ иммерсивный спектакль
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Quick direction anchor bar with real photo miniatures */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-left">
          <a
            href="#performance"
            className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:border-[#8B1E24]/50"
          >
            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/20">
              <img
                src={assetUrl('/photos/yalise_keche/yalise_keche_1.jpg')}
                alt="Спектакль"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
              />
            </div>
            <div>
              <span className="text-xs text-[#C59438] font-semibold flex items-center gap-1">
                <Drama className="w-3 h-3" />
                Спектакли
              </span>
              <p className="text-xs font-medium text-white truncate group-hover:text-amber-200">
                «Ялысе кече»
              </p>
            </div>
          </a>

          <a
            href="#culinary"
            className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:border-[#8B1E24]/50"
          >
            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/20">
              <img
                src={assetUrl('/photos/kravec/kravec_1.jpg')}
                alt="Кулинария"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
              />
            </div>
            <div>
              <span className="text-xs text-[#C59438] font-semibold flex items-center gap-1">
                <Utensils className="w-3 h-3" />
                Кулинария
              </span>
              <p className="text-xs font-medium text-white truncate group-hover:text-amber-200">
                Кравец, Коман мелна
              </p>
            </div>
          </a>

          <a
            href="#workshops"
            className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:border-[#8B1E24]/50"
          >
            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/20">
              <img
                src={assetUrl('/photos/kukly/kukly_1.jpg')}
                alt="Ремёсла"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
              />
            </div>
            <div>
              <span className="text-xs text-[#C59438] font-semibold flex items-center gap-1">
                <Hammer className="w-3 h-3" />
                Ремёсла
              </span>
              <p className="text-xs font-medium text-white truncate group-hover:text-amber-200">
                Вышивка, Куклы
              </p>
            </div>
          </a>

          <a
            href="#gallery"
            className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:border-[#8B1E24]/50"
          >
            <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/20">
              <img
                src={assetUrl('/photos/events_luzhniki_vdnh/events_luzhniki_vdnh_1.jpg')}
                alt="События"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform"
              />
            </div>
            <div>
              <span className="text-xs text-[#C59438] font-semibold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                События
              </span>
              <p className="text-xs font-medium text-white truncate group-hover:text-amber-200">
                Лужники, ВДНХ
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
