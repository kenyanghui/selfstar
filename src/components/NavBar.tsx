'use client';

import Link from 'next/link';
import { useState } from 'react';

const navItems = [
  { label: '首页', href: '/' },
  { label: '关于', href: '/about' },
  { label: '卡牌', href: '/cards' },
  { label: '测评', href: '/assessment' },
  { label: '文章', href: '/blog' },
  { label: 'AI教练', href: '/coach' },
];

export default function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-star-blue/90 backdrop-blur-md border-b border-star-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-star-gold to-energy-cyan flex items-center justify-center text-star-blue font-bold text-sm group-hover:animate-spin-slow transition-all">
              S
            </div>
            <span className="text-lg font-bold text-galaxy-white hidden sm:block group-hover:text-star-gold transition-colors">
              自学星球
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-galaxy-offwhite/80 hover:text-star-gold transition-colors text-sm font-medium tracking-wide relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-star-gold transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-galaxy-white/80 hover:text-star-gold transition-colors"
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-star-blue/95 backdrop-blur-md border-t border-star-gold/20 animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-galaxy-offwhite/80 hover:text-star-gold hover:bg-space-gray/50 rounded-lg transition-all text-sm"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
