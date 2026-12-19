import React, { useState } from 'react';
import { ALL_GAMES, GAMES_PRICING } from '../data';
import { Game } from '../types';
import { assetUrl } from '../lib/asset';
import { Trophy, Clock, MapPin, Eye, X, ArrowRight } from 'lucide-react';

interface TraditionalGamesProps {
  onOpenConsultation: (subject?: string) => void;
}

export const TraditionalGames: React.FC<TraditionalGamesProps> = ({ onOpenConsultation }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const featuredGames = ALL_GAMES.slice(0, 6);

  return (
    <section id="games" className="py-20 md:py-28 bg-[#18191E] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 text-left">
          <div className="text-xs uppercase font-bold tracking-widest text-[#C5A059] mb-3 flex items-center gap-2">
            <span className="w-6 h-[2px] bg-[#C5A059]" />
            <span>Тимбилдинг и активность</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white tracking-tight leading-[1.15] mb-4">
            Народные игры России — <br />
            <span className="italic font-normal text-amber-200">
              современный формат командного взаимодействия
            </span>
          </h2>

          <p className="text-base text-[#9CA3AF] leading-relaxed">
            Участники знакомятся с традиционными играми через движение, соревнование, ловкость, стратегию и взаимодействие.
          </p>
        </div>

        {/* 6 Featured Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredGames.map((game: Game) => (
            <div
              key={game.id}
              className="bg-[#22242D] rounded-lg overflow-hidden border border-white/10 hover:border-[#C5A059]/50 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between text-left group"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-neutral-900">
                  <img
                    src={assetUrl(game.image)}
                    alt={game.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#22242D] via-transparent to-black/30" />
                  
                  <div className="absolute top-3 left-3 bg-[#121316]/85 backdrop-blur-sm text-xs font-semibold px-2.5 py-1 rounded text-amber-300 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{game.region}</span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-[11px] font-medium text-[#E5E7EB] bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded">
                    {game.type}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold font-serif text-white mb-2 group-hover:text-amber-200 transition-colors">
                    {game.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                    {game.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  type="button"
                  onClick={() => onOpenConsultation(`Народная игра: ${game.name}`)}
                  className="w-full py-2.5 px-3 rounded bg-white/5 hover:bg-[#8B2626] border border-white/10 text-xs font-semibold text-white transition-colors"
                >
                  Выбрать для турнира
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Action button: Посмотреть все игры */}
        <div className="text-center mb-16">
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded bg-[#2B2D37] hover:bg-[#383B47] text-white text-sm font-semibold border border-white/15 transition-all shadow-md hover:border-[#C5A059]/40"
          >
            <Eye className="w-4 h-4 text-[#C5A059]" />
            <span>Посмотреть все игры ({ALL_GAMES.length})</span>
          </button>
        </div>

        {/* Dedicated Pricing Block */}
        <div className="bg-gradient-to-r from-[#2A1818] via-[#211E26] to-[#1E2229] border border-red-500/20 rounded-lg p-6 sm:p-8 text-left flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Trophy className="w-4 h-4" />
              <span>Корпоративный турнир</span>
            </div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white">
              {GAMES_PRICING.scope} — <span className="text-amber-200">{GAMES_PRICING.rate}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#D1D5DB]">
              <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Продолжительность — {GAMES_PRICING.duration}</span>
              <span className="text-white/40">•</span>
              <span>Включает работу ведущих, инструктаж, сетку соревнований и судейство</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenConsultation('Заказ соревнования по народным играм')}
            className="bg-[#8B2626] hover:bg-[#A32E2E] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 rounded shrink-0 shadow-lg transition-all border border-red-400/20 flex items-center gap-2"
          >
            <span>Заказать соревнование</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Modal: All 13 Games */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#1C1D24] text-white w-full max-w-4xl max-h-[85vh] rounded-lg border border-white/15 flex flex-col shadow-2xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between text-left">
              <div>
                <h3 className="text-xl font-serif font-bold text-white">
                  Все традиционные игры народов России
                </h3>
                <p className="text-xs text-[#9CA3AF] mt-1">
                  13 аутентичных дисциплин для корпоративных соревнований и фестивалей
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-white/70 hover:text-white p-2 rounded hover:bg-white/10"
                aria-label="Закрыть"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ALL_GAMES.map((game: Game, idx: number) => (
                  <div
                    key={game.id}
                    className="p-4 rounded bg-white/5 border border-white/10 hover:border-[#C5A059]/40 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-base font-bold text-amber-200 font-serif">
                          {idx + 1}. {game.name}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/80">
                          {game.region}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#C5A059] mb-2 font-medium">
                        {game.type}
                      </div>
                      <p className="text-xs text-[#D1D5DB] leading-relaxed">
                        {game.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-white/10 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          setModalOpen(false);
                          onOpenConsultation(`Выбор игры: ${game.name}`);
                        }}
                        className="text-xs text-amber-200 hover:text-white font-semibold underline underline-offset-4"
                      >
                        Выбрать для программы →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-white/10 flex items-center justify-between bg-black/20">
              <span className="text-xs text-[#9CA3AF]">
                Любые 2-3 игры можно объединить в комплексную спартакиаду
              </span>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  onOpenConsultation('Турнир по нескольким народным играм');
                }}
                className="bg-[#8B2626] text-white text-xs font-semibold px-4 py-2 rounded"
              >
                Обсудить турнир
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
