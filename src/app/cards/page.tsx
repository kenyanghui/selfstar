import CardDeck from '@/components/CardDeck';

export default function CardsPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-galaxy-white mb-4">
              学霸都在用的 <span className="text-gradient">学习方法</span>
            </h1>
            <p className="text-galaxy-offwhite/60 max-w-2xl mx-auto">
              54张卡牌，每张都是一个亲测有效的学习方法。翻一翻，总有一张能帮到你。
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {[
              { label: '卡牌总数', value: '54', color: '#FFD700' },
              { label: '系列', value: '13', color: '#00D2FF' },
              { label: '方法', value: '54', color: '#7B2D8B' },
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
