import React, { useState } from 'react';
import { PERFORMANCE_YALISE_KECHE } from '../data';
import { assetUrl } from '../lib/asset';
import { Drama, Sparkles, Music, Users, ShieldCheck, ExternalLink, Eye, ArrowRight } from 'lucide-react';

interface ImmersivePerformanceProps {
  onOpenConsultation: (subject?: string) => void;
  onOpenPhotoModal?: (photoUrl: string, title: string) => void;
}

export const ImmersivePerformance: React.FC<ImmersivePerformanceProps> = ({
  onOpenConsultation,
  onOpenPhotoModal,
}) => {
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number>(0);
  const perf = PERFORMANCE_YALISE_KECHE;

  return (
    <section id="performance" className="py-20 md:py-28 bg-[#131418] text-white relative overflow-hidden">
      {/* Background glow and accents */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#8B1E24]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[500px] h-[500px] bg-[#C59438]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-[#8B1E24]/40 text-[#E8A598] text-xs font-semibold tracking-wider uppercase mb-3">
            <Drama className="w-3.5 h-3.5 text-[#E8A598]" />
            <span>Главная театральная постановка театра</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15]">
            Иммерсивный спектакль <br />
            <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#FAF7F2] via-[#E8D9C0] to-[#C59438]">
              «Ялысе кече» (День в деревне)
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            {perf.tagline}. Полномасштабное театрализованное действие с живым вокалом,
            народными инструментами и подлинными этнографическими костюмами.
          </p>
        </div>

        {/* Theatrical Stage Gallery & Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Visual Display */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#1E2027] border border-white/10 group shadow-2xl">
              <img
                src={assetUrl(perf.photos[selectedPhotoIdx])}
                alt={`Спектакль Ялысе кече - сцена ${selectedPhotoIdx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div className="bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs text-white flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#C59438]" />
                  <span>Фото спектакля {selectedPhotoIdx + 1} из {perf.photos.length}</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenPhotoModal?.(
                      perf.photos[selectedPhotoIdx],
                      'Спектакль «Ялысе кече (День в деревне)»'
                    )
                  }
                  className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs text-white flex items-center gap-1.5 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Увеличить фото</span>
                </button>
              </div>
            </div>

            {/* Photo Thumbnails */}
            <div className="grid grid-cols-6 gap-2 sm:gap-3">
              {perf.photos.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedPhotoIdx(i)}
                  className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                    selectedPhotoIdx === i
                      ? 'border-[#C59438] ring-2 ring-[#C59438]/50 scale-105'
                      : 'border-white/15 opacity-60 hover:opacity-100 hover:border-white/50'
                  }`}
                >
                  <img
                    src={assetUrl(img)}
                    alt={`Миниатюра ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-[#9CA3AF] pt-2 px-1">
              <span>Подлинные архивные съёмки спектакля «Ялысе кече»</span>
              <a
                href={perf.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C59438] hover:text-amber-200 inline-flex items-center gap-1 underline underline-offset-4"
              >
                <span>Альбом спектакля на Яндекс Диске</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Performance Information Card */}
          <div className="lg:col-span-5 bg-[#1C1D24] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 text-left shadow-xl">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#C59438]">
                {perf.nativeTitle} • Живой звук и интерактив
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                {perf.title}
              </h3>
              <p className="text-sm text-[#D1D5DB] mt-3 leading-relaxed">
                {perf.description}
              </p>
            </div>

            {/* Features Checklist */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#C59438] flex items-center gap-2">
                <Music className="w-4 h-4 text-[#C59438]" />
                <span>Что входит в программу спектакля</span>
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#E5E7EB]">
                {perf.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C59438] shrink-0 mt-2" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical & Organizational Facts */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-white/5 border border-white/10 text-xs">
              <div>
                <span className="text-[#9CA3AF] block mb-1">Формат площадки:</span>
                <span className="text-white font-medium">Любая локация (офис, атриум, шатёр, сцена)</span>
              </div>
              <div>
                <span className="text-[#9CA3AF] block mb-1">Количество зрителей:</span>
                <span className="text-white font-medium">От 30 до 300+ человек</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  onOpenConsultation('Заказ спектакля: «Ялысе кече (День в деревне)»')
                }
                className="w-full bg-[#8B1E24] hover:bg-[#A3242B] text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-red-950/50 border border-red-500/30 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 group"
              >
                <span>Забронировать спектакль для компании</span>
                <ArrowRight className="w-4 h-4 text-amber-200 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
