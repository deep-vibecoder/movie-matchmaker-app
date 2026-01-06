'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { SwipeDeck } from '@/components/SwipeDeck';
import { Movie } from '@/lib/movies';
import { useWatchlist } from '@/context/WatchlistContext';
import { MovieDetailsModal } from '@/components/MovieDetailsModal';

interface MovieSwiperProps {
  initialMovies: Movie[];
}

export function MovieSwiper({ initialMovies }: MovieSwiperProps) {
  const { watchlist, addToWatchlist } = useWatchlist();
  const [mounted, setMounted] = useState(false);
  
  // Use a local "seen" state to track left swipes during this session
  const [seenIds, setSeenIds] = useState<number[]>([]);

  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  const availableMovies = useMemo(() => {
    // Filter out movies that are in watchlist or seen
    return initialMovies.filter((movie) => 
      !watchlist.some((w) => w.id === movie.id) && !seenIds.includes(movie.id)
    );
  }, [watchlist, seenIds, initialMovies]);

  const handleSwipeRight = (movie: Movie) => {
    addToWatchlist(movie);
  };

  const handleSwipeLeft = (movie: Movie) => {
    setSeenIds((prev) => [...prev, movie.id]);
  };

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <div className="w-full h-full max-h-[800px] flex flex-col">
      <header className="mb-4 text-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          Find Your Match
        </h1>
        <p className="text-gray-400 text-sm">Swipe right to save, left to pass</p>
      </header>

      <div className="flex-1 relative">
         <SwipeDeck 
            movies={availableMovies} 
            onSwipeRight={handleSwipeRight} 
            onSwipeLeft={handleSwipeLeft}
            onCardClick={setSelectedMovie}
         />
      </div>

       {/* Movie Details Modal */}
       {selectedMovie && (
        <MovieDetailsModal 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </div>
  );
}
