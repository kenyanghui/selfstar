'use client';

import { useState } from 'react';

interface CozeBotProps {
  title?: string;
  subtitle?: string;
}

export default function CozeBot({ title = 'AI学习教练', subtitle = '随时帮你解决学习难题' }: CozeBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'bot' | 'user'; content: string }[]>([
    {
      role: 'bot',
      content: '你好！我是自学星球的AI学习教练。我能帮你：\n\n1️⃣ 解答学习方法问题\n2️⃣ 推荐学习策略\n3️⃣ 制定学习计划\n4️⃣ 分析学习困难\n\n请告诉我你遇到了什么学习问题？',
    },
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const presetQuestions = [
    '我该怎么预习？',
    '怎么分配时间？',
    '上课总是走神怎么办？',
    '考试前怎么复习最有效？',
  ];

  const botResponses: Record<string, string> = {
    '预习': '预习的核心是"带着问题进课堂"。具体做法：\n\n1️⃣ 快速浏览课本框架（5分钟）\n2️⃣ 标记不懂的地方，用"?"标注\n3️⃣ 尝试回答课后问题\n4️⃣ 写出3个想在课堂上解决的问题\n\n记住：预习不是为了学会，而是为了找到"不会的地方"。这样上课时你的大脑就会主动寻找答案，效率翻倍！',
    '时间': '时间管理的关键不是"挤时间"，而是"用对时间"。\n\n📋 我的建议：\n1️⃣ 先列出你所有的时间块（上课、作业、休息）\n2️⃣ 找到你的"高效时段"（早晨/下午/晚上）\n3️⃣ 把最难的任务安排在高效时段\n4️⃣ 使用番茄工作法（25+5分钟节奏）\n5️⃣ 每天留出30分钟"自由学习时间"\n\n你要不要试一下？先从明天的时间安排开始规划。',
    '走神': '上课走神很正常，关键是及时把注意力拉回来！\n\n🎯 几个实用技巧：\n1️⃣ 记笔记法：边听边记关键词，让手跟上脑\n2️⃣ 提问法：每5分钟给自己提一个问题\n3️⃣ 预习法：带着问题上课，注意力自然集中\n4️⃣ 坐姿法：坐直身体，轻微前倾，保持警觉\n5️⃣ 标记法：走神时在笔记本上画一个点，然后立刻回到课堂\n\n你通常在什么课上最容易走神？我们可以一起分析原因。',
    '复习': '高效复习的黄金法则：别重读，要回忆！\n\n📚 我的复习方法论：\n1️⃣ 合上书本，回忆今天学了什么（检索练习）\n2️⃣ 画出知识框架图（思维导图）\n3️⃣ 把重点讲给自己听（费曼技巧）\n4️⃣ 做错题分析，而不是盲目刷题\n5️⃣ 间隔复习：1小时→1天→1周→1月\n\n考前一周重点：查漏补缺 + 模拟训练。\n考前一天重点：轻松回顾 + 早睡早起。',
  };

  const getBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();

    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerInput.includes(key)) {
        return response;
      }
    }

    if (lowerInput.includes('谢谢') || lowerInput.includes('感谢')) {
      return '不客气！学习路上有任何问题都可以来问我。记得关注我们的小程序，每天获取学习小技巧！';
    }

    if (lowerInput.includes('你好') || lowerInput.includes('嗨') || lowerInput.includes('hello')) {
      return '你好呀！我是你的AI学习教练。有什么学习上的问题需要帮助吗？你可以问我关于预习、复习、时间管理、课堂专注等方面的问题。';
    }

    return `好问题！关于"${userInput}"，我建议你从以下几个角度思考：

1️⃣ 先明确你的具体目标是什么
2️⃣ 分析目前遇到的主要困难
3️⃣ 选择适合的学习策略

如果你能说得更具体一些，我可以给你更针对性的建议。比如：
- 你是哪个年级的学生？
- 具体是哪一科遇到了问题？
- 你尝试过哪些方法？

这样我就能更好地帮你啦！`;
  };

  const handleSend = (content: string) => {
    if (!content.trim() || isThinking) return;

    const userMsg = content.trim();
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsThinking(true);

    // Simulate bot thinking
    setTimeout(() => {
      const response = getBotResponse(userMsg);
      setMessages((prev) => [...prev, { role: 'bot', content: response }]);
      setIsThinking(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-star-gold to-energy-cyan flex items-center justify-center mx-auto mb-3">
          <svg className="w-8 h-8 text-star-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-galaxy-white">{title}</h2>
        <p className="text-galaxy-offwhite/50 text-sm">{subtitle}</p>
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 px-1 max-h-[400px]">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
          >
            {msg.role === 'bot' && (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-star-gold to-energy-cyan flex items-center justify-center flex-shrink-0 mr-2 mt-1">
                <span className="text-star-blue text-xs font-bold">AI</span>
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                msg.role === 'user'
                  ? 'bg-star-gold/20 text-star-gold border border-star-gold/30 rounded-tr-md'
                  : 'bg-space-gray/50 text-galaxy-offwhite/80 border border-star-gold/10 rounded-tl-md'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isThinking && (
          <div className="flex justify-start animate-fade-in">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-star-gold to-energy-cyan flex items-center justify-center flex-shrink-0 mr-2 mt-1">
              <span className="text-star-blue text-xs font-bold">AI</span>
            </div>
            <div className="bg-space-gray/50 rounded-2xl rounded-tl-md px-4 py-3 border border-star-gold/10">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-star-gold/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-star-gold/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-star-gold/60 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Preset questions */}
      {messages.length === 1 && (
        <div className="mb-4">
          <p className="text-galaxy-offwhite/40 text-xs mb-2">快速提问：</p>
          <div className="flex flex-wrap gap-2">
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="px-3 py-1.5 rounded-lg bg-space-gray/30 border border-star-gold/20 text-galaxy-offwhite/60 hover:text-star-gold hover:border-star-gold/40 text-xs transition-all"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSend(input);
          }}
          placeholder="输入你的学习问题..."
          className="flex-1 bg-space-gray/50 border border-star-gold/20 rounded-xl px-4 py-2.5 text-sm text-galaxy-white placeholder:text-galaxy-offwhite/30 focus:outline-none focus:border-star-gold/50 transition-all"
        />
        <button
          onClick={() => handleSend(input)}
          disabled={!input.trim() || isThinking}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-star-gold to-star-gold-light text-star-blue font-bold transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19V5m0 0l-7 7m7-7l7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
