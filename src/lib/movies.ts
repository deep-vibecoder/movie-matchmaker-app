export interface Movie {
  id: number;
  title: string;
  poster: string;
  rating: number;
  overview: string;
  genres: string[];
  releaseDate?: string;
}

export const mockMovies: Movie[] = [
  {
    id: 1,
    title: "Inception",
    poster:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop",
    rating: 8.8,
    overview:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    genres: ["Action", "Sci-Fi", "Adventure"],
    releaseDate: "2010-07-16",
  },
  {
    id: 2,
    title: "Interstellar",
    poster:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    rating: 8.6,
    overview:
      "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    genres: ["Adventure", "Sci-Fi", "Drama"],
    releaseDate: "2014-11-07",
  },
  {
    id: 3,
    title: "The Dark Knight",
    poster:
      "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=800&auto=format&fit=crop",
    rating: 9.0,
    overview:
      "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    genres: ["Action", "Crime", "Drama"],
    releaseDate: "2008-07-18",
  },
  {
    id: 4,
    title: "Avatar",
    poster:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop",
    rating: 7.8,
    overview:
      "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following his orders and protecting an alien civilization.",
    genres: ["Action", "Adventure", "Fantasy", "Sci-Fi"],
    releaseDate: "2009-12-18",
  },
  {
    id: 5,
    title: "The Avengers",
    poster:
      "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=800&auto=format&fit=crop",
    rating: 8.0,
    overview:
      "When an unexpected enemy emerges and threatens global safety and security, Nick Fury, director of the international peacekeeping agency known as S.H.I.E.L.D., finds himself in need of a team to pull the world back from the brink of disaster.",
    genres: ["Action", "Sci-Fi", "Adventure"],
    releaseDate: "2012-05-04",
  },
];
