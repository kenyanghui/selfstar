'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative z-10 min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-star-blue/0 via-star-blue/50 to-star-blue pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-nebula-purple/20 blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-energy-cyan/10 blur-3xl animate-float" />

        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-star-gold/30 bg-star-gold/5 text-star-gold text-xs sm:text-sm font-medium mb-8 transition-all duration-1000 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-star-gold animate-pulse" />
          你离学霸，只差一套学习方法
        </div>

        {/* Main heading */}
        <h1
          className={`text-4xl sm:text-5xl md:text-7xl font-black tracking-tight mb-6 transition-all duration-1000 delay-200 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-galaxy-white">不是你不努力，</span>
          <span className="text-gradient text-glow">是方法需要升级</span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-lg sm:text-xl md:text-2xl text-galaxy-offwhite/70 max-w-3xl mx-auto mb-4 transition-all duration-1000 delay-400 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          测一测短板 → 学一学方法 → 随时问AI
        </p>
        <p
          className={`text-sm sm:text-base text-galaxy-offwhite/50 max-w-xl mx-auto mb-10 transition-all duration-1000 delay-500 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          刷题效率低？看不懂自己在学什么？不是你的问题，是你的方法需要更新了。
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-600 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Link
            href="/assessment"
            className="group relative px-8 py-3.5 rounded-xl bg-gradient-to-r from-star-gold to-star-gold-light text-star-blue font-bold text-base sm:text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-star-gold/30"
          >
            <span className="relative z-10">测测你的学习段位</span>
            <div className="absolute inset-0 bg-gradient-to-r from-energy-cyan to-star-gold opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link
            href="/cards"
            className="px-8 py-3.5 rounded-xl border border-energy-cyan/50 text-energy-cyan font-semibold text-base sm:text-lg hover:bg-energy-cyan/10 hover:border-energy-cyan transition-all hover:scale-105"
          >
            翻翻学习秘籍
          </Link>
        </div>

        {/* Coach entry */}
        <div
          className={`mt-12 transition-all duration-1000 delay-800 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Link
            href="/coach"
            className="inline-flex items-center gap-2 text-galaxy-offwhite/50 hover:text-energy-cyan transition-colors text-sm group"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            <span>不想问老师？偷偷问AI教练</span>
            <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-star-gold/30 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-star-gold animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
