export interface Genres {
  id: number;
  name: string;
}

export interface Movie {
  genres?: Genres[];
  id: number;
  overview: string;
  poster_path: string | null;
  release_date: string;
  title: string;
  vote_average: number;
  backdrop_path: string | null;
}

export interface TVShow {
  id: number;
  name: string;
  overview: string;
  first_air_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  genres?: Genres[];
}

interface PaginatedResult {
  page: number;
  total_pages: number;
  total_results: number;
}

export interface MovieListResult extends PaginatedResult {
  movies: Movie[];
}

export interface TVShowListResult extends PaginatedResult {
  tvShows: TVShow[];
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  published_at: string;
}

export interface MovieVideo {
  id: number;
  results: Video[];
}

export type TVShowVideo = MovieVideo;

export interface MoviesResponse extends PaginatedResult {
  results: Movie[];
}

export interface TVShowResponse extends PaginatedResult {
  results: TVShow[];
}

export type MediaType = "movies" | "tvshows";
