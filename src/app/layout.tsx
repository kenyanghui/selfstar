import type { Metadata } from 'next';
import './globals.css';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import StarBackground from '@/components/StarBackground';

export const metadata: Metadata = {
  title: '自学星球 | 让每个中学生学会学习',
  description:
    '测短板 → 翻秘籍 → 问AI教练。三步搞定你的学习方法升级。一个面向中学生的AI学习力提升平台。',
  keywords: [
    '自学星球',
    '学习方法',
    '学习策略',
    '中学生学习',
    'AI学习教练',
    '高强度用脑',
    '学习力测评',
    '甄想释学',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col">
        <StarBackground />
        <NavBar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
