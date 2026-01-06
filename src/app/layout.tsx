import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { WatchlistProvider } from '@/context/WatchlistContext';
import { Navbar } from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'FlickPick',
  description: 'Swipe your way to your next favorite movie',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <WatchlistProvider>
          <Navbar />
          <main className="pt-16 h-svh bg-black text-white overflow-hidden">
            {children}
          </main>
        </WatchlistProvider>
      </body>
    </html>
  );
}
