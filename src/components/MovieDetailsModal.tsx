import React from 'react';
import { Movie } from '@/lib/movies';
import { fetchMovieVideos, getTrailerUrl } from '@/lib/tmdb';
import { X, Star, Calendar, Clock, PlayCircle } from 'lucide-react';
import Image from 'next/image';

interface MovieDetailsModalProps {
  movie: Movie;
  onClose: () => void;
}

export const MovieDetailsModal: React.FC<MovieDetailsModalProps> = ({ movie, onClose }) => {
  const [trailerUrl, setTrailerUrl] = React.useState<string | null>(null);

  React.useEffect(() => {
    let isMounted = true;
    
    async function fetchTrailer() {
      try {
        const videos = await fetchMovieVideos(movie.id);
        const url = getTrailerUrl(videos);
        if (isMounted) setTrailerUrl(url);
      } catch (err) {
        console.error("Failed to fetch trailer", err);
      }
    }

    fetchTrailer();

    return () => { isMounted = false; };
  }, [movie.id]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-800 flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
        >
          <X size={24} />
        </button>

        {/* Poster Image Section (Mobile: Top, Desktop: Left) */}
        <div className="relative h-64 md:h-auto md:w-2/5 shrink-0">
          <Image
            src={movie.poster}
            alt={movie.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent md:bg-gradient-to-r" />
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto custom-scrollbar">
          <div className="space-y-6">
            
            {/* Header */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
                {movie.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm">
                {movie.releaseDate && (
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{new Date(movie.releaseDate).getFullYear()}</span>
                  </div>
                )}
                 {/* Mock runtime if not in type, otherwise assume it might be added later */}
                 <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>1h 45m</span> 
                  </div>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
               <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
               <span className="text-2xl font-bold text-white">{movie.rating.toFixed(1)}</span>
               <span className="text-gray-500">/ 10</span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2">
              {movie.genres.map((genre) => (
                <span 
                  key={genre} 
                  className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-full text-sm font-medium"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Overview */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Overview</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                {movie.overview}
              </p>
            </div>

            {/* Actions (Mock) */}
             <div className="flex gap-4 pt-4">
                 <button 
                  onClick={onClose}
                  className="flex-1 bg-gray-800 text-white font-bold py-3 px-6 rounded-xl hover:bg-gray-700 transition-transform active:scale-95"
                >
                  Close Details
                </button>
             
                {trailerUrl && (
                  <a 
                    href={trailerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-red-700 transition-transform active:scale-95"
                  >
                    <PlayCircle size={20} />
                    Watch Trailer
                  </a>
                )}
             </div>

          </div>
        </div>
      </div>
    </div>
  );
};
