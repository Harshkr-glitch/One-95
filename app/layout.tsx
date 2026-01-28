import './globals.css';
import { Inter_Tight } from 'next/font/google';
import localFont from 'next/font/local';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-primary',
});

const satoshi = localFont({
  src: '../public/fonts/Satoshi-Variable.ttf',
  variable: '--font-satoshi',
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${interTight.variable} ${satoshi.variable}`}>
        {children}
        <div className="film-grain" />
      </body>
    </html>
  );
}
