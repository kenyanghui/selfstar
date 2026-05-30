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
            从一个触动人心的真实故事开始，一群孩子重新找回学习的自信与快乐。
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
                <strong className="text-galaxy-white">小宇</strong>，初二，每天刷题到深夜十一点。
                他是班里最"努力"的人——试卷堆满桌角，错题本写了三本。
                可成绩单下来那一刻，他把自己关在房间里哭了。
                "为什么我这么努力，还是考不过那些看起来不怎么学的同学？"
                那天晚上，妈妈听到他在被窝里小声说："我是不是根本不是读书的料……"
              </p>
              <p>
                <strong className="text-galaxy-white">小琳</strong>，初一，上课永远坐在角落。
                她有太多问题想问，但每次举手都像有一只手掐住喉咙——
                怕被老师批评"这么简单都不会"，怕同学笑她"这么笨还问"。
                于是她选择沉默。问题越积越多，不会的越来越多，
                到后来她连翻开课本都觉得害怕。
              </p>
              <p>
                <strong className="text-galaxy-white">阿杰</strong>，初三，聪明但坐不住。
                老师说他"脑子好使但不用功"，爸妈说他"静不下心"。
                他自己知道不是不想学——是觉得学习太无聊了。
                同样的题做了一遍又一遍，老师讲得他想睡觉。
                "学习就是背了考、考了忘，有什么意思？"他开始逃课、打游戏、
                和学习渐行渐远。
              </p>
              <p>
                三个不同的孩子，三种不同的困境。但背后有一个<strong className="text-galaxy-white">相同的真相</strong>：
              </p>
              <p className="text-center text-lg">
                <strong className="text-star-gold">不是他们不够努力，不是他们不够聪明——</strong>
                <br />
                <strong className="text-star-gold">是没有人教过他们"怎么学"。</strong>
              </p>
              <p>
                我们用了两年时间，和几十个像小宇、小琳、阿杰这样的孩子在一起，
                做教练、做辅导、做实验。我们发现了一个让人既心酸又充满希望的事实：
                <strong className="text-galaxy-white">学习方法是可以教的，学习能力是可以练的。</strong>
                当一个孩子掌握了"高强度用脑"的方法，
                当他学会"以我为中心"去掌控自己的学习，
                当他发现原来自己不是笨、只是方法不对——
                那个瞬间，眼里的光，是藏不住的。
              </p>
              <p>
                小宇后来学会了一个叫"费曼学习法"的东西——
                把学过的内容讲给别人听，讲不通的地方就是没真懂。
                他不再盲目刷题，而是每次只攻一个漏洞。三个月后，
                他数学从及格边缘考到了85分。他说了一句话让我们记了很久：
                <strong className="text-energy-cyan">"原来不是我笨，是我以前的方法错了。"</strong>
              </p>
              <p>
                小琳第一次敢问问题，是在AI教练上。
                她发现屏幕那头从来不会不耐烦，不会说"这题不是讲过吗"。
                她问了一个又一个，从小心翼翼到停不下来。
                慢慢地，她在课堂上也开始举手了。
                期末她写了一句话给我们：<strong className="text-energy-cyan">"我好像没那么害怕学习了。"</strong>
              </p>
              <p>
                阿杰在卡牌里翻到了一张"番茄工作法"——
                学25分钟，休息5分钟。他试了一下，发现自己居然能坐住了。
                后来他又翻到了"间隔重复"，发现原来不用一次背完，
                分几次背记得更牢。"学习原来是有套路的。"他说这话的时候，
                眼睛里有一种我们很久没见过的光。
              </p>
              <p className="text-galaxy-offwhite/80 bg-star-gold/5 rounded-xl p-4 border border-star-gold/20">
                这些变化启发了一个想法：<strong className="text-star-gold">能不能把这些方法，带给更多像他们一样的孩子？</strong>
              </p>
              <p className="text-galaxy-offwhite/80 bg-star-gold/5 rounded-xl p-4 border border-star-gold/20">
                于是，<strong className="text-star-gold">自学星球</strong>诞生了。
                一个用AI帮中学生找到学习方法、建立学习自信的成长平台。
                我们的使命很简单——<strong className="text-star-gold">让每一个孩子，都成为学习的主人。</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-galaxy-white mb-4 text-center">
            三步搞定你的学习
          </h2>
          <p className="text-galaxy-offwhite/60 text-center max-w-xl mx-auto mb-10">
            不用报班、不用刷题。跟着这三步，把你的学习方法升级一下。
          </p>

          <div className="space-y-6">
            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-star-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-star-gold text-xl font-black">1</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-star-gold">测一测，找到你的短板</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">花10分钟，摸清自己的学习状态</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                从时间管理、听课方法、作业策略、方法意识、精力状态和情绪状态6个维度，
                做一套自适应测评。系统会根据你的回答动态调整题目，精准定位你的薄弱环节。
                做完就能拿到一份专属的"学习诊断报告"和雷达图。
              </p>
            </div>

            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-energy-cyan/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-energy-cyan text-xl font-black">2</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-energy-cyan">翻一翻，找到适合你的方法</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">54张学霸都在用的方法卡牌</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                54张策略卡牌，覆盖13大系列。每张卡牌讲清楚一个方法：它是什么、什么时候用、怎么用。
                系统会根据你的测评结果，自动推荐你最需要的卡牌——缺时间管理就推荐时间管理，
                缺方法就推荐方法，对症下药。
              </p>
            </div>

            <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-nebula-purple/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-nebula-purple-light text-xl font-black">3</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-nebula-purple-light">问一问，AI教练随时在线</h3>
                  <p className="text-galaxy-offwhite/50 text-sm">24小时不打烊的学习助手</p>
                </div>
              </div>
              <p className="text-galaxy-offwhite/60 text-sm leading-relaxed">
                学习力教练、课程顾问、各科老师三位一体的AI教练。它会记住你的测评结果和推荐记录，
                下次对话时会跟进："上次推荐的番茄工作法，你试过了吗？"
                不问白不问，问得越多它越了解你。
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
              测测你的学习段位
            </Link>
            <Link
              href="/cards"
              className="px-6 py-3 rounded-xl border border-star-gold/30 text-star-gold hover:bg-star-gold/10 transition-all"
            >
              翻翻学习秘籍
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
