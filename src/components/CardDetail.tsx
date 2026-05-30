'use client';

import { Card } from '@/lib/cards';

interface CardDetailProps {
  card: Card;
  onClose: () => void;
}

export default function CardDetail({ card, onClose }: CardDetailProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{ background: `linear-gradient(145deg, ${card.color}22, #1a1a2e)` }}
      >
        {/* Card header */}
        <div
          className="h-2"
          style={{ background: `linear-gradient(90deg, ${card.color}, ${card.color}88)` }}
        />

        <div className="p-6 sm:p-8">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-space-gray/50 hover:bg-space-light flex items-center justify-center text-galaxy-offwhite/60 hover:text-galaxy-white transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Series & Number */}
          <div className="flex items-center justify-between mb-4">
            <span
              className="text-xs font-medium px-3 py-1 rounded-full"
              style={{
                backgroundColor: `${card.color}22`,
                color: card.color,
              }}
            >
              {card.series}
            </span>
            <span className="text-galaxy-offwhite/40 text-xs font-mono">
              #{card.number.toString().padStart(2, '0')}
            </span>
          </div>

          {/* Title */}
          <h2
            className="text-2xl sm:text-3xl font-black mb-2"
            style={{ color: card.color }}
          >
            {card.title}
          </h2>
          <p className="text-galaxy-offwhite/60 text-sm mb-6">{card.subtitle}</p>

          {/* Model */}
          <div className="inline-block px-3 py-1 rounded-md bg-space-gray/50 text-galaxy-offwhite/50 text-xs mb-6">
            {card.model}
          </div>

          {/* Description */}
          <div className="space-y-4">
            <div>
              <h4 className="text-star-gold text-xs font-semibold uppercase tracking-wider mb-2">
                策略说明
              </h4>
              <p className="text-galaxy-offwhite/80 text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
            <div>
              <h4 className="text-energy-cyan text-xs font-semibold uppercase tracking-wider mb-2">
                行动建议
              </h4>
              <p className="text-energy-cyan/90 text-sm font-medium leading-relaxed">
                {card.tip}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
