'use client';

import { useState } from 'react';
import { Card, cardData, cardSeries } from '@/lib/cards';
import CardDetail from './CardDetail';

export default function CardDeck() {
  const [selectedSeries, setSelectedSeries] = useState('all');
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  const filteredCards =
    selectedSeries === 'all'
      ? cardData
      : cardData.filter((card) => card.series === selectedSeries);

  return (
    <div>
      {/* Series Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setSelectedSeries('all')}
          className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
            selectedSeries === 'all'
              ? 'bg-star-gold text-star-blue'
              : 'bg-space-gray/50 text-galaxy-offwhite/60 hover:text-star-gold border border-star-gold/20'
          }`}
        >
          全部
        </button>
        {cardSeries.map((series) => (
          <button
            key={series}
            onClick={() => setSelectedSeries(series)}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
              selectedSeries === series
                ? 'bg-star-gold text-star-blue'
                : 'bg-space-gray/50 text-galaxy-offwhite/60 hover:text-star-gold border border-star-gold/20'
            }`}
          >
            {series}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {filteredCards.map((card) => (
          <button
            key={card.id}
            onClick={() => setSelectedCard(card)}
            className="group relative aspect-[3/4] rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:-translate-y-1"
            style={{
              background: `linear-gradient(145deg, ${card.color}22, #1a1a2e)`,
              border: `1px solid ${card.color}33`,
            }}
          >
            {/* Card content */}
            <div className="absolute inset-0 p-3 sm:p-4 flex flex-col">
              {/* Series badge */}
              <span
                className="text-[10px] font-medium px-1.5 py-0.5 rounded-sm self-start"
                style={{
                  backgroundColor: `${card.color}33`,
                  color: card.color,
                }}
              >
                {card.series}
              </span>

              {/* Spacer */}
              <div className="flex-1" />

              {/* Number */}
              <span
                className="text-xs font-mono opacity-40"
                style={{ color: card.color }}
              >
                #{card.number.toString().padStart(2, '0')}
              </span>

              {/* Title */}
              <h3
                className="text-sm sm:text-base font-bold leading-tight mt-0.5 transition-colors"
                style={{ color: card.color }}
              >
                {card.title}
              </h3>

              {/* Subtitle */}
              <p className="text-[10px] sm:text-xs text-galaxy-offwhite/50 mt-1 line-clamp-2">
                {card.subtitle}
              </p>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-star-blue/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 sm:p-4">
              <span className="text-star-gold text-xs font-medium">点击查看详情</span>
            </div>
          </button>
        ))}
      </div>

      {/* No results */}
      {filteredCards.length === 0 && (
        <div className="text-center py-16">
          <p className="text-galaxy-offwhite/40">该系列暂无卡牌数据</p>
        </div>
      )}

      {/* Card Detail Modal */}
      {selectedCard && (
        <CardDetail card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </div>
  );
}
