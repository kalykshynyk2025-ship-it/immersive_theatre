import React from 'react';
import { Phone, ArrowUpRight } from 'lucide-react';
import { CONTACTS } from '../data';

interface MobileStickyCTAProps {
  onOpenConsultation: (subject?: string) => void;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({ onOpenConsultation }) => {
  return (
    <div
      id="mobile-sticky-cta-bar"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-[#121316]/95 backdrop-blur-md border-t border-white/10 shadow-2xl flex items-center gap-2.5"
    >
      <a
        href={`tel:${CONTACTS.phoneClean}`}
        className="w-12 h-12 rounded bg-white/10 border border-white/15 flex items-center justify-center text-[#C5A059] shrink-0 active:scale-95 transition-transform"
        aria-label="Позвонить руководителю"
      >
        <Phone className="w-5 h-5" />
      </a>

      <button
        type="button"
        onClick={() => onOpenConsultation('Мобильная плашка: Обсудить сотрудничество')}
        className="flex-1 bg-[#8B2626] active:bg-[#A32E2E] text-white py-3.5 px-4 rounded font-semibold text-sm shadow-md flex items-center justify-center gap-2"
      >
        <span>Обсудить сотрудничество</span>
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </div>
  );
};
