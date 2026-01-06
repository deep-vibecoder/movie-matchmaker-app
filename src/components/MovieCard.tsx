import React from 'react';
import { Movie } from '@/lib/movies';
import { Star } from 'lucide-react';
import Image from 'next/image';

interface MovieCardProps {
  movie: Movie;
  draggable?: boolean;
  onClick?: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  return (
    <div 
      className={`relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-gray-900 border border-gray-800 select-none ${onClick ? 'cursor-pointer active:scale-95 transition-transform' : ''}`}
      onClick={onClick}
    >
      <div className="absolute inset-0">
        <Image
          src={movie.poster}
          alt={movie.title}
          fill
          className="object-cover"
          draggable={false}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2 text-white">
        <h2 className="text-3xl font-bold drop-shadow-md">{movie.title}</h2>
        <div className="flex items-center space-x-2 text-yellow-400">
          <Star className="w-5 h-5 fill-current" />
          <span className="font-semibold text-lg">{movie.rating.toFixed(1)}</span>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          {movie.genres.map((genre) => (
            <span key={genre} className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full">
              {genre}
            </span>
          ))}
        </div>
        <p className="text-gray-300 text-sm line-clamp-3 mt-2">{movie.overview}</p>
      </div>
    </div>
  );
};
