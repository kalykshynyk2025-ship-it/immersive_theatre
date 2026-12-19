import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { CONTACTS } from '../data';

interface HeaderProps {
  onOpenConsultation: (subject?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Форматы', href: '#formats' },
    { label: 'Спектакль', href: '#performance' },
    { label: 'Марийская кухня', href: '#culinary' },
    { label: 'Ремёсла', href: '#workshops' },
    { label: 'Игры', href: '#games' },
    { label: 'Галерея', href: '#gallery' },
    { label: 'Кейсы', href: '#cases' },
    { label: 'Контакты', href: '#contacts' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#121316]/95 backdrop-blur-md shadow-lg border-b border-[#2A2C33] py-3'
          : 'bg-[#121316]/80 backdrop-blur-sm border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo / Brand */}
        <a href="#" className="flex items-center gap-3 group text-left">
          <div className="w-10 h-10 rounded-xl bg-[#8B1E24] border border-[#C59438]/40 flex items-center justify-center text-white font-bold text-lg shadow-sm transition-transform group-hover:scale-105">
            <span className="font-serif italic text-amber-200">КШ</span>
          </div>
          <div>
            <div className="text-white text-sm font-bold tracking-tight uppercase flex items-center gap-1.5 font-sans">
              <span>Калык шынык</span>
              <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-white/10 text-amber-300 font-medium tracking-normal">
                B2B
              </span>
            </div>
            <div className="text-[#9CA3AF] text-[11px] tracking-wide truncate max-w-[210px] sm:max-w-none">
              Иммерсивный театр народов России
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#D1D5DB]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#C59438] hover:after:w-full after:transition-all text-xs lg:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA Area */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={`tel:${CONTACTS.phoneClean}`}
            className="flex items-center gap-1.5 text-xs text-[#E5E7EB] hover:text-[#C59438] transition-colors py-2 px-3 rounded-xl border border-white/10 hover:border-white/20 bg-white/5"
            title="Позвонить напрямую"
          >
            <Phone className="w-3.5 h-3.5 text-[#C59438]" />
            <span className="font-medium tracking-tight">{CONTACTS.phone}</span>
          </a>

          <button
            id="header-cta-button"
            type="button"
            onClick={() => onOpenConsultation('Общий запрос на сотрудничество')}
            className="bg-[#8B1E24] hover:bg-[#A3242B] text-white text-xs md:text-sm font-semibold px-4 md:px-5 py-2.5 rounded-xl transition-all shadow-md hover:shadow-red-950/50 flex items-center gap-2 border border-red-400/20 active:translate-y-0.5"
          >
            <span>Обсудить проект</span>
            <ArrowUpRight className="w-4 h-4 opacity-80" />
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2 rounded-lg focus:outline-none hover:bg-white/10"
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#18191E] border-b border-white/10 px-4 pt-4 pb-6 space-y-3 text-left">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-[#C59438] text-sm py-2 px-2 rounded-lg hover:bg-white/5 font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a
              href={`tel:${CONTACTS.phoneClean}`}
              className="flex items-center justify-center gap-2 text-sm text-[#E5E7EB] py-2.5 px-4 rounded-xl bg-white/5 border border-white/10"
            >
              <Phone className="w-4 h-4 text-[#C59438]" />
              <span>{CONTACTS.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation('Мобильное меню: Запрос на сотрудничество');
              }}
              className="w-full bg-[#8B1E24] text-white py-3 rounded-xl text-sm font-semibold shadow-md text-center"
            >
              Обсудить сотрудничество
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
