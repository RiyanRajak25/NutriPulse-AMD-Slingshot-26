import type { Metadata } from 'next';
import { Inter, Bangers } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const bangers = Bangers({ weight: '400', subsets: ['latin'], variable: '--font-bangers' });

export const metadata: Metadata = {
  title: 'NutriPulse | Comic Edition',
  description: 'AI Precision Meets Indian Comic Action.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bangers.variable} font-sans antialiased bg-[#FDFBF7] text-[#111827]`}>
        <div className="absolute inset-0 pointer-events-none opacity-20" 
             style={{ 
               backgroundImage: 'radial-gradient(#111827 1.5px, transparent 1.5px)', 
               backgroundSize: '24px 24px' 
             }} 
        />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
