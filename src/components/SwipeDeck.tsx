'use client';

import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Movie } from '@/lib/movies';
import { MovieCard } from './MovieCard';
import { X, Heart } from 'lucide-react';

interface SwipeDeckProps {
  movies: Movie[];
  onSwipeRight: (movie: Movie) => void;
  onSwipeLeft: (movie: Movie) => void;
  onCardClick?: (movie: Movie) => void;
}

export const SwipeDeck: React.FC<SwipeDeckProps> = ({ movies, onSwipeRight, onSwipeLeft, onCardClick }) => {
  const [exitX, setExitX] = useState<number | null>(null);

  const activeMovie = movies[0];
  const nextMovie = movies[1];

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const scale = useTransform(x, [-150, 0, 150], [1.05, 1, 1.05]);
  
  // Icon opacities and scales
  const likeOpacity = useTransform(x, [20, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-20, -150], [0, 1]);
  const iconScale = useTransform(x, [-150, 0, 150], [1.5, 0.5, 1.5]);

  // Gradient overlays
  const likeOverlayOpacity = useTransform(x, [0, 150], [0, 0.6]);
  const nopeOverlayOpacity = useTransform(x, [0, -150], [0, 0.6]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    if (info.offset.x > 120) {
      setExitX(1000);
      setTimeout(() => {
        onSwipeRight(activeMovie);
        resetCard();
      }, 150);
    } else if (info.offset.x < -120) {
      setExitX(-1000);
      setTimeout(() => {
        onSwipeLeft(activeMovie);
        resetCard();
      }, 150);
    }
  };

  const resetCard = () => {
    setExitX(null);
    x.set(0);
  };

  if (!activeMovie) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-white">
        <h2 className="text-2xl font-bold mb-4">No more movies!</h2>
        <p className="text-gray-400">Check back later for more.</p>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-sm aspect-[2/3] mx-auto perspective-1000">
      {/* Background/Next Card - Stack effect */}
      {nextMovie && (
        <div className="absolute top-0 left-0 w-full h-full scale-[0.96] translate-y-4 opacity-60 z-0 bg-gray-800 rounded-2xl shadow-xl overflow-hidden pointer-events-none transition-transform duration-300">
           <MovieCard movie={nextMovie} />
        </div>
      )}

      {/* Active Card */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.6}
        style={{ x, rotate, scale }}
        onDragEnd={handleDragEnd}
        onTap={() => onCardClick && onCardClick(activeMovie)}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={exitX !== null ? { x: exitX, opacity: 0, scale: 0.9 } : { x: 0, opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="absolute w-full h-full cursor-grab active:cursor-grabbing z-10 bg-gray-900 rounded-2xl shadow-2xl overflow-hidden"
      >
        <MovieCard movie={activeMovie} />

        {/* Gradient Overlays */}
        <motion.div 
            style={{ opacity: likeOverlayOpacity }}
            className="absolute inset-0 bg-gradient-to-l from-green-500/40 to-transparent pointer-events-none z-20"
        />
        <motion.div 
            style={{ opacity: nopeOverlayOpacity }}
            className="absolute inset-0 bg-gradient-to-r from-red-500/40 to-transparent pointer-events-none z-20"
        />

        {/* Swipe Indicators (Icons) */}
        <motion.div 
            style={{ opacity: likeOpacity, scale: iconScale }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
        >
            <div className="bg-green-500 p-6 rounded-full shadow-2xl shadow-green-900/50">
               <Heart size={64} fill="white" className="text-white" />
            </div>
        </motion.div>

         <motion.div 
            style={{ opacity: nopeOpacity, scale: iconScale }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
        >
            <div className="bg-red-500 p-6 rounded-full shadow-2xl shadow-red-900/50">
               <X size={64} className="text-white" />
            </div>
        </motion.div>
      </motion.div>

       {/* Control Buttons */}
       <div className="absolute -bottom-28 left-0 right-0 flex justify-center items-center gap-8 z-30">
          <button 
             className="group p-5 bg-gray-800/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-700 hover:bg-red-500/20 hover:border-red-500/50 transition-all duration-300 hover:scale-110 active:scale-95"
             onClick={() => {
                 setExitX(-1000);
                 setTimeout(() => {
                    onSwipeLeft(activeMovie);
                    resetCard();
                  }, 150);
             }}
          >
              <X size={32} className="text-red-500 group-hover:text-red-400" />
          </button>
          
          <button 
             className="group p-5 bg-gray-800/80 backdrop-blur-sm rounded-full shadow-lg border border-gray-700 hover:bg-green-500/20 hover:border-green-500/50 transition-all duration-300 hover:scale-110 active:scale-95"
             onClick={() => {
                 setExitX(1000);
                 setTimeout(() => {
                    onSwipeRight(activeMovie);
                    resetCard();
                  }, 150);
             }}
          >
             <Heart size={32} className="text-green-500 group-hover:text-green-400" fill="currentColor" />
          </button>
       </div>
    </div>
  );
};
