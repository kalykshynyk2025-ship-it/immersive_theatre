import React from 'react';
import { WORK_STEPS } from '../data';
import { WorkStep } from '../types';
import { CheckCircle2, ArrowRight } from 'lucide-react';

interface CorporateFormatProps {
  onOpenConsultation: (subject?: string) => void;
}

export const CorporateFormat: React.FC<CorporateFormatProps> = ({ onOpenConsultation }) => {
  return (
    <section id="workflow" className="py-20 md:py-28 bg-[#131418] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#C5A059] mb-3 flex items-center gap-2">
            <span className="w-6 h-[2px] bg-[#C5A059]" />
            <span>Формат работы для компаний</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15] mb-5">
            От первой идеи <br />
            <span className="italic font-normal text-amber-200">
              до готового события под ключ
            </span>
          </h2>

          <div className="p-4 sm:p-5 rounded-md bg-white/5 border border-[#C5A059]/30 text-amber-100 font-medium text-base sm:text-lg">
            «Вы ставите задачу — мы предлагаем культурный формат под вашу аудиторию, площадку и событие.»
          </div>
        </div>

        {/* Horizontal Timeline Grid 01 - 06 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 relative">
          {WORK_STEPS.map((step: WorkStep, index: number) => (
            <div
              key={step.step}
              className="bg-[#1C1D24] p-6 rounded-lg border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 flex flex-col justify-between text-left relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-serif font-bold text-[#C5A059] opacity-80 group-hover:opacity-100 transition-opacity">
                    {step.step}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-[#8B2626]" />
                </div>

                <h3 className="text-base font-bold text-white mb-2 leading-snug font-sans">
                  {step.title}
                </h3>

                {step.description && (
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">
                    {step.description}
                  </p>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-white/5 flex items-center text-[11px] text-[#C5A059] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5 opacity-70" />
                <span>Этап {index + 1}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenConsultation('Обсуждение задачи компании и таймлайна')}
            className="inline-flex items-center gap-2 bg-[#8B2626] hover:bg-[#A32E2E] text-white text-sm font-semibold px-8 py-3.5 rounded shadow-lg transition-all border border-red-500/20"
          >
            <span>Обсудить задачу вашей компании</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
