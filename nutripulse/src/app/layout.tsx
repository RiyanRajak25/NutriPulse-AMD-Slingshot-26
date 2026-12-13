import type { Metadata } from 'next';
import { Inter, Bangers } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const bangers = Bangers({ weight: '400', subsets: ['latin'], variable: '--font-bangers' });

export const metadata: Metadata = {
  title: {
    default: 'NutriPulse',
    template: '%s | NutriPulse',
  },
  description: 'Nutrition tools for meal scanning, macro planning, and habit tracking.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${bangers.variable} antialiased`}>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <div id="main-content" className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
