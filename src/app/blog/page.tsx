import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  tags: string[];
  color: string;
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '高强度用脑：什么是真正的学习？',
    excerpt: '如果你学习2小时还很轻松，说明强度不够。真正有效的学习应该让你感到"累"。本文深入解析高强度用脑的底层原理和实践方法。',
    date: '2026-05-28',
    category: '学习方法',
    readTime: '5分钟',
    tags: ['高强度用脑', '学习原理', '脑科学'],
    color: '#FFD700',
  },
  {
    id: '2',
    title: '为什么补习班填鸭式教育正在毁掉你的孩子',
    excerpt: '当一个学生的所有时间都被补习班填满，他就失去了最重要的能力——自主学习。本文分析了被动学习的危害和转变之道。',
    date: '2026-05-25',
    category: '教育思考',
    readTime: '6分钟',
    tags: ['补习班', '自主学习', '教育反思'],
    color: '#FF6B6B',
  },
  {
    id: '3',
    title: '时间自主权：如何让孩子成为时间的主人',
    excerpt: '时间自主是学习自主的第一步。从"被安排"到"我主导"，关键在于逐步放权，让孩子在试错中学会管理时间。',
    date: '2026-05-22',
    category: '学习策略',
    readTime: '4分钟',
    tags: ['时间管理', '自主权', '习惯养成'],
    color: '#00D2FF',
  },
  {
    id: '4',
    title: '费曼学习法：用"教"来检验"学"',
    excerpt: '如果你不能把知识用简单的话讲清楚，说明你还没真正理解。费曼学习法是最有效的自检工具。本文带你一步步掌握。',
    date: '2026-05-20',
    category: '学习方法',
    readTime: '5分钟',
    tags: ['费曼学习法', '输出', '深度学习'],
    color: '#7B2D8B',
  },
  {
    id: '5',
    title: '睡眠与学习：大脑在睡着时做了什么？',
    excerpt: '睡眠不是学习的暂停，而是记忆巩固的黄金期。了解睡眠中的大脑运作，让学习效率翻倍。',
    date: '2026-05-18',
    category: '脑科学',
    readTime: '4分钟',
    tags: ['睡眠', '记忆', '脑科学', '精力管理'],
    color: '#00D2FF',
  },
  {
    id: '6',
    title: '错题本革命：每一道错题都是宝藏',
    excerpt: '高手和普通学生的最大区别不在于做对了多少题，而在于如何对待错题。本文教你建立高效的错题管理系统。',
    date: '2026-05-15',
    category: '学习策略',
    readTime: '5分钟',
    tags: ['错题本', '复习', '迭代改进'],
    color: '#FFD700',
  },
  {
    id: '7',
    title: '如何制定一个"可执行"的学习计划？',
    excerpt: '大多数学习计划之所以失败，不是因为意志力不够，而是计划本身设计有问题。SMART原则 + PDCA循环帮你制定可持续的计划。',
    date: '2026-05-12',
    category: '学习策略',
    readTime: '6分钟',
    tags: ['学习计划', 'SMART', 'PDCA', '目标管理'],
    color: '#7B2D8B',
  },
  {
    id: '8',
    title: '考试前一个月的科学复习法',
    excerpt: '考前突击不是从零开始，而是系统梳理和查漏补缺。本文分享考前一个月的四阶段冲刺策略。',
    date: '2026-05-10',
    category: '备考攻略',
    readTime: '4分钟',
    tags: ['考试', '复习', '冲刺策略'],
    color: '#FF6B6B',
  },
];

export default function BlogPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-galaxy-white mb-4">
              学习策略 <span className="text-gradient">文章</span>
            </h1>
            <p className="text-galaxy-offwhite/60 max-w-xl mx-auto">
              基于脑科学、认知心理学和学习科学的学习策略与思考。
            </p>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {['全部', '学习方法', '学习策略', '脑科学', '教育思考', '备考攻略'].map(
              (cat, idx) => (
                <button
                  key={idx}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    idx === 0
                      ? 'bg-star-gold text-star-blue'
                      : 'bg-space-gray/50 text-galaxy-offwhite/60 hover:text-star-gold border border-star-gold/20'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Blog posts grid */}
          <div className="space-y-6">
            {blogPosts.map((post, idx) => (
              <article
                key={post.id}
                className="card-gradient rounded-2xl overflow-hidden gold-border hover:border-star-gold/40 transition-all group hover:-translate-y-0.5"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${post.color}22`,
                        color: post.color,
                      }}
                    >
                      {post.category}
                    </span>
                    <span className="text-galaxy-offwhite/30 text-xs">
                      {post.readTime}
                    </span>
                    <span className="text-galaxy-offwhite/30 text-xs">
                      {post.date}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold text-galaxy-white mb-3 group-hover:text-star-gold transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-galaxy-offwhite/60 text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-space-gray/30 text-galaxy-offwhite/40"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Coming soon */}
          <div className="text-center mt-12 py-8 border-t border-star-gold/10">
            <p className="text-galaxy-offwhite/40 text-sm">
              更多文章正在撰写中... 欢迎关注我们的内容更新
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
