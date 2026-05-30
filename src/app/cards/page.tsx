import CardDeck from '@/components/CardDeck';

export default function CardsPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-galaxy-white mb-4">
              I — 策略<span className="text-gradient">认知编码库</span>
            </h1>
            <p className="text-galaxy-offwhite/60 max-w-2xl mx-auto">
              AI 学习力引擎第二环：54 张策略卡牌构成认知编码体系，
              每张卡牌 = 认知模型 + 核心理念 + 策略说明 + 行动建议。
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {[
              { label: '卡牌总数', value: '54', color: '#FFD700' },
              { label: '系列', value: '13', color: '#00D2FF' },
              { label: '认知模型', value: '54', color: '#7B2D8B' },
              { label: '理论支撑', value: '4', color: '#FF6B6B' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="card-gradient rounded-xl p-4 text-center gold-border"
              >
                <p className="text-2xl sm:text-3xl font-black" style={{ color: stat.color }}>
                  {stat.value}
                </p>
                <p className="text-galaxy-offwhite/50 text-xs sm:text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Card Deck */}
          <CardDeck />
        </div>
      </section>
    </div>
  );
}
