'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Film, List } from 'lucide-react';

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 text-xl font-bold bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">
          <Image 
            src="/logo.png" 
            alt="FlickPick Logo" 
            width={32} 
            height={32} 
            className="rounded-lg object-cover"
          />
          <span>FlickPick</span>
        </Link>
        
        <div className="flex items-center space-x-6">
          <Link 
            href="/" 
            className={`flex items-center space-x-2 transition-colors ${
              pathname === '/' ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Film size={20} />
            <span className="hidden sm:inline">Explore</span>
          </Link>
          
          <Link 
            href="/watchlist" 
            className={`flex items-center space-x-2 transition-colors ${
              pathname === '/watchlist' ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <List size={20} />
            <span className="hidden sm:inline">Watchlist</span>
          </Link>
        </div>
      </div>
    </nav>
  );
};
