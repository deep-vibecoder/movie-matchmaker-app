import { Movie as AppMovie } from "./movies";

const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export interface TMDBMovie {
  id: number;
  title: string;
  poster_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

interface TMDBResponse {
  page: number;
  results: TMDBMovie[];
  total_pages: number;
  total_results: number;
}

export interface TMDBVideo {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;
  name: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
}

interface TMDBVideosResponse {
  id: number;
  results: TMDBVideo[];
}

/**
 * Fetches trending movies from TMDB.
 * @returns A list of trending movies.
 */
export async function fetchTrendingMovies(): Promise<TMDBMovie[]> {
  if (!TMDB_API_KEY) {
    console.error("TMDB_API_KEY is not defined in environment variables.");
    return [];
  }

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/trending/movie/week?api_key=${TMDB_API_KEY}&language=en-US`
    );

    if (!response.ok) {
      // Log more details if the response is not ok
      const errorText = await response.text();
      console.error(
        `Failed to fetch movies: ${response.status} ${response.statusText} - ${errorText}`
      );
      return [];
    }

    const data: TMDBResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error fetching trending movies:", error);
    return [];
  }
}

/**
 * explicit helper to get the full image URL.
 * @param path The poster_path from the movie object.
 * @param size The size of the image (w200, w300, w400, w500, original). Defaults to w500.
 */
export function getPosterUrl(
  path: string | null,
  size: "w200" | "w300" | "w400" | "w500" | "original" = "w500"
): string {
  if (!path) {
    // Return a placeholder or empty string if no path
    return "/placeholder-movie.png"; // Make sure you have a placeholder or handle this in UI
  }
  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

const GENRE_MAP: Record<number, string> = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western",
};

export function mapTMDBMovieToAppMovie(tmdbMovie: TMDBMovie): AppMovie {
  return {
    id: tmdbMovie.id,
    title: tmdbMovie.title,
    poster: getPosterUrl(tmdbMovie.poster_path),
    rating: tmdbMovie.vote_average,
    overview: tmdbMovie.overview,
    genres: tmdbMovie.genre_ids
      ? tmdbMovie.genre_ids.map((id) => GENRE_MAP[id] || "Unknown")
      : [],
  };
}

/**
 * Fetches videos for a specific movie from TMDB.
 * @param movieId The TMDB movie ID.
 * @returns A list of videos associated with the movie.
 */
export async function fetchMovieVideos(movieId: number): Promise<TMDBVideo[]> {
  if (!TMDB_API_KEY) {
    console.error("TMDB_API_KEY is not defined.");
    return [];
  }

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/${movieId}/videos?api_key=${TMDB_API_KEY}&language=en-US`
    );

    if (!response.ok) {
      console.error(`Failed to fetch videos for movie ${movieId}`);
      return [];
    }

    const data: TMDBVideosResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error(`Error fetching videos for movie ${movieId}:`, error);
    return [];
  }
}

/**
 * Helper to get the YouTube trailer URL from a list of videos.
 * Prioritizes official trailers.
 */
export function getTrailerUrl(videos: TMDBVideo[]): string | null {
  // Filter for YouTube trailers
  const trailers = videos.filter(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );

  if (trailers.length === 0) return null;

  // Prefer official trailer, otherwise take the first one
  const trailer = trailers.find((v) => v.official) || trailers[0];

  return `https://www.youtube.com/watch?v=${trailer.key}`;
}
