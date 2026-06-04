import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '다솜이의 오답노트 🍓',
  description: '문제 사진을 올리면 AI가 유사 문제를 만들어줘요',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" style={{ background: '#fff0f5' }}>
      <body style={{ background: 'linear-gradient(135deg, #fff0f5 0%, #ffe8f0 40%, #ffd6e3 100%)', color: '#5c2d44', minHeight: '100vh' }}>
        {children}
      </body>
    </html>
  );
}
