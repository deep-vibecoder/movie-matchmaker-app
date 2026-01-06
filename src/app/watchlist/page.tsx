'use client';

import React from 'react';
import { useWatchlist } from '@/context/WatchlistContext';
import { Trash2, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function WatchlistPage() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  if (watchlist.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <h2 className="text-3xl font-bold mb-4">Your watchlist is empty</h2>
        <p className="text-gray-400 mb-8">Go explore and swipe right on some movies!</p>
        <Link 
          href="/"
          className="px-6 py-3 bg-blue-600 rounded-full font-bold hover:bg-blue-700 transition"
        >
          Start Swiping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 pb-20 overflow-y-auto h-full">
      <h1 className="text-3xl font-bold mb-8">Your Watchlist</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {watchlist.map((movie) => (
          <div key={movie.id} className="bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800 flex flex-col group">
            <div className="relative aspect-[2/3] overflow-hidden">
              <Image
                src={movie.poster}
                alt={movie.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button
                  onClick={() => removeFromWatchlist(movie.id)}
                  className="p-3 bg-red-600 rounded-full hover:bg-red-700 transition transform hover:scale-110"
                  title="Remove from watchlist"
                >
                  <Trash2 size={24} />
                </button>
              </div>
            </div>
            
            <div className="p-4 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg leading-tight">{movie.title}</h3>
                <div className="flex items-center text-yellow-400 text-sm">
                  <Star size={16} className="fill-current mr-1" />
                  {movie.rating.toFixed(1)}
                </div>
              </div>
              <p className="text-gray-400 text-xs line-clamp-2 mb-3">{movie.overview}</p>
              <div className="mt-auto flex flex-wrap gap-1">
                {movie.genres.slice(0, 2).map((g) => (
                  <span key={g} className="text-[10px] px-2 py-1 bg-gray-800 rounded-full text-gray-300">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
