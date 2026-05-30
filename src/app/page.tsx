import Link from 'next/link';
import HeroSection from '@/components/HeroSection';

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* How it works - Three simple steps */}
      <section className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-galaxy-white mt-2 mb-4">
              三步搞定你的学习
            </h2>
            <p className="text-galaxy-offwhite/60 max-w-2xl mx-auto">
              不用报班、不用刷题。跟着这三步，把你的学习方法升级一下。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 max-w-5xl mx-auto">
            {/* Step 1: Assess */}
            <div className="card-gradient rounded-2xl p-6 sm:p-7 gold-border hover:border-star-gold/50 transition-all hover:-translate-y-1 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-star-gold/20 flex items-center justify-center">
                  <span className="text-star-gold text-xl font-black">1</span>
                </div>
                <span className="text-xs text-star-gold font-bold">第一步</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-star-gold mb-2">测一测你的薄弱点</h3>
              <p className="text-sm text-galaxy-offwhite/60 leading-relaxed mb-3">
                做一套简短的测评，系统会自动找出你在"时间管理、听课方法、作业策略、精力状态"等方面的短板——比你自己还了解你。
              </p>
              <Link href="/assessment" className="text-xs text-star-gold hover:text-energy-cyan transition-colors">
                开始测评 →
              </Link>
            </div>

            {/* Step 2: Learn */}
            <div className="card-gradient rounded-2xl p-6 sm:p-7 gold-border hover:border-energy-cyan/50 transition-all hover:-translate-y-1 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-energy-cyan/20 flex items-center justify-center">
                  <span className="text-energy-cyan text-xl font-black">2</span>
                </div>
                <span className="text-xs text-energy-cyan font-bold">第二步</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-energy-cyan mb-2">翻翻学习秘籍</h3>
              <p className="text-sm text-galaxy-offwhite/60 leading-relaxed mb-3">
                54张学习卡牌，每张一个学霸都在用的学习方法。从费曼学习法到番茄工作法，看完就能用，用了就有效。
              </p>
              <Link href="/cards" className="text-xs text-energy-cyan hover:text-star-gold transition-colors">
                翻翻卡牌 →
              </Link>
            </div>

            {/* Step 3: AI Coach */}
            <div className="card-gradient rounded-2xl p-6 sm:p-7 gold-border hover:border-nebula-purple-light/50 transition-all hover:-translate-y-1 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-full bg-nebula-purple/20 flex items-center justify-center">
                  <span className="text-nebula-purple-light text-xl font-black">3</span>
                </div>
                <span className="text-xs text-nebula-purple-light font-bold">第三步</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-nebula-purple-light mb-2">随时问AI教练</h3>
              <p className="text-sm text-galaxy-offwhite/60 leading-relaxed mb-3">
                遇到学习问题不敢问老师？不好意思问同学？24小时在线的AI教练随时帮你，不问白不问。
              </p>
              <Link href="/coach" className="text-xs text-nebula-purple-light hover:text-star-gold transition-colors">
                找AI教练 →
              </Link>
            </div>
          </div>

          {/* Flow indicator */}
          <div className="flex items-center justify-center gap-2 mt-6 text-galaxy-offwhite/30 text-xs">
            <span className="text-star-gold">找到短板</span>
            <span>→</span>
            <span className="text-energy-cyan">学习窍门</span>
            <span>→</span>
            <span className="text-nebula-purple-light">随时开挂</span>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-galaxy-white mb-4">
              为什么是 <span className="text-gradient">自学星球</span>？
            </h2>
            <p className="text-galaxy-offwhite/60 max-w-2xl mx-auto">
              因为每个学生都应该成为学习的中心，而不是被补习班和题海战术淹没。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: '高强度用脑',
                desc: '真正有效的学习会让你感到"累"——这才是大脑在建立新连接。15分钟的高强度用脑，比1小时的低效刷题有用得多。',
                color: '#FFD700',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: '策略型学习',
                desc: '天赋和努力之外，还有第三种红利——策略。用更聪明的方法学习，让效率翻倍。',
                color: '#00D2FF',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
                title: 'AI陪伴成长',
                desc: '24小时在线的AI学习教练，随时回答你的问题，陪你一起进步。不问白不问。',
                color: '#7B2D8B',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="card-gradient rounded-2xl p-6 sm:p-8 gold-border hover:border-star-gold/50 transition-all hover:-translate-y-1 group"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${item.color}22`, color: item.color }}
                >
                  {item.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-galaxy-white mb-3">{item.title}</h3>
                <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Section - 54 Cards */}
      <section className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-star-gold text-sm font-semibold uppercase tracking-wider">
                学习卡牌
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-galaxy-white mt-2 mb-4">
                54张卡牌，每张都是一个学习方法
              </h2>
              <p className="text-galaxy-offwhite/60 leading-relaxed mb-6">
                从费曼学习法到番茄工作法，每张卡牌讲清楚一个方法：它是什么、什么时候用、怎么用。
                做完测评后，系统会自动推荐你最需要的卡牌，对症下药。
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  '13大系列，覆盖学习方方面面',
                  '每个方法都说明白：啥时候用、怎么用',
                  '做完测评自动推荐最适合你的',
                  '卡牌按编号排好，一看就懂',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-star-gold flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-galaxy-offwhite/70 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/cards"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-star-gold to-star-gold-light text-star-blue font-bold hover:scale-105 transition-all"
              >
                翻翻卡牌
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Card preview */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { title: '自学星球', color: '#FFD700' },
                { title: '高强度用脑', color: '#FF6B6B' },
                { title: '学习自主权', color: '#00D2FF' },
                { title: '脑科学', color: '#7B2D8B' },
                { title: '学习规划', color: '#FFD700' },
                { title: '方法工具', color: '#00D2FF' },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="aspect-[3/4] rounded-xl flex flex-col items-center justify-center text-center p-3 transition-all hover:scale-105"
                  style={{
                    background: `linear-gradient(145deg, ${card.color}22, #1a1a2e)`,
                    border: `1px solid ${card.color}33`,
                  }}
                >
                  <span
                    className="text-lg sm:text-2xl font-black leading-tight"
                    style={{ color: card.color }}
                  >
                    {card.title.slice(0, 3)}
                  </span>
                  <span
                    className="text-[10px] mt-1"
                    style={{ color: `${card.color}aa` }}
                  >
                    {card.title.slice(3)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Assessment Section */}
      <section className="relative z-10 py-20 sm:py-28 bg-gradient-to-b from-transparent via-nebula-purple/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-energy-cyan text-sm font-semibold uppercase tracking-wider">
              测评
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-galaxy-white mt-2 mb-4">
              测一测，你的学习哪里需要升级
            </h2>
            <p className="text-galaxy-offwhite/60 max-w-xl mx-auto">
              从时间管理、听课方法、作业策略等6个方面，花10分钟找出你的学习短板，
              拿到专属诊断报告。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {[
              {
                label: '不用20分钟',
                desc: '做完就能拿到报告',
                color: '#FFD700',
              },
              {
                label: '6个维度',
                desc: '全方位看你的学习状态',
                color: '#00D2FF',
              },
              {
                label: '雷达图',
                desc: '一眼看清强弱项',
                color: '#7B2D8B',
              },
              {
                label: '推荐卡牌',
                desc: '对症下药，精准提升',
                color: '#FF6B6B',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 bg-space-gray/20 rounded-xl p-4 border border-star-gold/10"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ backgroundColor: `${item.color}22`, color: item.color }}
                >
                  {item.label[0]}
                </div>
                <div>
                  <h4 className="text-galaxy-white font-semibold text-sm">{item.label}</h4>
                  <p className="text-galaxy-offwhite/50 text-xs">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-energy-cyan/50 text-energy-cyan font-bold text-lg hover:bg-energy-cyan/10 hover:scale-105 transition-all"
            >
              开始测评
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Coze Bot Section */}
      <section className="relative z-10 py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-nebula-purple-light text-sm font-semibold uppercase tracking-wider">
                AI教练
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-galaxy-white mt-2 mb-4">
                不敢问老师？偷偷问AI教练
              </h2>
              <p className="text-galaxy-offwhite/60 leading-relaxed mb-6">
                学习遇到问题不敢举手？不好意思问同学？AI教练24小时在线，不问白不问。
                你问得越多，它越了解你。
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { role: '学习力教练', desc: '教你怎么学更有效', color: '#FFD700' },
                  { role: '课程顾问', desc: '帮你制定学习计划', color: '#00D2FF' },
                  { role: '各科老师', desc: '语文数学英语都能问', color: '#7B2D8B' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <span className="text-galaxy-white text-sm font-medium">{item.role}</span>
                      <span className="text-galaxy-offwhite/50 text-sm ml-2">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/coach"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-nebula-purple to-nebula-purple-light text-white font-bold hover:scale-105 transition-all"
              >
                和AI教练聊聊
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </Link>
            </div>

            {/* Chat preview */}
            <div className="card-gradient rounded-2xl p-6 gold-border">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-star-gold/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-star-gold to-energy-cyan flex items-center justify-center">
                  <span className="text-star-blue text-sm font-bold">AI</span>
                </div>
                <div>
                  <p className="text-galaxy-white text-sm font-medium">AI学习教练</p>
                  <p className="text-galaxy-offwhite/40 text-xs">在线</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="bg-space-gray/50 rounded-2xl rounded-tl-md px-4 py-3 text-sm text-galaxy-offwhite/80">
                  你好！我是你的AI学习教练。有什么可以帮你的吗？
                </div>
                <div className="bg-star-gold/10 rounded-2xl rounded-tr-md px-4 py-3 text-sm text-star-gold border border-star-gold/20 self-end ml-12">
                  我该怎么提高数学成绩？
                </div>
              </div>
              <div className="mt-4 text-center">
                <span className="text-galaxy-offwhite/30 text-xs">
                  点击上方按钮开始真实对话
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="card-gradient rounded-3xl p-8 sm:p-12 gold-border relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-star-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-galaxy-white mb-4 relative">
              自学星球，<span className="text-gradient">我最大</span>
            </h2>
            <p className="text-galaxy-offwhite/60 max-w-lg mx-auto mb-8 relative">
              测短板 → 翻秘籍 → 问AI教练。三步搞定你的学习方法升级。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative">
              <Link
                href="/assessment"
                className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-star-gold to-star-gold-light text-star-blue font-bold hover:scale-105 transition-all"
              >
                测测你的段位
              </Link>
              <Link
                href="/about"
                className="px-8 py-3.5 rounded-xl border border-galaxy-white/20 text-galaxy-offwhite/80 hover:text-galaxy-white hover:border-galaxy-white/40 transition-all"
              >
                了解更多
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
