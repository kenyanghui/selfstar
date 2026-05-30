import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-star-blue/80 border-t border-star-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-star-gold to-energy-cyan flex items-center justify-center text-star-blue font-bold text-sm">
                S
              </div>
              <span className="text-lg font-bold text-galaxy-white">自学星球</span>
            </div>
            <p className="text-galaxy-offwhite/60 text-sm leading-relaxed max-w-md">
              自学星球是一个面向中学生的 AI 学习力提升系统。通过 AI 学习力引擎
              （自适应诊断 + 策略推荐 + AI 陪伴），帮助中学生建立自主学习能力。
            </p>
            <p className="text-galaxy-offwhite/40 text-xs mt-2">自学星球 &copy; {new Date().getFullYear()}</p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-star-gold font-medium mb-3 text-sm">快速链接</h3>
            <div className="space-y-2">
              {[
                { label: '关于我们', href: '/about' },
                { label: '卡牌展示', href: '/cards' },
                { label: '学习力测评', href: '/assessment' },
                { label: 'AI教练', href: '/coach' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-galaxy-offwhite/60 hover:text-star-gold transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-star-gold font-medium mb-3 text-sm">学习资源</h3>
            <div className="space-y-2">
              {[
                { label: '学习策略', href: '/blog' },
                { label: '脑科学', href: '/blog?tag=brain' },
                { label: '学习方法', href: '/blog?tag=method' },
                { label: '备考攻略', href: '/blog?tag=exam' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-galaxy-offwhite/60 hover:text-star-gold transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-star-gold/10 text-center text-galaxy-offwhite/40 text-xs">
          <p>自学星球，我最大 &mdash; 杀死补习班</p>
        </div>
      </div>
    </footer>
  );
}
