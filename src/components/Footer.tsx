import React from 'react';
import { CONTACTS } from '../data';
import { Phone, Mail, MapPin, ExternalLink, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contacts" className="bg-[#0D0E11] text-[#9CA3AF] pt-16 pb-24 sm:pb-16 border-t border-[#23252E] text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-[#8B2626] border border-[#C5A059]/40 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                <span className="font-serif italic text-amber-200">КШ</span>
              </div>
              <div>
                <div className="text-white text-base font-bold tracking-tight uppercase font-sans">
                  Калык шынык
                </div>
                <div className="text-[#C5A059] text-xs font-serif italic">
                  Народный опыт
                </div>
              </div>
            </div>

            <p className="text-sm text-[#D1D5DB] leading-relaxed max-w-sm">
              Иммерсивный театр народов России. Мобильная культурная платформа для корпоративных мероприятий, HR-программ и внутренних сообществ крупного бизнеса.
            </p>

            <div className="pt-2 text-xs space-y-1.5 text-[#9CA3AF]">
              <div>
                <span className="text-white/60">Руководитель и режиссёр:</span>{' '}
                <strong className="text-white font-medium">{CONTACTS.director}</strong>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="text-white">{CONTACTS.city}</span>
                <span className="text-white/40">• выезд по всей России</span>
              </div>
            </div>
          </div>

          {/* Col 2: Direct Contacts */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-white">
              Контакты для связи
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <div className="text-[11px] text-[#6B7280]">Телефон</div>
                <a
                  href={`tel:${CONTACTS.phoneClean}`}
                  className="text-white hover:text-amber-200 transition-colors font-medium flex items-center gap-2 mt-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{CONTACTS.phone}</span>
                </a>
              </div>

              <div>
                <div className="text-[11px] text-[#6B7280]">Электронная почта</div>
                <a
                  href={`mailto:${CONTACTS.email}`}
                  className="text-white hover:text-amber-200 transition-colors font-medium flex items-center gap-2 mt-0.5 truncate"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{CONTACTS.email}</span>
                </a>
              </div>

              <div className="pt-2">
                <span className="text-[11px] text-[#8B2626] font-semibold uppercase tracking-wider">
                  Прямой диалог с режиссёром проекта
                </span>
              </div>
            </div>
          </div>

          {/* Col 3: Verified Project Ecosystem Links & Web Studio */}
          <div className="lg:col-span-4 space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-white flex items-center justify-between">
              <span>Новые проекты театра</span>
            </div>

            <ul className="space-y-2 text-xs">
              {CONTACTS.projects.map((proj) => (
                <li key={proj.url}>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2 rounded bg-white/5 hover:bg-white/10 text-[#D1D5DB] hover:text-white transition-colors group"
                  >
                    <span className="group-hover:text-amber-200 font-medium transition-colors">
                      {proj.title}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-white transition-colors" />
                  </a>
                </li>
              ))}
            </ul>

            {/* Web Studio Attribution */}
            <div className="pt-2">
              <a
                href={CONTACTS.webStudio.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-lg bg-gradient-to-r from-[#8B1E24]/20 via-[#2A1E24]/30 to-black/40 border border-[#C59438]/30 hover:border-[#C59438] transition-all group"
              >
                <div className="text-[11px] uppercase tracking-wider text-[#C59438] font-bold flex items-center justify-between mb-1">
                  <span>Сайт сделан в веб-студии</span>
                  <ExternalLink className="w-3 h-3 text-[#C59438] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <div className="text-sm font-serif font-bold text-white group-hover:text-amber-200 transition-colors">
                  {CONTACTS.webStudio.name}
                </div>
                <div className="text-[11px] text-[#9CA3AF] mt-0.5">
                  {CONTACTS.webStudio.tagline}
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright, studio credit & scroll-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <div>
            © {new Date().getFullYear()} Иммерсивный театр народов России «Калык шынык». Все права защищены.{' '}
            <span className="hidden sm:inline">•</span>{' '}
            <a
              href={CONTACTS.webStudio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C59438] hover:underline"
            >
              Сайт сделан в веб-студии «Калык шынык»
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-white transition-colors">
              О театре
            </a>
            <a href="#formats" className="hover:text-white transition-colors">
              Форматы
            </a>
            <a href="#lead-form" className="hover:text-white transition-colors">
              Заявка на программу
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded bg-white/5 hover:bg-white/10 text-white transition-colors flex items-center gap-1"
              aria-label="Наверх"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="text-[11px]">Наверх</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
