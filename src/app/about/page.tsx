import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <section className="relative z-10 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-galaxy-white mb-6">
            关于 <span className="text-gradient">自学星球</span>
          </h1>
          <p className="text-lg sm:text-xl text-galaxy-offwhite/60 max-w-2xl mx-auto leading-relaxed">
            从一个初中生的真实成长故事开始，一个关于自主学习力品牌的诞生。
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="relative z-10 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-gradient rounded-2xl p-8 sm:p-10 gold-border">
            <h2 className="text-2xl sm:text-3xl font-bold text-star-gold mb-6">品牌故事</h2>
            <div className="space-y-4 text-galaxy-offwhite/70 leading-relaxed">
              <p>
                <strong className="text-galaxy-white">2024年9月</strong>，一个叫甄锦弘的初一男孩走进了我们的视野。
                和很多中学生一样，他面临着学习上的困惑——补了很多课，刷了很多题，
                但成绩提升并不明显。他开始怀疑：是不是自己不够聪明？
              </p>
              <p>
                在11+次的教练课程中，我们发现了一个关键问题：<strong className="text-galaxy-white">
                不是孩子不够努力，而是缺少有效的学习策略。</strong>
                他被淹没在"被动学习"的汪洋中——补习班填鸭、题海战术、
                低效的重复劳动。
              </p>
              <p>
                基于叶修《学习的逻辑》方法论，我们帮他建立了"以我为中心"的学习观。
                从高强度用脑到学习自主权，从策略规划到精力管理——他的学习方式发生了
                根本性的改变。
              </p>
              <p>
                这个改变启发了一个想法：<strong className="text-star-gold">能不能把这种方法论带给更多的中学生？</strong>
              </p>
              <p className="text-galaxy-offwhite/80 bg-star-gold/5 rounded-xl p-4 border border-star-gold/20">
                于是，<strong className="text-star-gold">自学星球</strong>诞生了。
                一个基于"AI 学习力引擎"——融合自适应诊断、策略推荐和 AI 陪伴的
                中学生学习力提升系统。使命是让每个学生都成为学习的主人。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Learning Engine Section */}
      <section className="relative z-10 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-galaxy-white mb-4 text-center">
            AI 学习力引擎
          </h2>
          <p className="text-galaxy-offwhite/60 text-center max-w-xl mx-auto mb-10">
            自适应诊断（A）+ 策略推荐（I）+ AI 陪伴（AI Companion），
            形成"诊断 → 推荐 → 陪伴 → 追踪"的完整闭环
          </p>

          <div className="space-y-6">
            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-star-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-star-gold text-xl font-black">A</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-star-gold">自适应诊断系统</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">Adaptive Assessment</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                从时间自主、听课自主、作业自主、策略意识、精力管理和情绪状态 6 个维度，
                采用自适应出题技术动态评估学习状态。答得好则提升难度确认掌握深度，
                答不好则降低难度精准定位薄弱环节。输出个性化能力雷达图与改进建议。
              </p>
            </div>

            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-energy-cyan/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-energy-cyan text-xl font-black">I</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-cyan">策略推荐系统</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">Intelligence Recommendation</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                54 张策略卡牌构成认知编码库，覆盖 13 个系列。每张卡牌统一格式：
                认知模型 + 核心理念 + 策略说明 + 行动建议。系统根据诊断结果自动匹配
                最合适的策略卡牌包，实现"千人千面"的个性化推荐。
              </p>
            </div>

            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-nebula-purple/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-nebula-purple-light text-xl font-black">AI</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-nebula-purple-light">AI 学习陪伴</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">AI Companion</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                学习力教练、课程顾问、学科老师三位 AI 角色，具备策略记忆功能。
                AI 记住你的诊断结果和推荐历史，下次对话时跟进："上次推荐的番茄工作法，
                你试过了吗？"提供持续、有记忆、个性化的学习陪伴。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="relative z-10 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-galaxy-white mb-8 text-center">
            核心理念
          </h2>
          <div className="space-y-6">
            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-star-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-star-gold text-xl font-black">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-star-gold">学习的中心论</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">"我是学习的中心"</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                传统教育以学校为中心——统一的课程、统一的作业、统一的考试。
                但真正的学习应该以"我"为中心——我的节奏、我的方法、我的目标。
                这不是叛逆，而是效率。当你成为学习的中心，你会发现学习不再是负担，
                而是成长。
              </p>
            </div>

            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-energy-cyan/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-energy-cyan text-xl font-black">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-cyan">高强度用脑</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">学习的底层原理</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                学习的本质是神经元建立连接。感到"累"说明大脑正在建立新连接。
                如果你学习2小时还很轻松，说明强度不够。真正有效的学习是
                "不舒服"的——眉头微皱、注意力高度集中、感觉时间过得飞快。
                15分钟的高强度用脑胜过1小时的低效刷题。
              </p>
            </div>

            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-nebula-purple/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-nebula-purple-light text-xl font-black">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-nebula-purple-light">三种自主权</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">时间自主、听课自主、作业自主</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                自主学习不是放任不管，而是有策略地掌控自己的学习。时间自主——
                根据自己的生物钟安排最佳学习时段。听课自主——带着问题进课堂，
                有选择地听。作业自主——把时间花在最需要提升的地方。
              </p>
            </div>

            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-star-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-star-gold text-xl font-black">4</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-star-gold">四大前提</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">睡眠好、运动好、心情好、方法好</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                学习不是苦行。大脑的高效运转需要四个前提：充足的睡眠（每天8小时以上），
                规律的运动（促进脑部营养因子分泌），积极的情绪（压力下大脑会关闭高级功能），
                科学的方法（用策略代替蛮力）。这四个前提缺一不可。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Theory Foundations */}
      <section className="relative z-10 py-16 bg-gradient-to-b from-transparent via-nebula-purple/5 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-galaxy-white mb-4 text-center">
            理论基础
          </h2>
          <p className="text-galaxy-offwhite/60 text-center max-w-xl mx-auto mb-10">
            AI 学习力引擎建立在四大教育心理学理论之上
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                theory: '自我决定理论',
                scholar: 'Deci & Ryan',
                connect: '三大自主权 + AI 无评判陪伴 = 激发内在动机',
                color: '#FFD700',
              },
              {
                theory: '元认知理论',
                scholar: 'Flavell',
                connect: '策略意识维度 + 卡牌认知编码 = 学会如何学习',
                color: '#00D2FF',
              },
              {
                theory: '自我调节学习',
                scholar: 'Zimmerman',
                connect: '诊断→推荐→陪伴 = 预虑→执行→反思',
                color: '#7B2D8B',
              },
              {
                theory: '认知负荷理论',
                scholar: 'Sweller',
                connect: '卡牌单页单概念 + 高强度用脑 = 优化认知分配',
                color: '#FF6B6B',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="card-gradient rounded-xl p-5 gold-border hover:-translate-y-1 transition-all"
              >
                <h3 className="font-bold text-lg mb-1" style={{ color: item.color }}>{item.theory}</h3>
                <p className="text-galaxy-offwhite/40 text-xs mb-3">{item.scholar}</p>
                <p className="text-galaxy-offwhite/60 text-sm">{item.connect}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand evolution */}
      <section className="relative z-10 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-galaxy-white mb-8 text-center">
            品牌演进
          </h2>
          <div className="space-y-4">
            {[
              { version: 'V1', name: '潮玩星球', slogan: '每一刻都是奇遇', desc: '初期探索，偏潮玩风格', color: '#00D2FF' },
              { version: 'V2', name: '自学星球', slogan: '自学星球，我最大', desc: '聚焦"自主学习"核心价值', color: '#FFD700' },
              { version: 'V3', name: '甄想释学', slogan: '杀死补习班', desc: '品牌深化，知识产权注册中', color: '#7B2D8B' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 sm:gap-6 bg-space-gray/20 rounded-xl p-4 sm:p-6 border border-star-gold/10"
              >
                <div
                  className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center flex-shrink-0 text-lg sm:text-xl font-black"
                  style={{ backgroundColor: `${item.color}22`, color: item.color }}
                >
                  {item.version}
                </div>
                <div>
                  <h3 className="text-galaxy-white font-bold text-lg" style={{ color: item.color }}>
                    {item.name}
                  </h3>
                  <p className="text-galaxy-offwhite/60 text-sm">&ldquo;{item.slogan}&rdquo;</p>
                  <p className="text-galaxy-offwhite/40 text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-galaxy-white mb-4">
            准备好成为学习的主人了吗？
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/assessment"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-star-gold to-star-gold-light text-star-blue font-bold transition-all hover:scale-105"
            >
              开始AI学习力测评
            </Link>
            <Link
              href="/cards"
              className="px-6 py-3 rounded-xl border border-star-gold/30 text-star-gold hover:bg-star-gold/10 transition-all"
            >
              浏览学习策略卡牌
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
