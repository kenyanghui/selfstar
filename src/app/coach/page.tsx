import CozeBot from '@/components/CozeBot';

export default function CoachPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-galaxy-white mb-4">
              AI教练 — <span className="text-gradient">24小时在线</span>
            </h1>
            <p className="text-galaxy-offwhite/60 max-w-xl mx-auto">
              不敢问老师？不好意思问同学？那就问AI教练吧。
            </p>
          </div>

          {/* Coach roles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              {
                role: '学习力教练',
                desc: '教你怎么学更有效',
                color: '#FFD700',
                highlights: ['方法指导', '学习规划', '诊断解读'],
              },
              {
                role: '课程顾问',
                desc: '帮你制定学习计划',
                color: '#00D2FF',
                highlights: ['学习路径', '动机激发', '目标设定'],
              },
              {
                role: '学科老师',
                desc: '语文数学英语都能问',
                color: '#7B2D8B',
                highlights: ['语文', '数学', '英语'],
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="card-gradient rounded-xl p-5 gold-border hover:-translate-y-1 transition-all"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 text-sm font-bold"
                  style={{ backgroundColor: `${item.color}22`, color: item.color }}
                >
                  {item.role.slice(0, 2)}
                </div>
                <h3 className="text-galaxy-white font-bold text-sm mb-1">{item.role}</h3>
                <p className="text-galaxy-offwhite/50 text-xs mb-3">{item.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded-md"
                      style={{ backgroundColor: `${item.color}15`, color: `${item.color}cc` }}
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Coze Bot Chat */}
          <div className="card-gradient rounded-2xl p-6 sm:p-8 gold-border">
            <CozeBot />
          </div>

          {/* Additional info */}
          <div className="mt-8 text-center">
            <p className="text-galaxy-offwhite/30 text-xs max-w-md mx-auto">
              AI教练的回答仅供参考，不能替代专业教师的指导。
              遇到重要的学习决策，请结合实际情况判断。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
