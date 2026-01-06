
import React from 'react';
import { fetchTrendingMovies, mapTMDBMovieToAppMovie } from '@/lib/tmdb';
import { MovieSwiper } from '@/components/MovieSwiper';

export default async function Home() {
  const tmdbMovies = await fetchTrendingMovies();
  const movies = tmdbMovies.map(mapTMDBMovieToAppMovie);

  return (
    <div className="h-full flex items-center justify-center p-4">
      <MovieSwiper initialMovies={movies} />
    </div>
  );
}
