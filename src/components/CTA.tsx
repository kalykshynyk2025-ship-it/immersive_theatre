import React from 'react';
import { CONTACTS } from '../data';
import { Phone, Mail, ArrowRight, Sparkles } from 'lucide-react';

interface CTAProps {
  onOpenConsultation: (subject?: string) => void;
}

export const CTA: React.FC<CTAProps> = ({ onOpenConsultation }) => {
  return (
    <section className="py-24 md:py-32 bg-[#121316] text-white relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#8B2626]/30 rounded-full blur-[140px]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#C5A059]/30 text-amber-200 text-xs font-medium tracking-wide mb-6">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Сотрудничество с крупным бизнесом</span>
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold text-white tracking-tight leading-[1.12] mb-6 max-w-4xl mx-auto">
          Давайте создадим событие, <br />
          <span className="italic font-normal text-amber-200">
            которое люди будут вспоминать
          </span>
        </h2>

        <p className="text-base sm:text-lg text-[#D1D5DB] max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
          Расскажите о вашей компании, аудитории и задаче — предложим подходящий культурный формат.
        </p>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            type="button"
            onClick={() => onOpenConsultation('Финальный CTA: Обсудить сотрудничество')}
            className="w-full sm:w-auto bg-[#8B2626] hover:bg-[#A32E2E] text-white text-base font-semibold px-9 py-4 rounded shadow-2xl shadow-red-950/60 border border-red-400/30 transition-all hover:scale-105 active:scale-100 flex items-center justify-center gap-3 group"
          >
            <span>Обсудить сотрудничество</span>
            <ArrowRight className="w-5 h-5 text-amber-200 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Direct Contacts Grid */}
        <div className="pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto text-left">
          <a
            href={`tel:${CONTACTS.phoneClean}`}
            className="p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded bg-[#8B2626]/40 border border-red-500/30 flex items-center justify-center text-[#C5A059] group-hover:scale-105 transition-transform">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-[#9CA3AF] uppercase tracking-wider font-medium">
                Прямой телефон
              </div>
              <div className="text-sm sm:text-base font-bold text-white font-sans">
                {CONTACTS.phone}
              </div>
            </div>
          </a>

          <a
            href={`mailto:${CONTACTS.email}`}
            className="p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center gap-3.5 group"
          >
            <div className="w-10 h-10 rounded bg-[#8B2626]/40 border border-red-500/30 flex items-center justify-center text-[#C5A059] group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-[#9CA3AF] uppercase tracking-wider font-medium">
                Электронная почта
              </div>
              <div className="text-sm sm:text-base font-bold text-white font-sans truncate max-w-[200px]">
                {CONTACTS.email}
              </div>
            </div>
          </a>
        </div>

      </div>
    </section>
  );
};
